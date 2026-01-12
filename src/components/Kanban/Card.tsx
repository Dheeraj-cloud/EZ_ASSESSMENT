import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import type { Card as CardType } from "../../types/kanban.type";

interface Props {
  card: CardType;
  columnId: string;
  onDelete: () => void;
  onUpdate: (title: string) => void;
}

const Card: React.FC<Props> = ({ card, columnId, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(card.title);

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `${columnId}:${card.id}`,
    disabled: isEditing, // ✅ EXTRA SAFETY
  });

  const style: React.CSSProperties = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  const saveEdit = () => {
    if (!value.trim() || value === card.title) {
      setValue(card.title);
      setIsEditing(false);
      return;
    }
    onUpdate(value.trim());
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        padding: "8px 10px",
        marginBottom: 8,
        background: "#ffffff",
        borderRadius: 6,
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      {/* ✅ DRAG HANDLE */}
      <span
        {...listeners}
        {...attributes}
        style={{
          cursor: "grab",
          color: "#888",
          userSelect: "none",
        }}
        title="Drag"
      >
        ⠿
      </span>

      {/* ✅ CONTENT (EDITABLE) */}
      {!isEditing ? (
        <span onDoubleClick={() => setIsEditing(true)} style={{ flex: 1 }}>
          {card.title}
        </span>
      ) : (
        <input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={(e) => e.key === "Enter" && saveEdit()}
          style={{ flex: 1 }}
        />
      )}

      {/* DELETE */}
      <button
        onClick={onDelete}
        style={{
          background: "transparent",
          border: "none",
          cursor: "pointer",
          color: "red",
        }}
        title="Delete"
      >
        ✕
      </button>
    </div>
  );
};

export default Card;
