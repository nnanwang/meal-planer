import { useState } from "react";

// Import the CSS file for styling this page
import "./App.css";

// Main App component
function App() {
  // Create one state object to store all form inputs
  const [formData, setFormData] = useState({

    budget: "",

    people: "",

    dietType: "Balanced",

    restrictions: "",

    cookingLevel: "Easy",
  });

  function handleChange(e) {
    // Get the input name and current value from the event target
    const { name, value } = e.target;

    // Update the matching field inside formData
    setFormData({
      // Keep all existing form values
      ...formData,

      // Update only the field that changed
      [name]: value,
    });
  }

  // This function runs when the form is submitted
  function handleSubmit(e) {
    // Prevent the browser from refreshing the page
    e.preventDefault();

    // Print the current form data in the browser console
    console.log(formData);

    // Show a temporary message for this class
    alert(
      "Great! In the next class we will generate an AI meal plan using this information."
    );
  }

  // Return the website UI
  return (
    // Main page wrapper
    <div className="app">
      <nav className="navbar">
        {/* Website logo */}
        <div className="logo">🍽 MealAI</div>

        {/* Navigation links */}
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/">Planner</a>
          <a href="/">Healthy Eating</a>
        </div>
      </nav>

      {/* Hero section with background image */}
      <section className="hero">
        {/* Text content inside the hero image */}
        <div className="hero-overlay">
          {/* Small label above the main title */}
          <span className="tag">AI Powered Meal Planning</span>

          {/* Main headline */}
          <h1>
            Eat Better.
            <br />
            Spend Smarter.
          </h1>

          {/* Short product description */}
          <p>
            Create personalized meal plans based on your budget, family size,
            and dietary preferences.
          </p>

          {/* Call-to-action button */}
          <button className="hero-button">Start Planning</button>
        </div>
      </section>

      {/* Planner form section */}
      <section className="planner">
        {/* White floating form card */}
        <div className="planner-card">
          {/* Form title area */}
          <div className="planner-header">
            <h2>Plan Your Meals</h2>

            <p>Tell us about your family and preferences.</p>
          </div>

          {/* Form starts here */}
          <form onSubmit={handleSubmit}>
            {/* First row: budget and family size */}
            <div className="row">
              {/* Weekly budget input group */}
              <div className="form-group">
                <label>Weekly Budget</label>

                <input
                  type="number"
                  name="budget"
                  placeholder="$100"
                  value={formData.budget}
                  onChange={handleChange}
                />
              </div>

              {/* Family size input group */}
              <div className="form-group">
                <label>Family Size</label>

                <input
                  type="number"
                  name="people"
                  placeholder="4"
                  value={formData.people}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Second row: diet preference and cooking level */}
            <div className="row">
              {/* Diet preference dropdown */}
              <div className="form-group">
                <label>Diet Preference</label>

                <select
                  name="dietType"
                  value={formData.dietType}
                  onChange={handleChange}
                >
                  <option>Balanced</option>
                  <option>Vegetarian</option>
                  <option>High Protein</option>
                  <option>Weight Loss</option>
                </select>
              </div>

              {/* Cooking level dropdown */}
              <div className="form-group">
                <label>Cooking Level</label>

                <select
                  name="cookingLevel"
                  value={formData.cookingLevel}
                  onChange={handleChange}
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>

            {/* Food restrictions input */}
            <div className="form-group">
              <label>Food Restrictions</label>

              <input
                type="text"
                name="restrictions"
                placeholder="No peanuts, seafood..."
                value={formData.restrictions}
                onChange={handleChange}
              />
            </div>

          
          </form>
        </div>
      </section>
    </div>
  );
}

// Export App so it can be used by main.jsx
export default App;