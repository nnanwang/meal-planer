function MealPlan({ days }) {
    return (
        <section>
            <div>
                <p>Sample Menu</p>
                <h2>Three-Day Meal Plan</h2>
                <p>We are using mock data now.</p>
            </div>

            <div>
                {days.map((meal) => (
                    <article key={meal.day}>
                        <h3>{meal.day}</h3>
                        <div>
                            <span>Breakfast</span>
                            <strong>{meal.breakfast}</strong>
                        </div>

                        <div>
                            <span>Lunch</span>
                            <strong>{meal.lunch}</strong>
                        </div>

                        <div>
                            <span>Dinner</span>
                            <strong>{meal.dinner}</strong>
                        </div>
                    </article>
                ))}

            </div>
        </section>
    )
    
}

export default MealPlan;