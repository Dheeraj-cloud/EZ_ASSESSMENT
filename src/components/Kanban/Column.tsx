import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import type { Column as ColumnType } from "../../types/kanban.type";
import Card from "./Card";

interface Props {
  column: ColumnType;
  onAddCard: (columnId: string, title: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onUpdateCard: (columnId: string, cardId: string, title: string) => void;
}

const Column: React.FC<Props> = ({
  column,
  onAddCard,
  onDeleteCard,
  onUpdateCard,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [value, setValue] = useState("");

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const handleAdd = () => {
    if (!value.trim()) return;
    onAddCard(column.id, value.trim());
    setValue("");
    setIsAdding(false);
  };

  return (
    <div
      ref={setNodeRef}
      className="kanban-column"
      style={{
        minWidth: 260,
        padding: 12,
        background: isOver ? "#e9f2ff" : "#f4f6f8",
        borderRadius: 8,
      }}
    >
      <h3>{column.title}</h3>

      {column.cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          columnId={column.id}
          onDelete={() => onDeleteCard(column.id, card.id)}
          onUpdate={(title) => onUpdateCard(column.id, card.id, title)}
        />
      ))}

      {isAdding ? (
        <input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => setIsAdding(false)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="New card title"
          style={{ width: "100%", marginTop: 8 }}
        />
      ) : (
        <button onClick={() => setIsAdding(true)} style={{ marginTop: 8 }}>
          + Add Card
        </button>
      )}
    </div>
  );
};

export default Column;
