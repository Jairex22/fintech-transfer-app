function Balance({ balance }) {
  return (
    <div className="card">
      <h2>Saldo Disponible</h2>
      <h1>${balance.toLocaleString()}</h1>
    </div>
  );
}

export default Balance;