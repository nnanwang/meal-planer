function ShoppingList({ items }) {
  return (
    <section className="shopping-section">
      <div className="section-heading">
        <p className="results-eyebrow">Groceries</p>
        <h2>Shopping List</h2>
      </div>

      <div className="shopping-list">
        {items.map((item) => (
          <div className="shopping-item" key={item.id}>
            <div>
              <strong>{item.name}</strong>
              <p>{item.quantity}</p>
            </div>

            <span>${item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ShoppingList;