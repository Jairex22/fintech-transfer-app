import { useState } from "react";

function TransferForm({ onTransfer }) {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!recipient || !amount) {
      alert("Completa todos los campos");
      return;
    }

    onTransfer(recipient, Number(amount));
    setRecipient("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Realizar Transferencia</h2>
      <input
        type="text"
        placeholder="Destinatario"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
      />
      <input
        type="number"
        placeholder="Monto"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button type="submit">Transferir</button>
    </form>
  );
}

export default TransferForm;