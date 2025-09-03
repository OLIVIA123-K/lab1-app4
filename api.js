const BASE = "https://dummyjson.com";

export async function getCategories() {
  const res = await fetch(`${BASE}/products/categories`);
  if (!res.ok) throw new Error("Failed to load categories");
  return res.json();
}

export async function getProductsByCategory(slug) {
  const res = await fetch(`${BASE}/products/category/${encodeURIComponent(slug)}?limit=0`);
  if (!res.ok) throw new Error("Failed to load products");
  return res.json();
}

export async function getProductById(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error("Failed to load product");
  return res.json();
}
