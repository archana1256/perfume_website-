import { studioIngredients } from "@/data/ingredients";

export default function IngredientGallery() {
  return (
    <section
      id="studio-ingredients"
      className="studio-ingredients"
    >
      <div className="studio-container">
        <div className="studio-ingredients-heading">
          <div className="studio-eyebrow">
            <span />
            02 — THE PALETTE
            <span />
          </div>

          <h2>
            Nature, <em>bottled.</em>
          </h2>

          <p>
            Exceptional fragrances begin with exceptional
            ingredients. Explore the elements that shape
            our olfactory world.
          </p>
        </div>

        <div className="studio-ingredients-grid">
          {studioIngredients.map((ingredient, index) => (
            <article
              key={ingredient.id}
              className="studio-ingredient"
            >
              <div className="studio-ingredient-image">
                {ingredient.image && (
                  <img
                    src={ingredient.image}
                    alt={ingredient.name}
                    className="studio-ingredient-photo"
                    loading="lazy"
                  />
                )}

                <span className="studio-ingredient-index">
                  0{index + 1}
                </span>

                <span className="studio-ingredient-note">
                  {ingredient.note}
                </span>
              </div>

              <div className="studio-ingredient-info">
                <span className="studio-botanical-name">
                  {ingredient.botanicalName}
                </span>

                <h3>{ingredient.name}</h3>

                <p>{ingredient.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="studio-ingredients-footer">
          <span />
          <p>
            Inspired by nature. Refined through artistry.
          </p>
          <span />
        </div>
      </div>
    </section>
  );
}