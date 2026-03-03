function History({ history }) {
  return (
    <div>
      <h2>Historial</h2>
      {history.length === 0 ? (
        <p>No hay transferencias</p>
      ) : (
        <ul>
          {history.map((item) => (
            <li key={item.id}>
              ${item.amount} → {item.recipient} ({item.date})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default History;