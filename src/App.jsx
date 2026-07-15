import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ResultPage from "./pages/ResultPage";
import mockMealPlan from "./data/mockMealPlan";

function App() {
  const [formData, setFormData] = useState({
    budget: "",
    people: "",
    dietType: "Balanced",
    restrictions: "",
    cookingLevel: "Easy",
  });

  const [showResults, setShowResults] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.budget || !formData.people) {
      alert("Please enter your weekly budget and family size.");
      return;
    }

    setShowResults(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleEdit() {
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <Navbar
        showResults={showResults}
        onHomeClick={handleEdit}
        onPlannerClick={handleEdit}
      />

      {/* // Show either the HomePage or ResultPage based on the showResults state */}
      {showResults ? (
        <ResultPage
          formData={formData}
          mealPlan={mockMealPlan}
          onEdit={handleEdit}
        />
      ) : (
        <HomePage
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

export default App;