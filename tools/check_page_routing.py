#!/usr/bin/env python3
"""Validate static page discovery and output routing contracts."""

from __future__ import annotations

from pathlib import Path

from tools.site_framework import (
    HOME_OUTPUT,
    HOME_SOURCE,
    PAGES_DIR,
    ROOT,
    PageSource,
    canonical_path_for_page,
    output_name,
    output_path_for_page,
    page_sources,
    permalink_to_output_path,
)


PERMALINK_CASES = {
    "/": "index.html",
    "/projects/framework/": "projects/framework/index.html",
    "projects/legacy-defenders/": "projects/legacy-defenders/index.html",
    "/projects/legacy-defenders/guide/": "projects/legacy-defenders/guide/index.html",
    "/projects/legacy-defenders/guide.html": "projects/legacy-defenders/guide.html",
}


def check_permalink_normalization(errors: list[str]) -> None:
    for value, expected in PERMALINK_CASES.items():
        actual = permalink_to_output_path(value).as_posix()
        if actual != expected:
            errors.append(f"permalink_to_output_path({value!r}) returned {actual!r}; expected {expected!r}")


def check_output_paths(errors: list[str]) -> None:
    seen: dict[str, str] = {}

    for page in page_sources():
        output = page.output_name
        if output.startswith("/") or output.startswith("../") or "/../" in output:
            errors.append(f"{page.source_label}: invalid output path {output!r}")

        if Path(output).suffix != ".html":
            errors.append(f"{page.source_label}: output path must end with .html: {output!r}")

        if output in seen:
            errors.append(f"{page.source_label}: duplicate output path {output!r}; also used by {seen[output]}")
        seen[output] = page.source_label


def check_flat_page_compatibility(errors: list[str]) -> None:
    for page in page_sources():
        try:
            page.path.relative_to(PAGES_DIR)
        except ValueError:
            continue

        if page.frontmatter.get("permalink") or page.frontmatter.get("output_path") or page.frontmatter.get("output"):
            continue

        expected = HOME_OUTPUT if page.path.name == HOME_SOURCE else output_name(page.path)
        if page.output_name != expected:
            errors.append(
                f"{page.source_label}: flat page output changed to {page.output_name!r}; expected {expected!r}"
            )


def check_project_page_contracts(errors: list[str]) -> None:
    for page in page_sources():
        source = page.source_label
        if "/projects/" in f"/{source}" and "/pages/" in source and not page.project_id:
            errors.append(f"{source}: project page was discovered without a project_id")
        if source.startswith("content/internal/pages/") and page.project_id != "internal-docs":
            errors.append(f"{source}: internal page should infer project_id 'internal-docs'")


def check_frontmatter_routing_examples(errors: list[str]) -> None:
    page = PageSource(
        path=ROOT / "content" / "projects" / "example" / "pages" / "index.md",
        frontmatter={
            "project": "example",
            "layout": "page",
            "title": "Example",
            "description": "Example",
            "page_id": "example",
            "permalink": "/projects/example/",
        },
        body="Example",
        project_id="example",
        project_root=ROOT / "content" / "projects" / "example",
    )

    if output_path_for_page(page).as_posix() != "projects/example/index.html":
        errors.append("frontmatter permalink fixture did not produce projects/example/index.html")

    if canonical_path_for_page(page) != "/projects/example/":
        errors.append("frontmatter permalink fixture did not preserve canonical /projects/example/")

    explicit = PageSource(
        path=ROOT / "content" / "projects" / "example" / "pages" / "brief.md",
        frontmatter={
            "project": "example",
            "layout": {"default": "page", "example": "mini_brief"},
            "title": "Brief",
            "description": "Brief",
            "page_id": "brief",
            "output_path": "projects/example/brief.html",
        },
        body="Brief",
        project_id="example",
        project_root=ROOT / "content" / "projects" / "example",
    )

    if output_path_for_page(explicit).as_posix() != "projects/example/brief.html":
        errors.append("frontmatter output_path fixture did not produce projects/example/brief.html")

    if explicit.layout_name != "mini_brief":
        errors.append("project-specific layout fixture did not select mini_brief")


def main() -> int:
    errors: list[str] = []

    check_permalink_normalization(errors)
    check_output_paths(errors)
    check_flat_page_compatibility(errors)
    check_project_page_contracts(errors)
    check_frontmatter_routing_examples(errors)

    if errors:
        print("Page routing check failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print("OK page routing checks passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
