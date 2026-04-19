import { useContent } from "../hooks/useContent";
import { fetchHeroContent } from "../services/api";

export default function HeroSection() {
  const { data, loading, error, retry } = useContent(fetchHeroContent);

  if (loading) return <div className="skeleton hero"></div>;

  if (error)
    return (
      <div className="error">
        Error loading hero
        <button onClick={retry}>Retry</button>
      </div>
    );

  return (
    <section className="hero">
        {/* Floating shapes */}
  <div className="shape teal"></div>
  <div className="shape coral"></div>
      <h1>
        {data.headlinePrefix}{" "}
        <span className="gradient-text">{data.headlineGradient}</span>
      </h1>
      <p>{data.subheadline}</p>
      <button className="cta">{data.cta}</button>
    </section>
  );
}