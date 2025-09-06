import { createRoot } from "react-dom/client";
import TodoList from "./TodoList";
const root = createRoot(document.getElementById("root"));

root.render(
  <>
    <TodoList />
  </>
);
