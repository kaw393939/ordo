"""Validate the Agentic Business Appliance development control plane."""

from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import unquote

import yaml


ROOT = Path(__file__).resolve().parents[1]
CONTROL = ROOT / "development-docs"
LINK_RE = re.compile(r"(?<!!)\[[^\]]+\]\(([^)]+)\)")

REQUIRED_FILES = (
    ROOT / "AGENTS.md",
    CONTROL / "README.md",
    CONTROL / "CURRENT-STATE.yaml",
    CONTROL / "PROJECT-BRIEF.md",
    CONTROL / "PRODUCT-UX.md",
    CONTROL / "SYSTEM-ARCHITECTURE.md",
    CONTROL / "FEATURE-MAP.md",
    CONTROL / "ROADMAP.md",
    CONTROL / "DEVELOPMENT-OPERATING-SYSTEM.md",
    CONTROL / "HUMAN-REVIEW.md",
    CONTROL / "GITHUB-WORKFLOW.md",
    CONTROL / "TRACEABILITY.md",
    CONTROL / "templates" / "feature-request.yaml",
    CONTROL / "templates" / "jit-spec.md",
    CONTROL / "templates" / "human-review.md",
    CONTROL / "templates" / "completion-evidence.yaml",
    ROOT / "archive" / "README.md",
)

ALLOWED_MILESTONE_STATES = {
    "proposed",
    "approved_for_spec",
    "specified",
    "implementing",
    "technical_review",
    "awaiting_human_review",
    "changes_requested",
    "approved",
    "complete",
    "blocked",
    "paused",
    "superseded",
    "canceled",
}


def relative(path: Path) -> str:
    return path.relative_to(ROOT).as_posix()


def check_required_files(errors: list[str]) -> None:
    for path in REQUIRED_FILES:
        if not path.is_file():
            errors.append(f"missing required file: {relative(path)}")


def check_agents_budget(errors: list[str]) -> None:
    path = ROOT / "AGENTS.md"
    if path.is_file() and path.stat().st_size > 32 * 1024:
        errors.append("AGENTS.md exceeds the default 32 KiB Codex instruction budget")


def check_current_state(errors: list[str]) -> None:
    path = CONTROL / "CURRENT-STATE.yaml"
    if not path.is_file():
        return

    try:
        state = yaml.safe_load(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, yaml.YAMLError) as exc:
        errors.append(f"invalid CURRENT-STATE.yaml: {exc}")
        return

    if not isinstance(state, dict):
        errors.append("CURRENT-STATE.yaml must contain a mapping")
        return

    milestone = state.get("current_milestone")
    if not isinstance(milestone, dict):
        errors.append("CURRENT-STATE.yaml is missing current_milestone")
        return

    for key in ("id", "title", "status", "outcome", "review_artifact"):
        if not milestone.get(key):
            errors.append(f"current_milestone.{key} is required")

    status = milestone.get("status")
    if status and status not in ALLOWED_MILESTONE_STATES:
        errors.append(f"unsupported current milestone status: {status}")

    review_value = milestone.get("review_artifact")
    if review_value and status in {"awaiting_human_review", "approved", "complete"}:
        review_path = ROOT / str(review_value)
        if not review_path.is_file():
            errors.append(f"review artifact does not exist: {review_value}")


def iter_local_markdown_links(path: Path):
    text = path.read_text(encoding="utf-8")
    for raw_target in LINK_RE.findall(text):
        target = raw_target.strip().strip("<>")
        if not target or target.startswith(("#", "http://", "https://", "mailto:")):
            continue
        target = unquote(target.split("#", 1)[0])
        if target:
            yield target


def check_links(errors: list[str]) -> None:
    for path in CONTROL.rglob("*.md"):
        for target in iter_local_markdown_links(path):
            resolved = (path.parent / target).resolve()
            try:
                resolved.relative_to(ROOT)
            except ValueError:
                errors.append(f"link escapes repository: {relative(path)} -> {target}")
                continue
            if not resolved.exists():
                errors.append(f"broken local link: {relative(path)} -> {target}")


def main() -> int:
    errors: list[str] = []
    check_required_files(errors)
    check_agents_budget(errors)
    check_current_state(errors)
    check_links(errors)

    if errors:
        print(f"Development documentation check failed with {len(errors)} error(s):")
        for error in errors:
            print(f"- {error}")
        return 1

    print("Development documentation check passed: 0 errors")
    return 0


if __name__ == "__main__":
    sys.exit(main())
