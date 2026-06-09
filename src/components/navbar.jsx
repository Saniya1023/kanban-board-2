function Navbar({addColumn}){ /* prop received */
  return(
    <>
    <div className="navbar">
    <h1>📋 Kanban board</h1>

  <button className="navbar-button" onClick={addColumn}>Add column</button>
    </div>

    </>
  )

}

export default Navbar;
