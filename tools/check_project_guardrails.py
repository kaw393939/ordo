#!/usr/bin/env python3
"""Guard project homepage, navigation, CSS, and sitemap contracts."""

from __future__ import annotations

from pathlib import Path
from urllib.parse import urlparse
from xml.etree import ElementTree as ET

from bs4 import BeautifulSoup

from tools.site_framework import ROOT, TEXT_ENCODING, configured_output_dir


OUTPUT_DIR = configured_output_dir()
SITE_ORIGIN = "https://legsontheground.com"
ROOT_HOMEPAGE = OUTPUT_DIR / "index.html"
LEGACY_HOMEPAGE = OUTPUT_DIR / "legacy-defenders.html"
SITEMAP = OUTPUT_DIR / "sitemap.xml"

ROOT_PROJECTS = {
    "Framework": "projects/framework/",
    "Legacy Defenders": "projects/legacy-defenders/",
    "Consulting Appliance": "projects/consulting/",
    "Elixir Runtime": "projects/elixir-runtime/",
    "UX Research": "projects/ux-research/",
    "Internal Docs": "internal/",
}

LEGACY_CHAT_MARKERS = (
    "data-strategy-demo",
    "data-strategy-composer",
    "data-strategy-input",
    "data-strategy-messages",
    "Talk to Keith",
    "Start with Keith",
    "Tell Keith what happened",
)

LEGACY_NAV_BLOCKED_HREF_PARTS = (
    "projects/framework",
    "agentic-business-appliance.html",
    "framework.html",
    "governance.html",
    "thesis.html",
    "education.html",
    "projects/consulting",
    "consulting-appliance.html",
    "projects/elixir-runtime",
    "elixir-runtime.html",
    "projects/ux-research",
    "ux-research.html",
    "internal/",
    "internal-info.html",
    "founder-",
)

SITEMAP_BLOCKED_PATHS = {
    "/agentic-business-appliance.html",
    "/framework.html",
    "/governance.html",
    "/thesis.html",
    "/education.html",
    "/consulting-appliance.html",
    "/elixir-runtime.html",
    "/system-brief.html",
    "/system-orientation.html",
    "/ux-research.html",
    "/ux-report-library.html",
    "/ux-think-aloud-protocol.html",
}

SITEMAP_BLOCKED_PREFIXES = (
    "/internal/",
    "/founder-",
    "/ux-persona-",
)


def read_html(path: Path, errors: list[str]) -> str:
    if not path.exists():
        errors.append(f"missing generated page: {path.relative_to(ROOT).as_posix()}")
        return ""
    return path.read_text(encoding=TEXT_ENCODING)


def soup_for(path: Path, errors: list[str]) -> BeautifulSoup:
    return BeautifulSoup(read_html(path, errors), "html.parser")


def body_classes(soup: BeautifulSoup) -> set[str]:
    body = soup.find("body")
    if not body:
        return set()
    classes = body.get("class") or []
    return {str(value) for value in classes}


def body_shell(soup: BeautifulSoup) -> str:
    body = soup.find("body")
    if not body:
        return ""
    return str(body.get("data-project-shell") or "")


def normalized_local_href(href: str) -> str:
    value = href.split("#", 1)[0].split("?", 1)[0].strip()
    if value.startswith(SITE_ORIGIN):
        value = value.removeprefix(SITE_ORIGIN).lstrip("/")
    return value.lstrip("/")


def local_stylesheet_hrefs(soup: BeautifulSoup) -> list[str]:
    hrefs: list[str] = []
    for link in soup.find_all("link", rel=lambda values: values and "stylesheet" in values):
        href = str(link.get("href") or "")
        if href.startswith(("http://", "https://", "//")):
            continue
        hrefs.append(normalized_local_href(href))
    return hrefs


def check_root_homepage(errors: list[str]) -> None:
    html = read_html(ROOT_HOMEPAGE, errors)
    soup = BeautifulSoup(html, "html.parser")
    classes = body_classes(soup)

    if "page-project-hub" not in classes or body_shell(soup) != "hub":
        errors.append("docs/index.html: root homepage must render as the project hub shell")

    if "home-strategy-app" in html or "data-strategy-composer" in html:
        errors.append("docs/index.html: root homepage must not become the Legacy chat app")

    for project_title, project_url in ROOT_PROJECTS.items():
        if project_title not in html:
            errors.append(f"docs/index.html: project hub is missing project title {project_title!r}")
        if project_url not in html:
            errors.append(f"docs/index.html: project hub is missing project URL {project_url!r}")

    if html.count("project-card") < 6:
        errors.append("docs/index.html: project hub should show the full multi-project card set")


def check_homepage_css(errors: list[str]) -> None:
    soup = soup_for(ROOT_HOMEPAGE, errors)
    hrefs = local_stylesheet_hrefs(soup)

    if not any(href.startswith("styles.css") for href in hrefs):
        errors.append("docs/index.html: root homepage must load bundled styles.css")

    wrong_hrefs = [href for href in hrefs if not href.startswith("styles.css")]
    if wrong_hrefs:
        errors.append(f"docs/index.html: root homepage loads unexpected local stylesheet(s): {', '.join(wrong_hrefs)}")

    html = read_html(ROOT_HOMEPAGE, errors)
    if "home.css" in html:
        errors.append("docs/index.html: root homepage should not load the legacy standalone home.css bundle")


def check_legacy_homepage(errors: list[str]) -> None:
    html = read_html(LEGACY_HOMEPAGE, errors)
    soup = BeautifulSoup(html, "html.parser")
    classes = body_classes(soup)

    if "page-legacy-defenders-home" not in classes or body_shell(soup) != "legacy-defenders":
        errors.append("docs/legacy-defenders.html: Legacy homepage must render in the Legacy project shell")

    for marker in LEGACY_CHAT_MARKERS:
        if marker not in html:
            errors.append(f"docs/legacy-defenders.html: missing Keith chat marker {marker!r}")

    if "data-strategy-file-input=\"camera\"" not in html or "capture=\"environment\"" not in html:
        errors.append("docs/legacy-defenders.html: Keith chat must keep mobile camera/photo intake support")


def check_legacy_nav_boundaries(errors: list[str]) -> None:
    for path in sorted(OUTPUT_DIR.rglob("*.html")):
        html = path.read_text(encoding=TEXT_ENCODING)
        if 'data-project-shell="legacy-defenders"' not in html:
            continue

        soup = BeautifulSoup(html, "html.parser")
        nav_regions = [region for region in (soup.find("header"), soup.find("footer")) if region]
        for region in nav_regions:
            for link in region.find_all("a", href=True):
                href = normalized_local_href(str(link.get("href") or ""))
                for blocked in LEGACY_NAV_BLOCKED_HREF_PARTS:
                    if blocked in href:
                        relative = path.relative_to(OUTPUT_DIR).as_posix()
                        errors.append(
                            f"docs/{relative}: Legacy header/footer links to non-Legacy project page {href!r}"
                        )


def sitemap_locations(errors: list[str]) -> list[str]:
    if not SITEMAP.exists():
        errors.append("docs/sitemap.xml is missing")
        return []

    root = ET.fromstring(SITEMAP.read_text(encoding=TEXT_ENCODING))
    namespace = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    return [loc.text or "" for loc in root.findall(".//sm:loc", namespace)]


def generated_page_for_url(url: str) -> Path | None:
    parsed = urlparse(url)
    path = parsed.path or "/"
    if not path.startswith("/"):
        path = f"/{path}"

    if path == "/":
        return OUTPUT_DIR / "index.html"
    if path.endswith("/"):
        return OUTPUT_DIR / path.strip("/") / "index.html"
    if path.endswith(".html"):
        return OUTPUT_DIR / path.lstrip("/")
    return None


def robots_content(path: Path) -> str:
    if not path.exists():
        return ""
    soup = BeautifulSoup(path.read_text(encoding=TEXT_ENCODING), "html.parser")
    robots = soup.find("meta", attrs={"name": "robots"})
    return str(robots.get("content") or "").lower() if robots else ""


def check_sitemap_guardrails(errors: list[str]) -> None:
    locations = sitemap_locations(errors)
    for url in locations:
        parsed = urlparse(url)
        path = parsed.path or "/"

        if path in SITEMAP_BLOCKED_PATHS or any(path.startswith(prefix) for prefix in SITEMAP_BLOCKED_PREFIXES):
            errors.append(f"docs/sitemap.xml: sitemap promotes internal/framework detail URL {url}")

        page = generated_page_for_url(url)
        if page and "noindex" in robots_content(page):
            relative = page.relative_to(OUTPUT_DIR).as_posix()
            errors.append(f"docs/sitemap.xml: sitemap includes noindex page {url} ({relative})")


def main() -> int:
    errors: list[str] = []

    check_root_homepage(errors)
    check_homepage_css(errors)
    check_legacy_homepage(errors)
    check_legacy_nav_boundaries(errors)
    check_sitemap_guardrails(errors)

    if errors:
        print("Project guardrail check failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print("OK project guardrails passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
