function Navbar({ addColumn }) {
  return (
    <div className="navbar">
      <h1>📋 My Kanban</h1>
      <button className="navbar-button" onClick={addColumn}>
        + Add column
      </button>
    </div>
  );
}

export default Navbar;