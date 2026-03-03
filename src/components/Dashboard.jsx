import { useState, useEffect } from "react";
import Balance from "./Balance";
import TransferForm from "./TransferForm";
import History from "./History";
import Chart from "./Chart";

function Dashboard({ user, onLogout }) {
  const [balance, setBalance] = useState(10000);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedBalance = localStorage.getItem("balance");
    const savedHistory = localStorage.getItem("history");

    if (savedBalance) setBalance(Number(savedBalance));
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  useEffect(() => {
    localStorage.setItem("balance", balance);
    localStorage.setItem("history", JSON.stringify(history));
  }, [balance, history]);

  const handleTransfer = (recipient, amount) => {
    if (amount <= 0 || amount > balance) {
      alert("Monto inválido");
      return;
    }

    const newTransfer = {
      id: Date.now(),
      recipient,
      amount,
      date: new Date().toLocaleString(),
    };

    setBalance(balance - amount);
    setHistory([newTransfer, ...history]);
  };

  return (
    <div className="container">
      <h1>Bienvenido {user}</h1>
      <button onClick={onLogout}>Cerrar sesión</button>

      <Balance balance={balance} />
      <TransferForm onTransfer={handleTransfer} />
      <Chart history={history} />
      <History history={history} />
    </div>
  );
}

export default Dashboard;