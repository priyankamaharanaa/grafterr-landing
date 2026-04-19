import { useState, useEffect } from "react";
import data from "../data/content.json";

export default function FeaturesSection() {
  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // simulate API delay
    setTimeout(() => {
      setProducts(data.featuresSection.products);
    }, 1000);
  }, []);

  const next = () => {
    if (index < products.length - 1) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  if (products.length === 0) {
    return <div className="skeleton"></div>;
  }

  return (
    <section className="features">
      <h2>
        {data.featuresSection.title}{" "}
        <span>{data.featuresSection.titleAccent}</span>
      </h2>

      <div className="carousel-wrapper">
        <button onClick={prev}>◀</button>

        <div className="carousel">
          <div
            className="carousel-track"
            style={{
              transform: `translateX(-${index * 100}%)`,
            }}
          >
            {products.map((item, i) => (
              <div className="carousel-item" key={i}>
                <div className="card">
                  <img src={item.image} alt="" />
                  <h3>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button onClick={next}>▶</button>
      </div>
    </section>
  );
}