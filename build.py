#!/usr/bin/env python3
"""Build the content-driven static site."""

from __future__ import annotations

import argparse
from datetime import datetime
import hashlib
from html import escape
import json
import re
import shutil
import sys
import time
from typing import Any

import markdown
from bs4 import BeautifulSoup
from jinja2 import ChoiceLoader, Environment, FileSystemLoader, select_autoescape

from tools.optimize_images import optimize_all
from tools.site_framework import (
    CRITICAL_OUTPUT_FILES,
    DATA_DIR,
    MARKDOWN_EXTENSIONS,
    OUTPUT_STYLESHEET,
    ROOT,
    TEXT_ENCODING,
    VALIDATION_REPORT_PATH,
    configured_output_dir,
    configured_static_dir,
    configured_templates_dir,
    active_site_profile,
    load_yaml,
    page_sources,
    project_template_dirs,
)


SEO_FILES = ("robots.txt", "sitemap.xml", "CNAME", ".nojekyll")
ASSET_SUFFIXES = {".css", ".js"}
CONVERSION_VALUES = {
    "primary_cta": 25,
    "service_inquiry": 20,
    "package_cta": 40,
    "phone_call": 30,
    "whatsapp": 28,
    "form_submit": 35,
    "email_click": 15,
    "secondary_cta": 10,
    "service_interest": 5,
    "package_interest": 8,
    "journey_progression": 12,
    "journey_phase_view": 3,
}

PROJECT_SHELL_BY_PROJECT = {
    "framework": "framework",
    "legacy-defenders": "legacy-defenders",
    "consulting-appliance": "consulting-appliance",
    "elixir-runtime": "elixir-runtime",
    "ux-research": "ux-research",
    "internal-docs": "internal-docs",
}

PROJECT_SHELL_BY_ACTIVE_NAV = {
    "hub": "hub",
    "appliance": "framework",
    "legacy": "legacy-defenders",
    "consulting": "consulting-appliance",
    "elixir": "elixir-runtime",
    "ux-research": "ux-research",
    "internal": "internal-docs",
}

FRAMEWORK_PAGE_IDS = {
    "appliance",
    "framework",
    "governance",
    "thesis",
    "education",
}

LEGACY_PAGE_IDS = {
    "diy-vs-us",
    "estate-workspace",
    "free-guide",
    "guide",
    "house-full-of-belongings",
    "human-help",
    "keith-story",
    "legacy-defenders-home",
    "legacy-system",
    "lowball-offer",
    "my-situation",
    "out-of-state-executor",
    "pa-probate",
    "prearranged",
    "professional-referral-partners",
    "provider-notice",
    "referral-disclosure",
    "service-boundaries",
    "services",
    "single-decision-maker",
    "smoker-hoarder-house",
    "sorting-help",
    "urgent-bills-property-risk",
}

INTERNAL_PAGE_PREFIXES = ("founder-",)
INTERNAL_PAGE_IDS = {
    "internal-info",
    "pricing",
}


def minify_css_conservative(css: str) -> str:
    """Remove comments and excess whitespace without changing CSS semantics."""

    css = css.replace("\r\n", "\n").replace("\r", "\n")
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{}:;,>+~])\s*", r"\1", css)
    css = css.replace(";}", "}")
    return css.strip() + "\n"


def enhance_responsive_tables(html: str) -> str:
    """Add mobile table labels at build time to avoid client-side layout shifts."""

    soup = BeautifulSoup(html, "html.parser")

    for table in soup.find_all("table"):
        headers = [
            cell.get_text(" ", strip=True)
            for cell in table.select("thead th")
            if cell.get_text(" ", strip=True)
        ]
        if not headers:
            continue

        classes = table.get("class", [])
        if "responsive-table-ready" not in classes:
            table["class"] = [*classes, "responsive-table-ready"]

        tbody = table.find("tbody")
        rows = tbody.find_all("tr", recursive=False) if tbody else table.find_all("tr")

        for row in rows:
            for index, cell in enumerate(row.find_all(["td", "th"], recursive=False)):
                if cell.name == "th" and cell.find_parent("thead"):
                    continue

                fallback = "Item" if index == 0 else f"Detail {index + 1}"
                cell["data-label"] = headers[index] if index < len(headers) else fallback

                if not cell.get_text(" ", strip=True):
                    cell_classes = cell.get("class", [])
                    if "table-cell-empty" not in cell_classes:
                        cell["class"] = [*cell_classes, "table-cell-empty"]

    return "".join(str(child) for child in soup.contents)


def is_external_url(value: str) -> bool:
    return bool(re.match(r"^[a-z][a-z0-9+.-]*:", value, flags=re.I))


class SiteBuilder:
    """Render Markdown/YAML/Jinja source files into the static output directory."""

    def __init__(self, config_path: str = "content/config.yaml") -> None:
        self.project_root = ROOT
        self.config = load_yaml(config_path)
        self.content_dir = self.project_root / "content"
        self.template_dir = configured_templates_dir(self.config)
        self.static_dir = configured_static_dir(self.config)
        self.output_dir = configured_output_dir(self.config)
        self.asset_version = self.compute_asset_version()
        self.jinja_env = self.create_jinja_environment()
        self.jinja_envs: dict[tuple[str, ...], Environment] = {}

        site_name = self.config.get("site", {}).get("title", "Static Site")
        print(f"{site_name} - Site Builder")
        print("=" * 50)

    def create_jinja_environment(self, template_dirs: list[Any] | None = None) -> Environment:
        dirs = [*(template_dirs or []), self.template_dir]
        loader = ChoiceLoader([FileSystemLoader(str(directory)) for directory in dirs])
        return Environment(
            loader=loader,
            autoescape=select_autoescape(["html", "xml"]),
            trim_blocks=True,
            lstrip_blocks=True,
        )

    def jinja_environment_for_page(self, page) -> Environment:
        template_dirs = project_template_dirs(page)
        if not template_dirs:
            return self.jinja_env

        key = tuple(str(path) for path in template_dirs)
        if key not in self.jinja_envs:
            self.jinja_envs[key] = self.create_jinja_environment(template_dirs)

        return self.jinja_envs[key]

    def compute_asset_version(self) -> str:
        """Create a stable cache-busting token from source CSS and JS."""

        digest = hashlib.sha256()

        for asset_root in (self.static_dir / "css", self.static_dir / "js"):
            if not asset_root.exists():
                continue

            for path in sorted(asset_root.rglob("*")):
                if not path.is_file() or path.suffix not in ASSET_SUFFIXES:
                    continue

                digest.update(path.relative_to(self.project_root).as_posix().encode("utf-8"))
                digest.update(b"\0")
                digest.update(path.read_bytes())
                digest.update(b"\0")

        return digest.hexdigest()[:12]

    def load_all_data(self) -> dict[str, Any]:
        data: dict[str, Any] = {}
        print("\nLoading content data...")

        compliance_path = self.content_dir / "compliance.yaml"
        if compliance_path.exists():
            compliance = load_yaml(compliance_path)
            data["compliance"] = compliance.get("compliance", compliance) if isinstance(compliance, dict) else {}
            print("   OK Loaded compliance")

        profile = active_site_profile()
        if profile:
            data["site_profile"] = profile
            print("   OK Loaded active site_profile")

        for yaml_file in sorted(DATA_DIR.glob("*.yaml")):
            key = yaml_file.stem
            key_normalized = key.replace("-", "_")
            content = load_yaml(yaml_file)

            if isinstance(content, dict) and key in content:
                data[key_normalized] = content[key]
            elif isinstance(content, dict) and key_normalized in content:
                data[key_normalized] = content[key_normalized]
            else:
                data[key_normalized] = content

            print(f"   OK Loaded {key_normalized}")

        return data

    def render_markdown(self, markdown_content: str) -> str:
        md = markdown.Markdown(extensions=MARKDOWN_EXTENSIONS)
        return enhance_responsive_tables(md.convert(markdown_content))

    @staticmethod
    def should_prefix_reference(value: str) -> bool:
        value = value.strip()
        if not value or value.startswith(("#", "?", "/", "./", "../", "//")):
            return False
        return not is_external_url(value)

    @classmethod
    def prefix_reference(cls, value: str, prefix: str) -> str:
        if not cls.should_prefix_reference(value):
            return value
        return f"{prefix}{value}"

    @classmethod
    def prefix_srcset(cls, value: str, prefix: str) -> str:
        candidates: list[str] = []
        for raw_candidate in value.split(","):
            candidate = raw_candidate.strip()
            if not candidate:
                continue
            parts = candidate.split(None, 1)
            url = cls.prefix_reference(parts[0], prefix)
            candidates.append(f"{url} {parts[1]}" if len(parts) > 1 else url)
        return ", ".join(candidates)

    def rewrite_relative_references(self, html: str, prefix: str) -> str:
        if not prefix:
            return html

        soup = BeautifulSoup(html, "html.parser")
        for element in soup.find_all(["a", "link", "script", "img", "source"]):
            for attr in ("href", "src"):
                if element.has_attr(attr):
                    element[attr] = self.prefix_reference(str(element[attr]), prefix)

            if element.has_attr("srcset"):
                element["srcset"] = self.prefix_srcset(str(element["srcset"]), prefix)

        return "".join(str(child) for child in soup.contents)

    @staticmethod
    def shell_key_for_page(page_context: dict[str, Any], inferred_project_id: str | None = None) -> str:
        project_id = str(page_context.get("project") or inferred_project_id or "").strip()
        if project_id in PROJECT_SHELL_BY_PROJECT:
            return PROJECT_SHELL_BY_PROJECT[project_id]

        active_nav = str(page_context.get("active_nav") or "").strip()
        if active_nav in PROJECT_SHELL_BY_ACTIVE_NAV:
            return PROJECT_SHELL_BY_ACTIVE_NAV[active_nav]

        page_id = str(page_context.get("page_id") or "").strip()
        layout = str(page_context.get("layout") or "").strip()

        if page_id in FRAMEWORK_PAGE_IDS:
            return "framework"
        if page_id == "consulting":
            return "consulting-appliance"
        if page_id == "elixir-runtime":
            return "elixir-runtime"
        if page_id in LEGACY_PAGE_IDS or layout == "situation":
            return "legacy-defenders"
        if page_id in INTERNAL_PAGE_IDS or page_id.startswith(INTERNAL_PAGE_PREFIXES) or layout == "internal":
            return "internal-docs"

        return "hub"

    @staticmethod
    def project_shell_context(data: dict[str, Any], shell_key: str) -> dict[str, Any]:
        navigation = data.get("navigation") if isinstance(data.get("navigation"), dict) else {}
        shells = navigation.get("project_shells") if isinstance(navigation.get("project_shells"), dict) else {}

        shell = dict(shells.get(shell_key) or shells.get("hub") or {})
        shell.setdefault("id", shell_key)
        shell.setdefault("label", "Agentic Business Appliance Lab")
        shell.setdefault("title", "Project Hub")
        shell.setdefault("home_url", "index.html")
        shell.setdefault("nav", navigation.get("main_nav", []))
        shell.setdefault("footer_sections", navigation.get("footer_nav", {}))
        return shell

    def build_page(self, page, data: dict[str, Any]) -> None:
        print(f"   Building {page.path.name}...")

        layout = page.layout_name
        template = self.jinja_environment_for_page(page).get_template(f"{layout}.html")
        content = self.render_markdown(page.body)
        page_context = {**page.frontmatter, "layout": layout}
        if page.project_id and "project" not in page_context:
            page_context["project"] = page.project_id

        shell_key = self.shell_key_for_page(page_context, page.project_id)
        page_context["project_shell"] = shell_key
        project_shell = self.project_shell_context(data, shell_key)

        seo = dict(page_context.get("seo") or {})
        seo.setdefault("canonical", page.canonical_path)
        page_context["seo"] = seo

        context = {
            "site": self.config["site"],
            "features": self.config.get("features", {}),
            "page": page_context,
            "content": content,
            "asset_version": self.asset_version,
            "asset_prefix": page.asset_prefix,
            "project_id": page.project_id,
            "project_shell": project_shell,
            "page_source": page,
            "current_year": datetime.now().year,
            "section": page_context,
            **data,
        }

        html = template.render(**context)
        html = self.rewrite_relative_references(html, page.asset_prefix)
        destination = self.output_dir / page.output_name
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(html, encoding=TEXT_ENCODING)
        print(f"      OK Generated {page.output_name}")

    @staticmethod
    def namespace_prefix(route: str) -> str:
        parts = [part for part in route.strip("/").split("/") if part]
        return "../" * len(parts)

    @staticmethod
    def prefixed_href(prefix: str, href: str) -> str:
        href = str(href or "").strip()
        if not href or href.startswith("#") or href.startswith("/") or is_external_url(href):
            return href
        return f"{prefix}{href}"

    def project_namespace_html(self, project: dict[str, Any], route: str) -> str:
        site = self.config.get("site", {})
        site_title = str(site.get("title") or "Agentic Business Appliance Lab")
        site_url = str(site.get("url") or "").rstrip("/")
        project_id = str(project.get("id") or "project")
        title = str(project.get("title") or "Project")
        status = str(project.get("status") or "Project")
        description = str(project.get("description") or "")
        current_url = str(project.get("current_url") or "").strip()
        current_source = str(project.get("current_source_location") or "Not documented")
        target_location = str(project.get("target_location") or "Not documented")
        intended_future_url = str(project.get("intended_future_url") or f"/{route.strip('/')}/")
        llm_notes = str(project.get("llm_notes") or "")
        is_internal = str(project.get("id") or "") == "internal-docs"
        prefix = self.namespace_prefix(route)
        canonical_path = "/" + route.strip("/") + "/"
        canonical_url = f"{site_url}{canonical_path}" if site_url else canonical_path
        hub_href = self.prefixed_href(prefix, "index.html")
        current_href = self.prefixed_href(prefix, current_url)

        start_links = []
        for link in project.get("start_links") or []:
            if not isinstance(link, dict):
                continue
            link_title = str(link.get("title") or "Open")
            link_url = str(link.get("url") or "")
            if link_url.strip("/") == route.strip("/"):
                link_url = "index.html"
            start_links.append((link_title, self.prefixed_href(prefix, link_url)))

        start_link_html = "\n".join(
            f'<a href="{escape(url, quote=True)}">{escape(label)}</a>' for label, url in start_links if url
        )
        top_nav_links = [
            (label, url)
            for label, url in start_links
            if url and label.strip().lower() not in {"project entry", "entry"} and url != "index.html"
        ]
        top_nav_html = "\n".join(
            f'<a href="{escape(url, quote=True)}">{escape(label)}</a>' for label, url in top_nav_links[:4]
        )
        robots_meta = '<meta name="robots" content="noindex, nofollow">\n' if is_internal else ""

        return f"""<!doctype html>
<html lang="{escape(str(site.get("language") or "en"), quote=True)}" data-project="{escape(project_id, quote=True)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(title)} | {escape(site_title)}</title>
  <meta name="description" content="{escape(description[:155], quote=True)}">
  {robots_meta}  <link rel="canonical" href="{escape(canonical_url, quote=True)}">
  <style>
    :root {{ color-scheme: dark; --bg: #090d10; --panel: #11181d; --panel-2: #18232a; --line: rgba(255,255,255,.12); --text: #fffaf0; --muted: rgba(255,250,240,.7); --accent: #65dcc8; --warn: #ff4545; }}
    * {{ box-sizing: border-box; }}
    body {{ margin: 0; min-height: 100vh; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: radial-gradient(circle at 75% 15%, rgba(101,220,200,.12), transparent 32rem), var(--bg); color: var(--text); }}
    a {{ color: inherit; }}
    .shell {{ width: min(1100px, calc(100% - 32px)); margin: 0 auto; padding: 32px 0 48px; }}
    .top {{ display: flex; justify-content: space-between; gap: 16px; align-items: center; padding-bottom: 28px; border-bottom: 1px solid var(--line); }}
    .brand small, .kicker, dt {{ display: block; color: var(--accent); text-transform: uppercase; letter-spacing: .08em; font-size: 12px; font-weight: 800; }}
    .brand {{ text-decoration: none; }}
    .brand strong {{ display: block; margin-top: 4px; font-size: 18px; }}
    .top-nav {{ display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; align-items: center; }}
    .back, .top-nav a {{ border: 1px solid var(--line); border-radius: 999px; padding: 10px 14px; text-decoration: none; color: var(--muted); background: rgba(255,255,255,.03); font-weight: 750; }}
    .top-nav a:hover, .back:hover {{ border-color: rgba(101,220,200,.45); color: var(--text); }}
    main {{ display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(280px, .8fr); gap: 24px; padding-top: 48px; }}
    .panel {{ border: 1px solid var(--line); border-radius: 18px; background: linear-gradient(145deg, rgba(24,35,42,.9), rgba(13,18,22,.95)); padding: clamp(22px, 4vw, 44px); box-shadow: 0 24px 80px rgba(0,0,0,.26); }}
    h1 {{ margin: 10px 0 16px; max-width: 760px; font-size: clamp(38px, 7vw, 84px); line-height: .92; letter-spacing: -.03em; }}
    p {{ color: var(--muted); line-height: 1.55; }}
    .status {{ display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(101,220,200,.35); background: rgba(101,220,200,.12); color: var(--accent); border-radius: 999px; padding: 8px 12px; font-weight: 800; }}
    .actions, .links {{ display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }}
    .actions a, .links a {{ border: 1px solid var(--line); border-radius: 999px; padding: 11px 14px; text-decoration: none; font-weight: 800; color: var(--text); background: rgba(255,255,255,.04); }}
    .actions a:first-child {{ background: var(--text); color: #0d1114; }}
    dl {{ display: grid; gap: 18px; margin: 0; }}
    dd {{ margin: 6px 0 0; color: var(--muted); line-height: 1.45; overflow-wrap: anywhere; }}
    .note {{ margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--line); }}
    .project-footer {{ margin-top: 44px; padding-top: 24px; border-top: 1px solid var(--line); display: flex; justify-content: space-between; gap: 16px; color: var(--muted); }}
    .project-footer strong {{ color: var(--text); }}
    .project-footer nav {{ display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; }}
    .project-footer a {{ color: var(--muted); text-decoration: none; }}
    .project-footer a:hover {{ color: var(--text); }}
    @media (max-width: 820px) {{ .top, main, .project-footer {{ display: block; }} .top-nav {{ justify-content: flex-start; margin-top: 14px; }} .panel + .panel {{ margin-top: 18px; }} .project-footer nav {{ justify-content: flex-start; margin-top: 12px; }} }}
  </style>
</head>
<body>
  <div class="shell">
    <header class="top">
      <a class="brand" href="index.html" aria-label="{escape(title, quote=True)} project entry"><small>{escape(status)}</small><strong>{escape(title)}</strong></a>
      <nav class="top-nav" aria-label="{escape(title, quote=True)} project navigation">
        {top_nav_html}
        <a class="back" href="{escape(hub_href, quote=True)}">Project hub</a>
      </nav>
    </header>
    <main>
      <section class="panel">
        <span class="status">{escape(status)}</span>
        <p class="kicker">Stable project namespace</p>
        <h1>{escape(title)}</h1>
        <p>{escape(description)}</p>
        <p>This page reserves <strong>{escape(intended_future_url)}</strong> as the project entry while the source files remain in the shared static-site workspace.</p>
        <div class="actions" aria-label="{escape(title, quote=True)} actions">
          <a href="{escape(current_href, quote=True)}">Open current page</a>
          <a href="{escape(hub_href, quote=True)}">Back to hub</a>
        </div>
        <nav class="links" aria-label="{escape(title, quote=True)} start links">
          {start_link_html}
        </nav>
      </section>
      <aside class="panel">
        <dl>
          <div><dt>Current source location</dt><dd>{escape(current_source)}</dd></div>
          <div><dt>Target location</dt><dd>{escape(target_location)}</dd></div>
          <div><dt>Current page</dt><dd>{escape(current_url or "Not assigned")}</dd></div>
          <div><dt>Intended future URL</dt><dd>{escape(intended_future_url)}</dd></div>
        </dl>
        <div class="note">
          <dt>LLM notes</dt>
          <p>{escape(llm_notes)}</p>
        </div>
      </aside>
    </main>
    <footer class="project-footer">
      <div><strong>{escape(title)}</strong><br>{escape(status)} in the {escape(site_title)} workspace.</div>
      <nav aria-label="{escape(title, quote=True)} footer links">
        {start_link_html}
        <a href="{escape(hub_href, quote=True)}">Project hub</a>
      </nav>
    </footer>
  </div>
</body>
</html>
"""

    def write_project_namespace_pages(self, data: dict[str, Any]) -> None:
        registry = data.get("project_registry") if isinstance(data.get("project_registry"), dict) else {}
        projects = registry.get("projects") if isinstance(registry.get("projects"), list) else []
        if not projects:
            return

        print("\nWriting stable project namespace pages...")
        for project in projects:
            if not isinstance(project, dict):
                continue
            route = str(project.get("url") or "").strip()
            if not route or route.endswith(".html") or route.startswith(("http://", "https://", "mailto:", "tel:")):
                continue

            route = route.strip("/")
            destination = self.output_dir / route / "index.html"
            if destination.exists():
                print(f"   SKIP {route}/index.html already generated by a source page")
                continue

            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_text(self.project_namespace_html(project, route), encoding=TEXT_ENCODING)
            print(f"   OK Generated {route}/index.html")

    def bundle_css(self, *, minify_css: bool) -> None:
        css_src = self.static_dir / "css"
        if not css_src.exists():
            return

        parts_dir = css_src / "parts"
        part_files = sorted(parts_dir.glob("*.css")) if parts_dir.exists() else []

        if not part_files:
            for css_file in sorted(css_src.glob("*.css")):
                shutil.copy2(css_file, self.output_dir / css_file.name)
                print(f"   OK Copied {css_file.name}")
            return

        bundled = "\n".join(path.read_text(encoding=TEXT_ENCODING).rstrip() for path in part_files)
        bundled = bundled.rstrip() + "\n"
        if minify_css:
            bundled = minify_css_conservative(bundled)

        (self.output_dir / OUTPUT_STYLESHEET).write_text(bundled, encoding=TEXT_ENCODING)
        print(f"   OK Bundled {OUTPUT_STYLESHEET} ({len(part_files)} parts)")

        for css_file in sorted(css_src.glob("*.css")):
            if css_file.name == OUTPUT_STYLESHEET:
                continue
            shutil.copy2(css_file, self.output_dir / css_file.name)
            print(f"   OK Copied {css_file.name}")

    def copy_js(self) -> None:
        js_src = self.static_dir / "js"
        if not js_src.exists():
            return

        for js_file in sorted(js_src.rglob("*.js")):
            relative_path = js_file.relative_to(js_src)
            destination = self.output_dir / relative_path
            destination.parent.mkdir(parents=True, exist_ok=True)
            source = js_file.read_text(encoding=TEXT_ENCODING)
            source = source.replace("__ASSET_VERSION__", self.asset_version)
            destination.write_text(source, encoding=TEXT_ENCODING)
            print(f"   OK Copied {relative_path.as_posix()}")

    def write_runtime_config(self, data: dict[str, Any]) -> None:
        compliance = data.get("compliance") or {}
        cookies = compliance.get("cookies") if isinstance(compliance.get("cookies"), dict) else {}
        config = {
            "analyticsEnabled": bool(self.config.get("features", {}).get("enable_analytics", False)),
            "analytics": {
                "measurementId": self.config.get("features", {}).get("analytics_measurement_id", "G-KE98KY192J"),
            },
            "conversionValues": CONVERSION_VALUES,
            "contactIntentOptions": (data.get("contact_intake") or {}).get("intent_options", []),
            "cookies": {
                "consentRequired": bool(cookies.get("consent_required", False)),
                "policyUrl": cookies.get("policy_url", "cookie-policy.html"),
                "categories": cookies.get("categories", {}),
            },
        }
        payload = json.dumps(config, indent=4, ensure_ascii=True)
        destination = self.output_dir / "modules" / "runtime-config.js"
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(f"export const runtimeConfig = {payload};\n", encoding=TEXT_ENCODING)
        print("   OK Generated modules/runtime-config.js")

    def copy_images(self) -> None:
        img_src = self.static_dir / "images"
        img_dest = self.output_dir / "images"

        if not img_src.exists():
            return

        if img_dest.exists():
            shutil.rmtree(img_dest)
        shutil.copytree(img_src, img_dest, ignore=shutil.ignore_patterns("originals"))
        print("   OK Copied images/ directory")

    def copy_seo_files(self) -> None:
        for filename in SEO_FILES:
            src = self.static_dir / filename
            if src.exists():
                shutil.copy2(src, self.output_dir / filename)
                print(f"   OK Copied {filename}")

    def copy_static_files(self, data: dict[str, Any], *, minify_css: bool = False) -> None:
        print("\nCopying static assets...")

        if not self.static_dir.exists():
            print(f"   WARNING Static directory not found: {self.static_dir}")
            return

        self.bundle_css(minify_css=minify_css)
        self.copy_js()
        self.write_runtime_config(data)
        self.copy_images()
        self.copy_seo_files()

    def clean_output(self) -> None:
        if self.output_dir.exists():
            print(f"\nCleaning {self.output_dir}...")
            shutil.rmtree(self.output_dir)
        self.output_dir.mkdir(parents=True, exist_ok=True)

    def optimize_images(self) -> None:
        results = optimize_all()
        if results:
            output_count = sum(len(result.outputs) for result in results)
            print(f"   OK Optimized {len(results)} image original(s), {output_count} derivative file(s)")

    def build(self, *, clean: bool = True, minify_css: bool = False) -> None:
        started_at = time.perf_counter()

        if clean:
            self.clean_output()

        print("\nOptimizing image assets...")
        self.optimize_images()

        data = self.load_all_data()

        print("\nBuilding pages...")
        for page in page_sources():
            self.build_page(page, data)

        self.write_project_namespace_pages(data)
        self.copy_static_files(data, minify_css=minify_css)

        elapsed = time.perf_counter() - started_at
        print("\n" + "=" * 50)
        print(f"OK Build complete in {elapsed:.2f}s")
        print(f"Output: {self.output_dir}")
        print("=" * 50)

    def validate(self) -> bool:
        print("\nValidating output...")

        html_files = sorted(self.output_dir.rglob("*.html"))
        if not html_files:
            print("   ERROR No HTML files generated")
            return False

        print(f"   OK Generated {len(html_files)} HTML files")

        for filename in CRITICAL_OUTPUT_FILES:
            if not (self.output_dir / filename).exists():
                print(f"   ERROR Missing critical file: {filename}")
                return False
        print("   OK All critical files present")

        from validator import SiteValidator

        print("\n" + "=" * 60)
        print("QUALITY VALIDATION")
        print("=" * 60)

        validator = SiteValidator(self.output_dir)
        results = validator.validate_all()
        print(validator.generate_report(results))
        validator.save_report(VALIDATION_REPORT_PATH, results)

        total_errors = sum(len(result.errors) for result in results)
        if total_errors > 0:
            print(f"\nValidation failed with {total_errors} errors")
            return False

        print("\nOK Validation passed")
        return True


def run_source_contracts() -> bool:
    from tools.check_content_contracts import main as check_content_contracts
    from tools.check_site_contracts import main as check_site_contracts

    return check_content_contracts() == 0 and check_site_contracts() == 0


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Build the static website")
    parser.add_argument("--no-clean", action="store_true", help="Do not clean output directory")
    parser.add_argument("--validate", action="store_true", help="Run source and output validation")
    parser.add_argument("--minify-css", action="store_true", help="Conservatively minify bundled CSS output")
    return parser.parse_args()


def main() -> None:
    args = parse_args()

    try:
        optimize_all()

        if args.validate and not run_source_contracts():
            sys.exit(1)

        builder = SiteBuilder()
        builder.build(clean=not args.no_clean, minify_css=args.minify_css)

        if args.validate and not builder.validate():
            sys.exit(1)

        print("\nSuccess. Your site is ready.")
    except KeyboardInterrupt:
        print("\n\nBuild cancelled by user")
        sys.exit(1)
    except Exception as exc:
        print(f"\nBuild failed: {exc}")
        raise


if __name__ == "__main__":
    main()
