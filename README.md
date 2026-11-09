# @satilian/ui-kit

React 19+ UI components extracted from roofing. The package requires a bundler that handles CSS imports.

```tsx
import '@satilian/ui-kit/styles.css';
import { Button, Input, Checkbox, Modal, Table } from '@satilian/ui-kit';

<Button type="submit">Save</Button>;
```

Component styles are imported automatically; import the theme once. Override CSS custom properties such as `--color-orange-600`, `--color-gray-900` and `--border-radius` on your root or a container.

Components: Accordion, Alert, Badge, Box/Div/Flex/Grid, Breadcrumb, Button, Card, Checkbox, FormField, Icon, ImageWithFallback, ImageUpload, Input, Menu, Modal, Popover, Portal, Select, Switch, Table, Tabs, Textarea, TreeSelect and Wysiwyg.

Icon accepts an explicit `spriteUrl` and a symbol `name`; it does not read application globals. ImageUpload returns files and URLs through `onValueChange`; uploading belongs to the application. Wysiwyg mounts after hydration because its HTML parser requires the DOM. It serializes supported formatting, escapes text and attributes, and restricts link/image URL protocols; arbitrary HTML should still be sanitized by the application at trust boundaries.

`pnpm run storybook` opens component examples. `pnpm run typecheck`, `pnpm run lint`, `pnpm run test`, `pnpm run build` and `pnpm run build:storybook` run the available checks.
