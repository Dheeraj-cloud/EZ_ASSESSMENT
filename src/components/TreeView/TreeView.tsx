import React from "react";
import TreeNode from "./TreeNode";
import { initialTreeData } from "../../mock/treeData";
import { useTree } from "../../hooks/useTree";
import { DndContext } from "@dnd-kit/core";
const TreeView: React.FC = () => {
  const { treeData, toggleNode, addNode, renameNode, deleteNode, moveNode } =
    useTree(initialTreeData);

  return (
    <>
      <DndContext
        onDragEnd={(event) => {
          const { active, over } = event;

          // Case 1: dropped on itself → ignore
          if (over && active.id === over.id) return;

          // Case 2: dropped OUTSIDE → make root
          if (!over) {
            moveNode(String(active.id), null);
            return;
          }

          // Case 3: dropped on another node
          moveNode(String(active.id), String(over.id));
        }}
      >
        {treeData.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            onToggle={toggleNode}
            onAddNode={addNode}
            onRenameNode={renameNode}
            onDeleteNode={deleteNode}
          />
        ))}
      </DndContext>
    </>
  );
};

export default TreeView;
