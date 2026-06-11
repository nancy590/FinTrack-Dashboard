function Dashboard({ income, expense }) {
  return (
    <div className="row">
      <div className="col-md-4 mb-3">
        <div className="card-box income">
          <h5>Total Income</h5>
          <h2>₹{income}</h2>
        </div>
      </div>

      <div className="col-md-4 mb-3">
        <div className="card-box expense">
          <h5>Total Expense</h5>
          <h2>₹{expense}</h2>
        </div>
      </div>

      <div className="col-md-4 mb-3">
        <div className="card-box balance">
          <h5>Balance</h5>
          <h2>₹{income - expense}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;