function Hero() {
  function scrollToPlanner() {
    document.getElementById("planner")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <span className="tag">AI Powered Meal Planning</span>

        <h1>
          Eat Better.
          <br />
          Spend Smarter.
        </h1>

        <p>
          Create personalized meal plans based on your budget, family size, and
          dietary preferences.
        </p>

        <button
          type="button"
          className="hero-button"
          onClick={scrollToPlanner}
        >
          Start Planning
        </button>
      </div>
    </section>
  );
}

export default Hero;