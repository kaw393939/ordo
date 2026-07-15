"""Shared primitives for the static site framework."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
import re
from typing import Any

import yaml


ROOT = Path(__file__).resolve().parents[1]
CONTENT_DIR = ROOT / "content"
PAGES_DIR = CONTENT_DIR / "pages"
PROJECTS_DIR = CONTENT_DIR / "projects"
INTERNAL_DIR = CONTENT_DIR / "internal"
DATA_DIR = CONTENT_DIR / "data"
SITE_PROFILE_CONFIG = CONTENT_DIR / "site-profile.yaml"
SITE_PROFILES_DIR = CONTENT_DIR / "profiles"
TEMPLATES_DIR = ROOT / "templates"
STATIC_DIR = ROOT / "static"
DOCS_DIR = ROOT / "docs"
CONTENT_CONFIG = CONTENT_DIR / "config.yaml"

HOME_SOURCE = "home.md"
HOME_OUTPUT = "index.html"
OUTPUT_STYLESHEET = "styles.css"
CRITICAL_OUTPUT_FILES = (HOME_OUTPUT, OUTPUT_STYLESHEET)
VALIDATION_REPORT = "validation-report.json"
VALIDATION_REPORT_PATH = ROOT / VALIDATION_REPORT
MARKDOWN_EXTENSIONS = ["meta", "extra", "codehilite", "toc"]
TEXT_ENCODING = "utf-8"


@dataclass(frozen=True)
class PageSource:
    path: Path
    frontmatter: dict[str, Any]
    body: str
    project_id: str | None = None
    project_root: Path | None = None

    @property
    def output_name(self) -> str:
        return output_path_for_page(self).as_posix()

    @property
    def output_path(self) -> Path:
        return output_path_for_page(self)

    @property
    def canonical_path(self) -> str:
        return canonical_path_for_page(self)

    @property
    def layout_name(self) -> str:
        return layout_name_for_page(self)

    @property
    def asset_prefix(self) -> str:
        return asset_prefix_for_output(self.output_path)

    @property
    def source_label(self) -> str:
        return self.path.relative_to(ROOT).as_posix()


def project_path(path: str | Path) -> Path:
    path = Path(path)
    return path if path.is_absolute() else ROOT / path


def read_text(path: str | Path) -> str:
    return project_path(path).read_text(encoding=TEXT_ENCODING)


def write_text(path: str | Path, value: str) -> None:
    project_path(path).write_text(value, encoding=TEXT_ENCODING)


def load_yaml(path: str | Path) -> Any:
    return yaml.safe_load(read_text(path)) or {}


def load_content_config() -> dict[str, Any]:
    config = load_yaml(CONTENT_CONFIG)
    return config if isinstance(config, dict) else {}


def load_site_profile_config() -> dict[str, Any]:
    config = load_yaml(SITE_PROFILE_CONFIG) if SITE_PROFILE_CONFIG.exists() else {}
    return config if isinstance(config, dict) else {}


def load_site_profiles() -> dict[str, dict[str, Any]]:
    config = load_site_profile_config()
    profiles: dict[str, dict[str, Any]] = {}

    inline_profile = config.get("profile")
    if isinstance(inline_profile, dict):
        profile_id = str(inline_profile.get("id") or "default")
        profiles[profile_id] = inline_profile

    profiles_dir_value = config.get("profiles_dir", SITE_PROFILES_DIR.relative_to(CONTENT_DIR).as_posix())
    profiles_dir = CONTENT_DIR / str(profiles_dir_value)
    if profiles_dir.exists():
        for path in sorted(profiles_dir.glob("*.yaml")):
            loaded = load_yaml(path)
            profile = loaded.get("profile") if isinstance(loaded, dict) else None
            if not isinstance(profile, dict):
                continue

            profile_id = str(profile.get("id") or path.stem)
            profiles[profile_id] = profile

    return profiles


def active_site_profile() -> dict[str, Any]:
    config = load_site_profile_config()
    profiles = load_site_profiles()
    active_id = str(config.get("active_profile") or next(iter(profiles), ""))
    return profiles.get(active_id, {})


def build_config(config: dict[str, Any] | None = None) -> dict[str, Any]:
    value = (load_content_config() if config is None else config).get("build") or {}
    return value if isinstance(value, dict) else {}


def configured_output_dir(config: dict[str, Any] | None = None) -> Path:
    return project_path(build_config(config).get("output_dir", DOCS_DIR.relative_to(ROOT)))


def configured_static_dir(config: dict[str, Any] | None = None) -> Path:
    return project_path(build_config(config).get("static_dir", STATIC_DIR.relative_to(ROOT)))


def configured_templates_dir(config: dict[str, Any] | None = None) -> Path:
    return project_path(build_config(config).get("template_dir", TEMPLATES_DIR.relative_to(ROOT)))


def inferred_project_context(path: Path, frontmatter: dict[str, Any] | None = None) -> tuple[str | None, Path | None]:
    frontmatter = frontmatter or {}
    explicit_project = frontmatter.get("project")
    project_id = str(explicit_project).strip() if explicit_project not in ("", None) else None
    project_root: Path | None = None

    try:
        relative = path.relative_to(CONTENT_DIR)
    except ValueError:
        relative = path

    parts = relative.parts
    if len(parts) >= 3 and parts[0] == "projects" and parts[2] == "pages":
        project_id = project_id or parts[1]
        project_root = CONTENT_DIR / "projects" / parts[1]
    elif len(parts) >= 2 and parts[0] == "internal" and parts[1] == "pages":
        project_id = project_id or "internal-docs"
        project_root = CONTENT_DIR / "internal"
    elif project_id:
        candidate = CONTENT_DIR / "projects" / project_id
        if project_id == "internal-docs":
            project_root = CONTENT_DIR / "internal"
        elif candidate.exists():
            project_root = candidate

    return project_id, project_root


def parse_frontmatter(path: str | Path) -> PageSource:
    path = project_path(path)
    raw = read_text(path)
    normalized = raw.replace("\r\n", "\n").replace("\r", "\n")

    if not normalized.startswith("---\n"):
        project_id, project_root = inferred_project_context(path, {})
        return PageSource(path=path, frontmatter={}, body=raw, project_id=project_id, project_root=project_root)

    lines = normalized.split("\n")
    for index, line in enumerate(lines[1:], start=1):
        if line.strip() != "---":
            continue

        loaded = yaml.safe_load("\n".join(lines[1:index])) or {}
        frontmatter = loaded if isinstance(loaded, dict) else {}
        body = "\n".join(lines[index + 1 :]).strip()
        project_id, project_root = inferred_project_context(path, frontmatter)
        return PageSource(path=path, frontmatter=frontmatter, body=body, project_id=project_id, project_root=project_root)

    project_id, project_root = inferred_project_context(path, {})
    return PageSource(path=path, frontmatter={}, body=raw, project_id=project_id, project_root=project_root)


def output_name(path: str | Path) -> str:
    path = Path(path)
    return HOME_OUTPUT if path.name == HOME_SOURCE else f"{path.stem}.html"


def permalink_to_output_path(value: str | Path) -> Path:
    permalink = str(value).strip().split("#", 1)[0].split("?", 1)[0]
    permalink = permalink.replace("\\", "/").lstrip("/")

    if permalink in {"", "."}:
        return Path(HOME_OUTPUT)

    if permalink.endswith("/"):
        return Path(permalink) / "index.html"

    path = Path(permalink)
    if path.suffix:
        return path

    return path / "index.html"


def output_path_for_page(page: PageSource | Path | str) -> Path:
    if not isinstance(page, PageSource):
        return Path(output_name(page))

    for key in ("output_path", "output"):
        value = page.frontmatter.get(key)
        if value not in ("", None):
            return permalink_to_output_path(str(value))

    permalink = page.frontmatter.get("permalink")
    if permalink not in ("", None):
        return permalink_to_output_path(str(permalink))

    return Path(output_name(page.path))


def canonical_path_for_page(page: PageSource) -> str:
    permalink = page.frontmatter.get("permalink")
    if permalink not in ("", None):
        value = str(permalink).strip()
        return value if value.startswith("/") else f"/{value}"

    output_path = output_path_for_page(page).as_posix()
    return "/" if output_path == HOME_OUTPUT else f"/{output_path}"


def layout_name_for_page(page: PageSource) -> str:
    frontmatter = page.frontmatter
    project_id = page.project_id
    layout = frontmatter.get("layout", "page")

    project_layout = frontmatter.get("project_layout")
    if project_id and project_layout not in ("", None):
        return str(project_layout)

    layout_map = frontmatter.get("project_layouts") or frontmatter.get("layouts")
    if isinstance(layout_map, dict):
        if project_id and layout_map.get(project_id) not in ("", None):
            return str(layout_map[project_id])
        if layout_map.get("default") not in ("", None):
            return str(layout_map["default"])

    if isinstance(layout, dict):
        if project_id and layout.get(project_id) not in ("", None):
            return str(layout[project_id])
        if layout.get("default") not in ("", None):
            return str(layout["default"])
        return "page"

    return str(layout or "page")


def asset_prefix_for_output(output_path: Path | str) -> str:
    path = Path(str(output_path).replace("\\", "/"))
    parent = path.parent.as_posix()
    if parent in {"", "."}:
        return ""
    return "../" * len([part for part in parent.split("/") if part])


def project_template_dirs(page: PageSource) -> list[Path]:
    dirs: list[Path] = []
    if page.project_root:
        candidate = page.project_root / "templates"
        if candidate.exists():
            dirs.append(candidate)
    return dirs


def template_exists_for_page(page: PageSource, layout: str | None = None) -> bool:
    template_name = f"{layout or page.layout_name}.html"
    return any((directory / template_name).exists() for directory in [*project_template_dirs(page), TEMPLATES_DIR])


def is_page_source_path(path: Path) -> bool:
    if path.name.startswith("_") or path.name.startswith("."):
        return False
    return not any(part.startswith("_") or part.startswith(".") for part in path.parts)


def discovered_page_paths() -> list[Path]:
    paths: set[Path] = set()

    if PAGES_DIR.exists():
        paths.update(path for path in PAGES_DIR.rglob("*.md") if is_page_source_path(path))

    if PROJECTS_DIR.exists():
        for project_pages in PROJECTS_DIR.glob("*/pages"):
            if project_pages.is_dir():
                paths.update(path for path in project_pages.rglob("*.md") if is_page_source_path(path))

    internal_pages = INTERNAL_DIR / "pages"
    if internal_pages.exists():
        paths.update(path for path in internal_pages.rglob("*.md") if is_page_source_path(path))

    return sorted(paths)


def slugify(value: str) -> str:
    value = value.strip().lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-")


def page_sources() -> list[PageSource]:
    return [parse_frontmatter(path) for path in discovered_page_paths()]


def generated_html_files(output_dir: str | Path | None = None) -> list[Path]:
    return sorted((project_path(output_dir) if output_dir else configured_output_dir()).rglob("*.html"))
