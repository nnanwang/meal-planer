function BudgetSummary({
    budget,
    estimatedCost,
    remainingBudget,
    onEdit,
}) {

    const isWithnBudget = remainingBudget >= 0;

    return (
        <aside>
            <p>Budget</p>
            <h2> Weekly Summary</h2>

            <div>
                <Span>Your Budget</Span>
                <strong>${budget.toFixed(2)}</strong>
            </div>

            <div>
                <Span>Estimated Cost</Span>
                <strong>${estimatedCost.toFixed(2)}</strong>
            </div>

            <div>
                <Span>Remaining Budget</Span>
                <strong>
                    {isWithnBudget ? "" : "-"}${Math.abs(remainingBudget).toFixed(2)}
                </strong>
            </div>

            <div>
                {isWithnBudget
                    ? "You are within budget!"
                    : "You are over budget."}
            </div>

            <button type="button" onClick={onEdit}>
                Edit Preferences
            </button>
        </aside>
    )
}

export default BudgetSummary;

