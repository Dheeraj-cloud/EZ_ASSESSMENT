import type { TreeNode } from "../types/tree.type";

export const initialTreeData: TreeNode[] = [
  {
    id: "1",
    name: "Root A",
    parentId: null,
    hasChildren: true,
    isExpanded: false,
  },
  {
    id: "2",
    name: "Root B",
    parentId: null,
    hasChildren: false,
  },
];
