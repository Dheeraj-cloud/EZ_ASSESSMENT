import { DndContext } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import Column from "./Column";
import { useKanban } from "../../hooks/useKanban";
import { initialKanbanData } from "../../mock/kanbanData";

const KanbanBoard = () => {
  const { columns, addCard, deleteCard, updateCard, moveCard } =
    useKanban(initialKanbanData);

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const [fromColumnId, cardId] = activeId.split(":");
    const toColumnId = overId;

    moveCard(fromColumnId, toColumnId, cardId);
  };

  return (
    <DndContext onDragEnd={onDragEnd}>
      <div className="kanban-board">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            onAddCard={addCard}
            onDeleteCard={deleteCard}
            onUpdateCard={updateCard}
          />
        ))}
      </div>
    </DndContext>
  );
};

export default KanbanBoard;
