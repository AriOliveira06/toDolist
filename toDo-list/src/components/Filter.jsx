function Filter({ setFilter }) {
  return (
    <div className="filters">
      <button onClick={() => setFilter("all")}>Todas</button>
      <button onClick={() => setFilter("done")}>Concluídas</button>
      <button onClick={() => setFilter("pending")}>Pendentes</button>
    </div>
  );
}

export default Filter;