function BudgetSummary({
  budget,
  estimatedCost,
  remainingBudget,
  onEdit,
}) {
  const isWithinBudget = remainingBudget >= 0;

  return (
    <aside className="budget-card">
      <p className="results-eyebrow">Budget</p>
      <h2>Weekly Summary</h2>

      <div className="budget-row">
        <span>Your Budget</span>
        <strong>${budget}</strong>
      </div>

      <div className="budget-row">
        <span>Estimated Cost</span>
        <strong>${estimatedCost}</strong>
      </div>

      <div className="budget-row budget-total">
        <span>Remaining</span>

        <strong
          className={isWithinBudget ? "budget-positive" : "budget-negative"}
        >
          {isWithinBudget ? "" : "-"}${Math.abs(remainingBudget)}
        </strong>
      </div>

      <div
        className={
          isWithinBudget
            ? "budget-status"
            : "budget-status budget-status-warning"
        }
      >
        {isWithinBudget
          ? "You are within budget."
          : "This plan is over budget."}
      </div>

      <button type="button" className="edit-btn" onClick={onEdit}>
        Edit Preferences
      </button>
    </aside>
  );
}

export default BudgetSummary;

