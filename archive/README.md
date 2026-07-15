# Archive

This directory preserves historical evidence that is not part of the active source of truth.

## Contents

- `prototypes/`: disposable experiments used to test interaction and runtime ideas. They may contain useful evidence, but future runtime work must follow current contracts and ADRs rather than copying prototype architecture blindly.
- `static-site-history/`: superseded deployment, marketing, integration, report, and one-off tool artifacts from the earlier static-site phase. Retained locally and ignored by the public repository.
- `raw-input/`: original unstructured business and feedback inputs retained locally for provenance and ignored by the public repository.

## Rules

- Do not use archived files as current requirements without confirming them against `development-docs/`, `agentic-appliance/`, current code, and tests.
- Do not edit archived material merely to make it look current. Add a dated annotation or promote a still-valid decision into canonical documentation.
- Never store secrets, private customer records, credentials, or unredacted diagnostic bundles here.
- Archive paths may be excluded from normal agent context and search unless historical evidence is explicitly required.
