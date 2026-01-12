import React, { useState } from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import type { TreeNode as TreeNodeType } from "../../types/tree.type";

interface Props {
  node: TreeNodeType;
  onToggle: (id: string) => void;
  onAddNode: (parentId: string, name: string) => void;
  onRenameNode: (id: string, name: string) => void;
  onDeleteNode: (id: string) => void;
}

const TreeNode: React.FC<Props> = ({
  node,
  onToggle,
  onAddNode,
  onRenameNode,
  onDeleteNode,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState("");

  /* -------------------- DND -------------------- */

  const {
    attributes,
    listeners,
    setNodeRef: dragRef,
    transform,
  } = useDraggable({
    id: String(node.id),
  });

  const { setNodeRef: dropRef, isOver } = useDroppable({
    id: String(node.id),
  });

  const dragStyle: React.CSSProperties = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
    cursor: "grab",
    userSelect: "none",
  };

  /* -------------------- HANDLERS -------------------- */

  const startEdit = () => {
    setIsEditing(true);
    setValue(node.name);
  };

  const saveEdit = () => {
    if (!value.trim() || value === node.name) {
      setIsEditing(false);
      return;
    }
    onRenameNode(node.id, value.trim());
    setIsEditing(false);
  };

  const handleAdd = () => {
    if (!value.trim()) return;
    onAddNode(node.id, value.trim());
    setValue("");
    setIsAdding(false);
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Delete "${node.name}" and all its children?`
    );
    if (confirmed) {
      onDeleteNode(node.id);
    }
  };

  /* -------------------- RENDER -------------------- */

  return (
    /* DROP TARGET */
    <div
      ref={dropRef}
      style={{
        marginLeft: 16,
        padding: 4,
        border: isOver ? "2px dashed #4a90e2" : "none",
      }}
    >
      {/* ROW */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {/* DRAG HANDLE */}
        <span
          ref={dragRef}
          {...listeners}
          {...attributes}
          style={dragStyle}
          title="Drag"
        >
          ⠿
        </span>

        {/* NODE LABEL / EDIT */}
        {!isEditing ? (
          <span
            onClick={() => node.hasChildren && onToggle(node.id)}
            onDoubleClick={startEdit}
            style={{
              cursor: node.hasChildren ? "pointer" : "default",
              fontWeight: 500,
            }}
          >
            {node.hasChildren && <span>{node.isExpanded ? "▼ " : "▶ "}</span>}
            {node.name}
          </span>
        ) : (
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => e.key === "Enter" && saveEdit()}
          />
        )}

        {/* ACTIONS */}
        <button onClick={() => setIsAdding(true)}>＋</button>
        <button onClick={startEdit}>✎</button>
        <button onClick={handleDelete} style={{ color: "red" }}>
          🗑
        </button>

        {node.isLoading && <span> ⏳</span>}
      </div>

      {/* ADD CHILD */}
      {isAdding && (
        <div style={{ marginLeft: 24 }}>
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => setIsAdding(false)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="New node name"
          />
        </div>
      )}

      {/* CHILDREN */}
      {node.isExpanded &&
        node.children?.map((child) => (
          <TreeNode
            key={child.id}
            node={child}
            onToggle={onToggle}
            onAddNode={onAddNode}
            onRenameNode={onRenameNode}
            onDeleteNode={onDeleteNode}
          />
        ))}
    </div>
  );
};

export default TreeNode;
