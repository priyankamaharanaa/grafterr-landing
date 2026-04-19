import ProductCard from "./ProductCard";

export default function Carousel({ items, index }) {
  return (
    <div className="carousel-track" style={{
      transform: `translateX(-${index * 100}%)`
    }}>
      {items.map((item, i) => (
        <div className="carousel-item" key={i}>
          <ProductCard product={item} index={i} />
        </div>
      ))}
    </div>
  );
}