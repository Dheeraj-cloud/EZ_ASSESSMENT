import type { TreeNode } from "../types/tree.type";

export const fetchChildNodes = (parentId: string): Promise<TreeNode[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: crypto.randomUUID(),
          name: "Child 1",
          parentId,
          hasChildren: Math.random() > 0.5,
        },
        {
          id: crypto.randomUUID(),
          name: "Child 2",
          parentId,
          hasChildren: false,
        },
      ]);
    }, 800);
  });
};
