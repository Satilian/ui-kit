import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  type RefObject,
} from 'react';
export const OverlayScope = createContext<{ id: string; depth: number } | null>(
  null,
);
type LayerOptions = {
  open: boolean;
  refs: RefObject<HTMLElement | null>[];
  modal?: boolean;
  onDismiss: (reason: 'escape' | 'outside') => void;
};
type Layer = { id: string; parentId?: string; options: () => LayerOptions };
const registry = new WeakMap<Document, Layer[]>();
const handled = new WeakSet<Event>();
function descendant(layer: Layer, ancestor: string, layers: Layer[]): boolean {
  let parent = layer.parentId;
  while (parent) {
    if (parent === ancestor) return true;
    parent = layers.find((item) => item.id === parent)?.parentId;
  }
  return false;
}
function top(layers: Layer[]): Layer | undefined {
  return layers
    .filter(
      (item) => !layers.some((child) => descendant(child, item.id, layers)),
    )
    .at(-1);
}
export function useOverlayLayer(options: LayerOptions) {
  const id = useId();
  const parent = useContext(OverlayScope);
  const parentId = parent?.id;
  const depth = (parent?.depth ?? -1) + 1;
  const latest = useRef(options);
  useEffect(() => {
    latest.current = options;
  }, [options]);
  useEffect(() => {
    if (!options.open) return;
    const doc = document;
    const layers = registry.get(doc) ?? [];
    registry.set(doc, layers);
    const layer: Layer = { id, parentId, options: () => latest.current };
    layers.push(layer);
    const contains = (target: Node) =>
      latest.current.refs.some((ref) => ref.current?.contains(target));
    const keydown = (event: KeyboardEvent) => {
      if (
        event.key !== 'Escape' ||
        event.defaultPrevented ||
        handled.has(event) ||
        top(layers)?.id !== id
      )
        return;
      handled.add(event);
      event.preventDefault();
      event.stopPropagation();
      latest.current.onDismiss('escape');
    };
    const pointerdown = (event: PointerEvent) => {
      if (
        event.defaultPrevented ||
        handled.has(event) ||
        top(layers)?.id !== id ||
        !(event.target instanceof Node) ||
        contains(event.target)
      )
        return;
      handled.add(event);
      latest.current.onDismiss('outside');
    };
    const focusin = (event: FocusEvent) => {
      let active = top(layers);
      while (active && !active.options().modal)
        active = layers.find((item) => item.id === active?.parentId);
      if (active?.id !== id || !(event.target instanceof Node)) return;
      const target = event.target;
      const allowed = layers.filter(
        (item) => item.id === id || descendant(item, id, layers),
      );
      if (
        allowed.some((item) =>
          item.options().refs.some((ref) => ref.current?.contains(target)),
        )
      )
        return;
      const element = latest.current.refs[0]?.current;
      if (element?.isConnected) element.focus();
    };
    doc.addEventListener('keydown', keydown);
    doc.addEventListener('pointerdown', pointerdown);
    doc.addEventListener('focusin', focusin);
    return () => {
      const index = layers.indexOf(layer);
      if (index >= 0) layers.splice(index, 1);
      doc.removeEventListener('keydown', keydown);
      doc.removeEventListener('pointerdown', pointerdown);
      doc.removeEventListener('focusin', focusin);
    };
  }, [options.open, id, parentId]);
  return { id, depth, zIndex: 10000 + depth * 10 };
}
