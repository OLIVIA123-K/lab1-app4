import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../services/api.js";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (e) {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container">{error}</div>;
  if (!product) return <div className="container">No product found</div>;

  const imgs = (product.images?.length ? product.images : [product.thumbnail]).filter(Boolean);

  return (
    <div className="container">
      <Link to="/" className="back">← Back</Link>

      <div className="details">
        <div className="gallery">
          {imgs.map((src, i) => <img key={i} src={src} alt={product.title} />)}
        </div>

        <div className="info">
          <h1>{product.title}</h1>
          <p>{product.description}</p>

          <ul className="meta">
            <li>Price: ${product.price}</li>
            {product.discountPercentage != null && <li>Discount: {product.discountPercentage}%</li>}
            {product.rating != null && <li>Rating: {product.rating}</li>}
            {product.brand && <li>Brand: {product.brand}</li>}
            {product.category && <li>Category: {product.category}</li>}
            {product.stock != null && <li>Stock: {product.stock}</li>}
            {product.weight != null && <li>Weight: {product.weight}</li>}
            {product.dimensions && (
              <li>Dimensions: {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth}</li>
            )}
            {product.warrantyInformation && <li>Warranty: {product.warrantyInformation}</li>}
            {product.shippingInformation && <li>Shipping: {product.shippingInformation}</li>}
            {product.availabilityStatus && <li>Status: {product.availabilityStatus}</li>}
          </ul>

          {product.tags?.length ? (
            <div className="tags">
              {product.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
