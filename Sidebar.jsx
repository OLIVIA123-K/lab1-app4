export default function Sidebar({ categories, active, onSelect }) {
  const items = (categories || []).map((c) =>
    typeof c === "string" ? { slug: c, name: c } : c
  );

  return (
    <ul className="cat-list">
      {items.map((cat) => (
        <li key={cat.slug}>
          <button
            className={active === cat.slug ? "active" : ""}
            onClick={() => onSelect(cat.slug)}
            title={cat.slug}
          >
            {cat.name || cat.slug}
          </button>
        </li>
      ))}
    </ul>
  );
}
