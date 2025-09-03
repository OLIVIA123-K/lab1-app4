import { Link } from "react-router-dom";

export default function ProductGrid({ products }) {
  if (!products?.length) return <p>No products found for this category.</p>;

  return (
    <div>
      <h2>Products</h2>
      <div className="grid">
        {products.map((p) => (
          <article key={p.id} className="card">
            <img src={p.thumbnail} alt={p.title} />
            <h3 className="card-title">{p.title}</h3>
            <div className="card-price">${p.price}</div>
            <Link to={`/products/${p.id}`} className="btn">Details →</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
