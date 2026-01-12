import { useState } from "react";
import TreeView from "./components/TreeView/TreeView";
import KanbanBoard from "./components/Kanban/KanbanBoard";

function App() {
  const [activeView, setActiveView] = useState<"tree" | "kanban">("tree");

  const toggleView = () => {
    setActiveView((prev) => (prev === "tree" ? "kanban" : "tree"));
  };

  return (
    <div className="app-wrapper">
      {/* NAV BUTTON */}
      <div className="nav-bar">
        <button className="nav-toggle-btn" onClick={toggleView}>
          {activeView === "tree"
            ? "Go to Question 2 → Kanban Board"
            : "← Back to Question 1 (Tree View)"}
        </button>
      </div>

      {/* CONTENT */}
      {activeView === "tree" ? (
        <TreeView />
      ) : (
        <div style={{ padding: 20 }}>
          <KanbanBoard />
        </div>
      )}
    </div>
  );
}

export default App;
