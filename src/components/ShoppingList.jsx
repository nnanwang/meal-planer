function shoppingList({ items }) {
    return (
        <section>
            <div>
                <p>Groceries</p>
                <h2>Shopping List</h2>
            </div>

            <div>
                {items.map((item) => (
                    <div key={item.id}>
                        <div>
                            <strong>{item.name}</strong>
                            <p>{item.quantity}</p>
                        </div>

                        <span>${item.price.toFixed(2)}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default shoppingList;