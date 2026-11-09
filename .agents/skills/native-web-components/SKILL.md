---
name: native-web-components
description: Implement or review native custom elements, Shadow DOM, declarative SSR and React adapters in this UI kit.
---

# Native Web Components

Inspect the element, shared template, React adapter, package exports and stories before editing. Follow architecture rules in AGENTS.md.

- Define typed attributes, properties, methods and events. Primitive values may use attributes; objects use properties. Boolean attributes depend on presence.
- Recover properties assigned before upgrade. Avoid reflection loops between setters and attribute callbacks.
- Keep constructors minimal. Support repeated connection and disconnection without duplicate handlers; release listeners, observers and timers.
- Reuse existing shadowRoot. Never replace server-rendered nodes merely to attach behavior. Server markup must reflect initial state, including disabled.
- Share initial markup/styles between server and client. Declarative templates must be direct host children. Verify React client rendering as well as SSR.
- Keep external values out of raw HTML interpolation. Escape serialized values and use slots for consumer content.
- React owns host props and light-DOM children; the element owns shadow DOM and behavior. Do not duplicate state in adapters.
- Preserve native semantics, accessible names and keyboard interaction. Check disabled fieldsets and form behavior. ElementInternals does not automatically reproduce native submit-button behavior.
- Prefer native click for activation; define typed CustomEvent details only for distinct domain events. Choose bubbling, composition and cancellation deliberately.
- Registration is explicit and repeatable. Server imports must not evaluate browser globals; React remains optional for non-React consumers.
- Verify declarations and package entry points after building. Use the browser-check skill for runtime evidence. Do not add tests unless requested.

References: https://developer.mozilla.org/en-US/docs/Web/API/Web_components and https://react.dev/reference/react-dom/components#custom-html-elements. Use official docs or Context7 when behavior is uncertain.
