function Chart({ history }) {
  const total = history.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="card">
      <h3>Total Transferido</h3>
      <div className="bar-container">
        <div
          className="bar"
          style={{ width: `${Math.min(total / 100, 100)}%` }}
        ></div>
      </div>
      <p>${total}</p>
    </div>
  );
}

export default Chart;