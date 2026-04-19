export default function ProductCard({ product, index }) {
  const border =
    index === 0
      ? "2px solid red"
      : index === 2
      ? "2px solid green"
      : "none";

  return (
    <div className="card" style={{ border }}>
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
    </div>
  );
}