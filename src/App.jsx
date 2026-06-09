import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Board from "./components/Board";
import "./App.css";

function App() {
  const [columns, setColumn] = useState(() => {
    const savedColumns = localStorage.getItem("kanban-columns");
    return savedColumns ? JSON.parse(savedColumns) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "kanban-columns",
      JSON.stringify(columns)
    );
  }, [columns]);

  function addColumn() {
    const columnName = prompt("Enter name of column");

    if (columnName === null || columnName.trim() === "") {
      return;
    }

    setColumn([...columns, columnName.trim()]);
  }

  //  DELETE column
  function deleteColumn(indexToDelete) {
    const updatedColumns = columns.filter(
      (_, index) => index !== indexToDelete
    );

    setColumn(updatedColumns);
  }

  return (
    <>
      <Navbar addColumn={addColumn} />
      <Board columns={columns} deleteColumn={deleteColumn} />
    </>
  );
}

export default App;