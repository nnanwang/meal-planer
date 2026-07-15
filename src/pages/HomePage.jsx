import Hero from "../components/Hero";
import MealForm from "../components/MealForm";

function HomePage({ formData, onChange, onSubmit }) {
  return (
    <>
      <Hero />

      <MealForm
        formData={formData}
        onChange={onChange}
        onSubmit={onSubmit}
      />
    </>
  );
}

export default HomePage;