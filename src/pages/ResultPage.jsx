import PreferenceSummary from "../components/PreferenceSummary";
import MealPlan from "../components/MealPlan";
import ShoppingList from "../components/ShoppingList";
import BudgetSummary from "../components/BudgetSummary";

function ResultPage({ formData, mealPlan, onEdit }) {
    const estimatedCost = mealPlan.ShoppingList.reduce(
        (total, item) => total + item.price,
        0
    );
    const remainingBudget = formData.budget - estimatedCost;

    return (
        <main>
            <section>
                <p>Your Weekly Plan</p>

                <h1>Meal Recommendations made for you</h1>

                <p>This sample plan uses your budget, family size, and dietary preferences.</p>
            </section>

            <PreferenceSummary formData={formData} onEdit={onEdit} />
            
            <MealPlan days={mealPlan.days} />

            <section>
                <ShoppingList items={mealPlan.ShoppingList} />

                <BudgetSummary
                    budget={Number(formData.budget)}
                    estimatedCost={estimatedCost}
                    remainingBudget={remainingBudget}
                    onEdit={onEdit}
                />
            </section>
        </main>
    )
    
}

export default ResultPage;