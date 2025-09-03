import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import { getCategories, getProductsByCategory } from "./services/api.js";

export default function App() {
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState("");
  const [products, setProducts] = useState([]);
  const [loadingCats, setLoadingCats] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoadingCats(true);
        const cats = await getCategories();
        setCategories(cats);
        const first = cats?.[0]?.slug || cats?.[0];
        if (first) setActive(first);
      } catch (e) {
        setError("Failed to load categories");
      } finally {
        setLoadingCats(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!active) return;
    (async () => {
      try {
        setLoadingProducts(true);
        setError("");
        const res = await getProductsByCategory(active);
        setProducts(res.products || []);
      } catch (e) {
        setError("Failed to load products");
      } finally {
        setLoadingProducts(false);
      }
    })();
  }, [active]);

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>Categories</h2>
        {loadingCats ? <p>Loading...</p> : (
          <Sidebar categories={categories} active={active} onSelect={setActive} />
        )}
      </aside>

      <main className="content">
        {error && <p className="error">{error}</p>}
        {loadingProducts ? <p>Loading...</p> : <ProductGrid products={products} />}
      </main>
    </div>
  );
}
