function preferenceSummary({ formData, onEdit }) {
  return (
      <section>
          <div>
          <div>
              <p>Your Preferences</p>
              <h2>Plan Summary</h2>

          </div>

          <button type="button" className="edit-btn-top" onClick={onEdit}>
            Edit Preferences
              </button>
        </div>
          
          <div>
              <article>
                  <h3>Weekly Budget</h3>
                  <p>${formData.budget}</p>
              </article>

                <article>
                  <h3>Family Size</h3>
                  <p>{formData.people}</p>
              </article>

            <article>
                  <h3>Cooking Level</h3>
                  <p>{formData.cookingLevel}</p>
              </article>

              <article>
                    <h3>Food Restrictions</h3>
                    <p>{formData.restrictions}</p>
              </article>

          </div>
    </section>
  );
}

export default PreferenceSummary;