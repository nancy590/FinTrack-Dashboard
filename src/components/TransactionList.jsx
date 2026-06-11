function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div className="mt-4">
      <h3>Recent Transactions</h3>

      {transactions.map((t) => (
        <div
          key={t.id}
          className="transaction-card d-flex justify-content-between align-items-center"
        >
          <div>
            <strong>{t.category}</strong>
            <br />
            {t.title}
          </div>

          <div>
            ₹{t.amount}
          </div>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => deleteTransaction(t.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;