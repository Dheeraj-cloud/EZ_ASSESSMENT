import { useState } from "react";
import type { TreeNode } from "../types/tree.type";
import { fetchChildNodes } from "../utils/treeApi";

const updateNodeById = (
  nodes: TreeNode[],
  nodeId: string,
  updater: (node: TreeNode) => TreeNode
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return updater(node);
    }

    if (node.children) {
      return {
        ...node,
        children: updateNodeById(node.children, nodeId, updater),
      };
    }

    return node;
  });
};

export const useTree = (initialData: TreeNode[]) => {
  const [treeData, setTreeData] = useState<TreeNode[]>(initialData);

  const toggleNode = async (nodeId: string) => {
    let shouldLoad = false;

    setTreeData((prev) =>
      updateNodeById(prev, nodeId, (node) => {
        if (node.isExpanded) {
          return { ...node, isExpanded: false };
        }

        if (node.hasChildren && !node.children) {
          shouldLoad = true;
          return { ...node, isLoading: true, isExpanded: true };
        }

        return { ...node, isExpanded: true };
      })
    );

    if (!shouldLoad) return;

    const children = await fetchChildNodes(nodeId);

    setTreeData((prev) =>
      updateNodeById(prev, nodeId, (node) => ({
        ...node,
        children,
        isLoading: false,
      }))
    );
  };

  const addNode = (parentId: string, name: string) => {
    const newNode: TreeNode = {
      id: crypto.randomUUID(),
      name,
      parentId,
      hasChildren: false,
    };

    setTreeData((prev) =>
      updateNodeById(prev, parentId, (node) => ({
        ...node,
        hasChildren: true,
        isExpanded: true,
        children: node.children ? [...node.children, newNode] : [newNode],
      }))
    );
  };
  const renameNode = (nodeId: string, name: string) => {
    setTreeData((prev) =>
      updateNodeById(prev, nodeId, (node) => ({
        ...node,
        name,
      }))
    );
  };
  const removeNodeById = (nodes: TreeNode[], nodeId: string): TreeNode[] => {
    return nodes
      .filter((node) => node.id !== nodeId)
      .map((node) => {
        if (!node.children) return node;

        const updatedChildren = removeNodeById(node.children, nodeId);

        return {
          ...node,
          children: updatedChildren.length ? updatedChildren : undefined,
          hasChildren: updatedChildren.length > 0, // ✅ FIX
          isExpanded: updatedChildren.length > 0 ? node.isExpanded : false, // optional safety
        };
      });
  };

  const deleteNode = (nodeId: string) => {
    setTreeData((prev) => removeNodeById(prev, nodeId));
  };

  const extractNodeById = (
    nodes: TreeNode[],
    nodeId: string
  ): { node: TreeNode | null; tree: TreeNode[] } => {
    let extracted: TreeNode | null = null;

    const filtered = nodes
      .filter((n) => {
        if (n.id === nodeId) {
          extracted = n;
          return false;
        }
        return true;
      })
      .map((n) => {
        if (!n.children) return n;

        const result = extractNodeById(n.children, nodeId);
        if (result.node) extracted = result.node;

        return {
          ...n,
          children: result.tree,
        };
      });

    return { node: extracted, tree: filtered };
  };

  const insertNode = (
    nodes: TreeNode[],
    parentId: string | null,
    node: TreeNode
  ): TreeNode[] => {
    if (parentId === null) {
      return [...nodes, { ...node, parentId: null }];
    }

    return nodes.map((n) => {
      if (n.id === parentId) {
        return {
          ...n,
          hasChildren: true,
          isExpanded: true,
          children: n.children ? [...n.children, node] : [node],
        };
      }

      if (n.children) {
        return {
          ...n,
          children: insertNode(n.children, parentId, node),
        };
      }

      return n;
    });
  };

  const moveNode = (nodeId: string, newParentId: string | null) => {
    setTreeData((prev) => {
      // 1️⃣ Extract node
      const { node, tree } = extractNodeById(prev, nodeId);
      if (!node) return prev;

      // 2️⃣ Prevent dropping into own subtree
      if (newParentId && isDescendant(node, newParentId)) {
        console.warn("Cannot move a node into its own descendant");
        return prev; // ⛔ abort safely
      }

      // 3️⃣ Insert at new location
      return insertNode(tree, newParentId, {
        ...node,
        parentId: newParentId,
      });
    });
  };

  const isDescendant = (node: TreeNode, targetId: string): boolean => {
    if (!node.children) return false;

    for (const child of node.children) {
      if (child.id === targetId) return true;
      if (isDescendant(child, targetId)) return true;
    }

    return false;
  };

  return {
    treeData,
    toggleNode,
    addNode,
    renameNode,
    removeNodeById,
    deleteNode,
    extractNodeById,
    insertNode,
    moveNode,
    isDescendant,
  };
};
