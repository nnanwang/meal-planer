function MealForm({ formData, onChange, onSubmit }) {
  return (
    <section className="planner" id="planner">
      <div className="planner-card">
        <div className="planner-header">
          <h2>Plan Your Meals</h2>
          <p>Tell us about your family and preferences.</p>
        </div>

        <form onSubmit={onSubmit}>
          <div className="row">
            <div className="form-group">
              <label htmlFor="budget">Weekly Budget</label>

              <input
                id="budget"
                type="number"
                name="budget"
                placeholder="$100"
                value={formData.budget}
                onChange={onChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="people">Family Size</label>

              <input
                id="people"
                type="number"
                name="people"
                placeholder="4"
                value={formData.people}
                onChange={onChange}
              />
            </div>
          </div>

          <div className="row">
            <div className="form-group">
              <label htmlFor="dietType">Diet Preference</label>

              <select
                id="dietType"
                name="dietType"
                value={formData.dietType}
                onChange={onChange}
              >
                <option value="Balanced">Balanced</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="High Protein">High Protein</option>
                <option value="Weight Loss">Weight Loss</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="cookingLevel">Cooking Level</label>

              <select
                id="cookingLevel"
                name="cookingLevel"
                value={formData.cookingLevel}
                onChange={onChange}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="restrictions">Food Restrictions</label>

            <input
              id="restrictions"
              type="text"
              name="restrictions"
              placeholder="No peanuts, seafood..."
              value={formData.restrictions}
              onChange={onChange}
            />
          </div>

          <button className="submit-btn" type="submit">
            Generate Meal Plan
          </button>
        </form>
      </div>
    </section>
  );
}

export default MealForm;