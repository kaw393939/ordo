# Multi-Project Static Builder Refactor Plan

This plan describes how to evolve the current static generator from a flat page builder into a multi-project builder that can support nested project source folders, project-specific data, project-specific navigation, project-specific templates, explicit permalink/output frontmatter, and compatibility pages.

Do not migrate source files as part of this plan. The purpose of this document is to define the engineering sequence and safety checks before migration begins.

## Current State

The repository is already a multi-project workspace, but the builder is still mostly single-site and flat.

- Root `/` is the project hub.
- Phase 4 added `content/data/project-registry.yaml` as the source of truth for active projects.
- Phase 5 added stable namespace bridge pages:
  - `/projects/framework/`
  - `/projects/legacy-defenders/`
  - `/projects/consulting/`
  - `/projects/elixir-runtime/`
  - `/projects/ux-research/`
  - `/internal/`
- `content/pages/*.md` is still the only page source folder.
- `content/data/*.yaml` is still loaded globally.
- `templates/*.html` is still global.
- Output names are derived from source filename only.
- Nested output is possible only through the bridge-page writer in `build.py`, not normal page frontmatter.

The next refactor should make projects first-class without breaking the flat URLs that already exist.

## Goals

1. Support nested source folders such as `content/projects/legacy-defenders/pages/`.
2. Support project-specific data such as `content/projects/legacy-defenders/data/`.
3. Support project-specific navigation and templates without duplicating the whole site.
4. Support explicit permalink/output frontmatter.
5. Preserve existing flat URLs through compatibility pages or redirects.
6. Keep `content/data/project-registry.yaml` as the routing/source-of-truth layer.
7. Keep root `/` as the project hub.
8. Preserve `legacy-defenders.html` until compatibility analytics show it can be retired.

## Non-Goals

- Do not migrate content files yet.
- Do not redesign the pages.
- Do not change the public content strategy.
- Do not add a backend runtime.
- Do not convert to a different static site framework.

## Target Source Structure

The desired source tree should look like this:

```text
content/
  pages/
    home.md
    system-brief.md
    system-orientation.md
  data/
    project-registry.yaml
    global-navigation.yaml
    compliance.yaml
  projects/
    framework/
      project.yaml
      pages/
        index.md
        system-map.md
        governance.md
      data/
        navigation.yaml
        framework-modules.yaml
      templates/
        framework_home.html
    legacy-defenders/
      project.yaml
      pages/
        index.md
        preliminary-strategy.md
        guide.md
        services.md
      data/
        navigation.yaml
        sample-estate-pack.yaml
        situations.yaml
      templates/
        legacy_home.html
        estate_strategy_report.html
    consulting/
      project.yaml
      pages/
        index.md
      data/
        navigation.yaml
    elixir-runtime/
      project.yaml
      pages/
        index.md
      data/
        navigation.yaml
    ux-research/
      project.yaml
      pages/
        index.md
        report-library.md
      data/
        personas.yaml
    internal/
      project.yaml
      pages/
        index.md
        founder-plan.md
      data/
        navigation.yaml
```

Top-level `content/pages/` remains for root/system pages that belong to the whole workspace.

## Project Metadata

Each project should have `project.yaml`:

```yaml
project:
  id: "legacy-defenders"
  title: "Legacy Defenders"
  namespace: "projects/legacy-defenders"
  current_url: "legacy-defenders.html"
  home: "index.md"
  status: "Vertical proof"
  public: true
  noindex: false
  source_root: "content/projects/legacy-defenders"
  template_roots:
    - "content/projects/legacy-defenders/templates"
    - "templates"
  data_roots:
    - "content/data"
    - "content/projects/legacy-defenders/data"
  compatibility:
    - from: "legacy-defenders.html"
      to: "projects/legacy-defenders/"
      mode: "canonical-bridge"
```

`content/data/project-registry.yaml` should keep the cross-project index. `project.yaml` should own project-specific build behavior.

## Page Frontmatter Contract

Pages should support explicit output and project ownership:

```yaml
---
title: "Legacy Defenders"
description: "Talk to Keith and start a preliminary estate strategy."
layout: "legacy_home"
project: "legacy-defenders"
permalink: "/projects/legacy-defenders/"
output_path: "projects/legacy-defenders/index.html"
legacy_outputs:
  - "legacy-defenders.html"
canonical: "/projects/legacy-defenders/"
active_nav: "home"
robots: "index, follow"
---
```

Rules:

- `permalink` is the public URL path.
- `output_path` is optional; if omitted, derive it from `permalink`.
- If both are omitted, keep today’s flat filename behavior for compatibility during transition.
- `legacy_outputs` generates compatibility pages or duplicate pages depending on mode.
- `canonical` defaults to `permalink`.
- `project` determines data scope, navigation scope, and template lookup order.

## Output Path Rules

Add a new function in `tools/site_framework.py`:

```python
def output_path_for_page(page: PageSource) -> Path:
    ...
```

Resolution order:

1. `frontmatter.output_path`
2. `frontmatter.permalink`
3. current behavior: `home.md -> index.html`, otherwise `{stem}.html`

Permalink normalization:

- `/projects/legacy-defenders/` -> `projects/legacy-defenders/index.html`
- `/projects/legacy-defenders/guide/` -> `projects/legacy-defenders/guide/index.html`
- `/projects/legacy-defenders/guide.html` -> `projects/legacy-defenders/guide.html`
- `projects/legacy-defenders/` should be accepted but normalized internally.

The builder should always create parent directories before writing output.

## Page Discovery

Replace the current flat discovery:

```python
PAGES_DIR.glob("*.md")
```

with a recursive discovery model:

1. Load root pages from `content/pages/*.md`.
2. Load project pages from `content/projects/*/pages/**/*.md`.
3. Exclude files beginning with `_`.
4. Attach derived metadata to each `PageSource`:
   - `project_id`
   - `source_root`
   - `project_root`
   - `relative_source_path`
   - `output_path`
   - `permalink`

`PageSource` should become:

```python
@dataclass(frozen=True)
class PageSource:
    path: Path
    frontmatter: dict[str, Any]
    body: str
    project_id: str | None = None
    project_root: Path | None = None
```

Keep backward compatibility for old callers by retaining `output_name`, but implement it as `output_path.name` or mark it deprecated.

## Data Loading

Current behavior loads all `content/data/*.yaml` globally. The refactor should support layered data.

Recommended merge order:

1. Global data from `content/data/*.yaml`
2. Project data from `content/projects/{project}/data/*.yaml`
3. Page frontmatter values

For each page render, build a page-specific context:

```python
context = {
  **global_data,
  **project_data[project_id],
  "project": project_config,
  "project_registry": global_data["project_registry"],
  "page": page.frontmatter,
}
```

Important rule: project data may override global keys only inside that project render context. It should not mutate global data.

Recommended implementation:

- `load_global_data()`
- `load_project_configs()`
- `load_project_data(project_id)`
- `render_context_for(page)`

Data naming:

- `navigation.yaml` inside a project should become `navigation` for that project only.
- If a project needs access to global navigation, expose it as `global_navigation`.
- Keep `project_registry` global.

## Navigation Model

Navigation should become project-aware.

Root pages:

- Use global navigation.
- Root header links to stable project namespaces.

Project pages:

- Use project navigation from `content/projects/{project}/data/navigation.yaml` when present.
- Fall back to global navigation only when a project navigation file is missing.
- The current project should get `aria-current="page"` at the correct nav item.

Suggested navigation context:

```python
context["navigation"] = project_navigation or global_navigation
context["global_navigation"] = global_navigation
context["project_navigation"] = project_navigation
```

This keeps old templates working while making project-specific templates possible.

## Template Resolution

Current Jinja loader only uses `templates/`.

Use a `ChoiceLoader` or per-page environment:

1. `content/projects/{project}/templates/`
2. `templates/`

This lets Legacy Defenders override `legacy_home.html` without changing framework or consulting pages.

Implementation options:

- Simple path routing: create a new Jinja environment per project with a `ChoiceLoader`.
- Cached environments: `self.jinja_envs[project_id]`.

Preferred:

```python
def jinja_environment_for(project_id: str | None) -> Environment:
    loaders = []
    if project_id:
        loaders.append(FileSystemLoader(project_template_dir))
    loaders.append(FileSystemLoader(global_template_dir))
    return Environment(loader=ChoiceLoader(loaders), ...)
```

## Asset URL Strategy

Nested pages break naive relative links such as `styles.css` or `main.js`.

Add URL helpers:

```python
asset_url("styles.css", page)
page_url("legacy-defenders", page)
relative_url("guide.html", page)
```

Minimum first pass:

- Add `asset_prefix` to render context based on output depth.
- Update `templates/base.html` to use `{{ asset_prefix }}styles.css`.
- Update script, image, and runtime-config links to use `asset_prefix`.

Better long-term:

- Store canonical page URLs in a route table.
- Use `url_for_page(page_id)` and `url_for_project(project_id)`.

Do not rely on root-relative URLs because the site may need GitHub Pages subpath compatibility.

## Redirects And Compatibility Pages

Static hosting may not support server redirects. Use compatibility pages where needed.

Compatibility modes:

### `canonical-bridge`

Render a small page at the old URL with:

- canonical link to the new URL
- clear button to the new URL
- optional meta refresh after a short delay
- noindex if appropriate

### `duplicate-canonical`

Render the same content at both old and new paths, but set canonical to the new path.

Use only when preserving the exact old page experience is important during transition.

### `redirect-manifest`

Generate `_redirects` or hosting-specific redirect config if the hosting target supports it later.

For now:

- Keep existing flat pages live.
- New nested pages become canonical when migrated.
- Old flat pages become bridge pages only after their replacement is fully validated.

## Registry Updates

Extend `content/data/project-registry.yaml` after builder support lands:

```yaml
projects:
  - id: "legacy-defenders"
    url: "projects/legacy-defenders/"
    source_root: "content/projects/legacy-defenders"
    page_root: "content/projects/legacy-defenders/pages"
    data_root: "content/projects/legacy-defenders/data"
    template_root: "content/projects/legacy-defenders/templates"
    current_url: "legacy-defenders.html"
    compatibility:
      - from: "legacy-defenders.html"
        to: "projects/legacy-defenders/"
        mode: "canonical-bridge"
```

The registry should answer: what project exists, where it lives, what stable URL it owns, and how old URLs should behave.

## Implementation Sequence

### Step 1: Add Route And Output Primitives

Files:

- `tools/site_framework.py`
- `build.py`
- `validator.py`

Work:

- Add `output_path_for_page`.
- Add `permalink_to_output_path`.
- Add recursive generated HTML validation if not already present.
- Keep flat output behavior as fallback.

Validation:

- `site.py check`
- Confirm current output is unchanged except harmless ordering/log changes.

### Step 2: Add Project Discovery Without Moving Files

Files:

- `tools/site_framework.py`
- `build.py`

Work:

- Add discovery support for `content/projects/*/pages/**/*.md`.
- Keep `content/pages/*.md`.
- Add empty `content/projects/.gitkeep` only if needed.
- Do not migrate real pages yet.

Validation:

- `site.py check`
- Add a temporary fixture page in a test branch or test-only folder if needed, then remove it.

### Step 3: Add Data Layering

Files:

- `build.py`
- `tools/site_framework.py`

Work:

- Split global and project data loading.
- Cache project data by project ID.
- Merge per render without mutating shared dictionaries.
- Add `project`, `project_id`, `project_registry`, `global_navigation`, and project-local `navigation` to context.

Validation:

- Existing pages still render.
- Existing templates that reference `navigation` continue to work.
- Add one test project data file and verify it is visible only to that project.

### Step 4: Add Project Template Lookup

Files:

- `build.py`

Work:

- Add project-aware Jinja environments.
- Lookup project templates before global templates.
- Keep global templates as fallback.

Validation:

- Existing pages still render from global templates.
- A temporary project template override works.
- Missing project template falls back to global template.

### Step 5: Add Asset Prefix And URL Helpers

Files:

- `build.py`
- `templates/base.html`
- templates/components and macros that link assets

Work:

- Add `asset_prefix` based on output depth.
- Replace hardcoded asset URLs in base templates.
- Add a `relative_url` helper or filter for page-to-page links.

Validation:

- Root page assets still load.
- Nested project page assets load.
- Generated-site integrity catches broken nested links.
- Visual QA includes nested pages.

### Step 6: Add Compatibility Page Support

Files:

- `build.py`
- `templates/compatibility_redirect.html` or generator method

Work:

- Add `legacy_outputs` frontmatter support.
- Add registry compatibility support.
- Render compatibility pages with canonical links.
- Support meta refresh only after visible fallback link.

Validation:

- Old flat URLs resolve.
- Canonical points to new nested URL.
- No broken links.

### Step 7: Migrate One Low-Risk Project First

Recommended first project: `ux-research`.

Why:

- It is mostly content/docs.
- It has lower customer-facing risk than Legacy Defenders.
- It exercises nested pages and report-library links.

Work:

- Move UX source pages into `content/projects/ux-research/pages/`.
- Move UX data into `content/projects/ux-research/data/` if useful.
- Keep compatibility pages for old flat URLs.

Validation:

- `site.py check`
- `site.py visual-qa`
- Compare old and new screenshots.
- Verify old UX flat URLs still resolve.

### Step 8: Migrate Legacy Defenders Last

Legacy Defenders should move after the builder has already proven nested project pages with Framework, Consulting, or UX.

Reasons:

- It has the most customer-sensitive UX.
- It uses many custom templates and JS modules.
- It has the preserved Keith chat homepage.
- It has more SEO/customer-facing risk.

Migration order inside Legacy:

1. `legacy-defenders.md` homepage.
2. Strategy/report pages.
3. Mini-brief pages.
4. Situation pages.
5. Service/guide/story pages.
6. Internal/founder pages only if they belong under `/internal/`.

## Validation Plan

Run after every implementation step:

```powershell
.\.venv\Scripts\python.exe site.py check
```

Run after routing/template/asset changes:

```powershell
.\.venv\Scripts\python.exe site.py visual-qa
```

Manual checks:

- Root `/` still renders the project hub.
- `/projects/framework/` resolves.
- `/projects/legacy-defenders/` resolves.
- `/projects/consulting/` resolves.
- `/projects/elixir-runtime/` resolves.
- `/projects/ux-research/` resolves.
- `/internal/` resolves and is noindex/disallowed.
- `legacy-defenders.html` still resolves until explicitly retired.
- Nested pages load CSS, JS, images, and module scripts.
- Header/footer links resolve from root pages and nested pages.
- Canonical tags point to the intended stable URL.
- Old URLs either render the old page or a clear compatibility page.

Automated checks to add:

- Unit tests for `permalink_to_output_path`.
- Unit tests for `output_path_for_page`.
- Unit tests for relative URL generation at depths 0, 1, 2, and 3.
- Integrity check should use `rglob("*.html")`.
- Source contract check should understand project pages, not only `content/pages/*.md`.

## Risks

### Relative Links Break On Nested Pages

Risk: CSS, JS, images, and page links break when pages move under `/projects/.../`.

Mitigation:

- Add `asset_prefix`.
- Add URL helpers.
- Expand validator to check nested pages.
- Add visual QA coverage for nested routes.

### Global Data Leaks Into Projects

Risk: Legacy data appears on Consulting pages or internal data appears in public pages.

Mitigation:

- Use per-page context merges.
- Keep global data read-only.
- Add project data namespace tests.

### Template Override Confusion

Risk: A project template silently overrides a global template and changes unrelated pages.

Mitigation:

- Log the resolved template path during verbose builds.
- Keep project template names specific where possible.
- Use fallback only after project lookup.

### SEO Confusion During Migration

Risk: Old and new URLs both index with duplicate content.

Mitigation:

- Use canonical tags.
- Use noindex bridge pages where appropriate.
- Update sitemap to stable project URLs.
- Keep compatibility pages clear and temporary.

### Legacy Defenders Regression

Risk: The preserved chat homepage or strategy pages break during migration.

Mitigation:

- Migrate Legacy last.
- Keep `legacy-defenders.html` compatibility until manually retired.
- Visual QA Legacy desktop/mobile before and after.

### Scope Creep

Risk: Builder refactor turns into page redesign or backend work.

Mitigation:

- Treat this as infrastructure only.
- Do not rewrite content during migration.
- Keep commits small and phase-based.

## Acceptance Criteria

The builder refactor is complete when:

- Project pages can live under `content/projects/{project}/pages/`.
- Project data can live under `content/projects/{project}/data/`.
- Project templates can live under `content/projects/{project}/templates/`.
- Pages can declare `permalink` and output nested URLs.
- Existing flat pages still work through compatibility behavior.
- Root `/` remains the project hub.
- The registry remains the source of truth for project entries.
- `site.py check` passes with 0 generated-site errors and warnings.
- Visual QA includes at least one page from each project namespace.

## Recommended Commit Strategy

Use small commits or implementation phases:

1. Routing primitives and validator.
2. Recursive source discovery.
3. Project data layering.
4. Project template lookup.
5. Asset prefix and URL helpers.
6. Compatibility page generation.
7. Migrate UX Research as proof.
8. Migrate Framework.
9. Migrate Consulting.
10. Migrate Elixir Runtime.
11. Migrate Legacy Defenders.
12. Migrate Internal Docs.

Each phase should be independently reversible.

