import { useState } from "react";
import {
  Wallet as WalletIcon,
  PlusCircle,
  ArrowDownLeft,
  ArrowUpRight,
  History,
  IndianRupee,
} from "lucide-react";
import "./Wallet.css";

function Wallet() {
  const [balance, setBalance] = useState(850);
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: "Wallet Recharge",
      date: "Dec 06, 2026",
      amount: 500,
      type: "credit",
    },
    {
      id: 2,
      title: "Milk Delivery",
      date: "Dec 06, 2026",
      amount: 120,
      type: "debit",
    },
    {
      id: 3,
      title: "Milk Delivery",
      date: "Dec 05, 2026",
      amount: 120,
      type: "debit",
    },
    {
      id: 4,
      title: "Wallet Recharge",
      date: "Dec 04, 2026",
      amount: 500,
      type: "credit",
    },
  ]);

  const handleRecharge = () => {
    const rechargeAmount = Number(amount);

    if (!rechargeAmount || rechargeAmount < 100) {
      setMessage("Please enter at least ₹100.");
      return;
    }

    setBalance((previous) => previous + rechargeAmount);

    const newTransaction = {
      id: Date.now(),
      title: "Wallet Recharge",
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      amount: rechargeAmount,
      type: "credit",
    };

    setTransactions((previous) => [newTransaction, ...previous]);
    setAmount("");
    setMessage("Demo recharge successful!");
  };

  return (
    <div className="wallet-page">
      <header className="wallet-header">
        <div>
          <h1>My Wallet</h1>
          <p>Manage your dairy payments</p>
        </div>

        <div className="wallet-header-icon">
          <WalletIcon size={25} />
        </div>
      </header>

      <section className="wallet-balance-card">
        <div className="balance-label">
          <WalletIcon size={19} />
          <span>Available Balance</span>
        </div>

        <h2>
          <IndianRupee size={27} />
          {balance.toLocaleString("en-IN")}
        </h2>

        <p>Worli Dairy Wallet</p>

        <div className="balance-footer">
          <span>Customer Account</span>
          <span>•••• 2026</span>
        </div>
      </section>

      <section className="recharge-card">
        <h2>Add Money</h2>
        <p>Recharge your wallet for uninterrupted deliveries.</p>

        <label htmlFor="recharge-amount">Enter amount (₹)</label>

        <input
          id="recharge-amount"
          type="number"
          min="100"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="quick-amounts">
          {[100, 200, 500, 1000].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setAmount(String(value))}
            >
              ₹{value}
            </button>
          ))}
        </div>

        <button
          className="recharge-button"
          onClick={handleRecharge}
        >
          <PlusCircle size={19} />
          Add Money
        </button>

        {message && (
          <p className="wallet-message" role="status">
            {message}
          </p>
        )}
      </section>

      <section className="transaction-section">
        <div className="transaction-heading">
          <div>
            <h2>Recent Transactions</h2>
            <p>Your wallet activity</p>
          </div>
          <History size={22} />
        </div>

        <div className="transaction-list">
          {transactions.map((transaction) => (
            <div className="transaction-item" key={transaction.id}>
              <div
                className={`transaction-icon ${transaction.type}`}
              >
                {transaction.type === "credit" ? (
                  <ArrowDownLeft size={21} />
                ) : (
                  <ArrowUpRight size={21} />
                )}
              </div>

              <div className="transaction-details">
                <h3>{transaction.title}</h3>
                <p>{transaction.date}</p>
              </div>

              <div className={`transaction-amount ${transaction.type}`}>
                {transaction.type === "credit" ? "+" : "-"}₹
                {transaction.amount}
              </div>
            </div>
          ))}
        </div>
      </section>

      {balance < 200 && (
        <div className="low-balance-warning">
          <WalletIcon size={20} />
          <p>Your wallet balance is low. Please recharge to continue deliveries.</p>
        </div>
      )}
    </div>
  );
}

export default Wallet;