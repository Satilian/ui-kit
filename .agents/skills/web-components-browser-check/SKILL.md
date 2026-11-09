---
name: web-components-browser-check
description: Verify custom elements and React adapters in a real browser, including Shadow DOM, forms, focus and declarative SSR upgrade.
---

# Browser verification

Use Playwright MCP when available, with an isolated context. Use existing Storybook for interactive checks; discover the URL from server output. Do not assume a port or terminate unrelated processes.

Select scenarios affected by the change:
- Element and React adapter: first render, prop updates, slots, refs and single event delivery.
- Accessibility: accessible name, Tab, Enter/Space, focus(), disabled and disabled fieldset.
- Forms: default button behavior, submit/reset, submitted name/value, validation and preventDefault.
- Lifecycle: late registration, pre-upgrade properties, remove/reinsert and repeat registration.
- Styles: tokens, parts, focus ring and CSS isolation.

For SSR use an actual server-rendered HTML response, not innerHTML injection or Storybook alone:
1. Load without JavaScript; verify styled visible content and initial attributes.
2. Enable JavaScript; inspect console and hydration warnings.
3. Compare shadow control identity before/after registration. Verify focus preservation and single event delivery.
4. Check client-only React rendering separately and rerender without duplicated templates.

Manual verification does not authorize adding tests. Keep temporary harnesses outside tracked source; avoid permanent dependencies for verification alone.

Report browser/version, scenarios, results and missing coverage. If MCP or the browser cannot start, report the limitation explicitly. Compilation and happy-dom do not prove browser SSR correctness.
