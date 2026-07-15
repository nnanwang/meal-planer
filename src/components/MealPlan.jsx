function MealPlan({ days }) {
  return (
    <section className="meal-section">
      <div className="section-heading">
        <p className="results-eyebrow">Sample Menu</p>

        <h2>Three-Day Meal Plan</h2>

        <p>
          We are using mock data now. In Class 5, AI will generate this content.
        </p>
      </div>

      <div className="meal-grid">
        {days.map((meal) => (
          <article className="meal-card" key={meal.day}>
            <h2>{meal.day}</h2>

            <div className="meal-item">
              <span>Breakfast</span>
              <strong>{meal.breakfast}</strong>
            </div>

            <div className="meal-item">
              <span>Lunch</span>
              <strong>{meal.lunch}</strong>
            </div>

            <div className="meal-item">
              <span>Dinner</span>
              <strong>{meal.dinner}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MealPlan;