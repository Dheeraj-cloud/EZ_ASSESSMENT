import { useState } from "react";
import type { Column } from "../types/kanban.type";

export const useKanban = (initialData: Column[]) => {
  const [columns, setColumns] = useState<Column[]>(initialData);

  /* -------- Add Card -------- */
  const addCard = (columnId: string, title: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: [...col.cards, { id: crypto.randomUUID(), title }],
            }
          : col
      )
    );
  };

  /* -------- Delete Card -------- */
  const deleteCard = (columnId: string, cardId: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.filter((card) => card.id !== cardId),
            }
          : col
      )
    );
  };

  /* -------- Update Card -------- */
  const updateCard = (columnId: string, cardId: string, title: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.map((card) =>
                card.id === cardId ? { ...card, title } : card
              ),
            }
          : col
      )
    );
  };

  /* -------- Move Card (DnD) -------- */
  const moveCard = (
    fromColumnId: string,
    toColumnId: string,
    cardId: string
  ) => {
    if (fromColumnId === toColumnId) return;

    setColumns((prev) => {
      let movedCard: any = null;

      const withoutCard = prev.map((col) => {
        if (col.id === fromColumnId) {
          const remaining = col.cards.filter((card) => {
            if (card.id === cardId) {
              movedCard = card;
              return false;
            }
            return true;
          });
          return { ...col, cards: remaining };
        }
        return col;
      });

      if (!movedCard) return prev;

      return withoutCard.map((col) =>
        col.id === toColumnId
          ? { ...col, cards: [...col.cards, movedCard] }
          : col
      );
    });
  };

  return {
    columns,
    addCard,
    deleteCard,
    updateCard,
    moveCard,
  };
};
