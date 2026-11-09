export interface TreeNode {
  key: string;
  label: string;
  disabled?: boolean;
  hasChildren?: boolean;
  children?: TreeNode[];
}
export interface VisibleTreeNode {
  node: TreeNode;
  parentKey?: string;
  level: number;
  position: number;
  setSize: number;
  disabled: boolean;
}
export function visibleTree(
  nodes: TreeNode[],
  expanded: Set<string>,
  parentKey?: string,
  level = 1,
  parentDisabled = false,
): VisibleTreeNode[] {
  return nodes.flatMap((node, index) => {
    const disabled = parentDisabled || Boolean(node.disabled);
    const entry = {
      node,
      parentKey,
      level,
      position: index + 1,
      setSize: nodes.length,
      disabled,
    };
    return [
      entry,
      ...(expanded.has(node.key) && node.children
        ? visibleTree(node.children, expanded, node.key, level + 1, disabled)
        : []),
    ];
  });
}
