function Navbar({ onHomeClick, onPlannerClick }) {
  return (
    <nav className="navbar">
      <div className="logo" onClick={onHomeClick}>
        🍽 MealAI
      </div>

      <div className="nav-links">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onHomeClick();
          }}
        >
          Home
        </a>

        <a
          href="#planner"
          onClick={(event) => {
            event.preventDefault();
            onPlannerClick();
          }}
        >
          Planner
        </a>

        <a href="#healthy-eating">Healthy Eating</a>
      </div>
    </nav>
  );
}

export default Navbar;