export default function CollectionsHero() {
  return (
    <section className="roselle-collection-hero">

      <div className="roselle-collection-hero-image">
        <img
          src="https://images.pexels.com/photos/1453808/pexels-photo-1453808.jpeg?auto=compress&cs=tinysrgb&w=2400&q=95"
          alt="Luxury deep red rose fragrance inspiration"
          fetchPriority="high"
        />
      </div>

      <div className="roselle-collection-hero-overlay" />

      <div className="roselle-collection-hero-content">

        <h1>
          Fragrances
          <br />
          for Every Mood
        </h1>

        <p>
          Explore our curated range of signature scents,
          <br />
          crafted to match every occasion, emotion and style.
        </p>

      </div>

    </section>
  );
}