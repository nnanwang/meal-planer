function PreferenceSummary({ formData, onEdit }) {
  return (
    <section className="summary-section">
      <div className="result-title-row">
        <div>
          <p className="results-eyebrow">Your Preferences</p>
          <h2>Plan Summary</h2>
        </div>

        <button type="button" className="edit-btn-top" onClick={onEdit}>
          Edit Preferences
        </button>
      </div>

      <div className="summary-grid">
        <article className="summary-card">
          <h3>Weekly Budget</h3>
          <p>${formData.budget}</p>
        </article>

        <article className="summary-card">
          <h3>Family Size</h3>
          <p>{formData.people} people</p>
        </article>

        <article className="summary-card">
          <h3>Diet Preference</h3>
          <p>{formData.dietType}</p>
        </article>

        <article className="summary-card">
          <h3>Cooking Level</h3>
          <p>{formData.cookingLevel}</p>
        </article>
      </div>

      <article className="restriction-card">
        <h3>Food Restrictions</h3>
        <p>{formData.restrictions || "None provided"}</p>
      </article>
    </section>
  );
}

export default PreferenceSummary;