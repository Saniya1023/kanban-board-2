function Board({ columns, deleteColumn }) {
  return (
    <div className="board">
      {columns.map((column, index) => (
        <div key={index} className="column">

          <div className="column-header">
            <h2>{column}</h2>
            <button
              className="delete-btn"
              onClick={() => deleteColumn(index)}
            >
              🗑
            </button>
          </div>

        </div>
      ))}
    </div>
  );
}

export default Board;