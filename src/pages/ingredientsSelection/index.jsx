import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useFoodSelection } from "../../context/FoodSelectionContext";
import ingredientsData from "../../data/ingredientsData";
import Layout from "../../components/layouts/Layout";
import "./IngredientsSelectionStyle.css";

export default function IngredientsSelection() {
  const navigate = useNavigate();
  const dummyRef = useRef(null);
  const { selectedFood, selectedIngredients, addIngredient, removeIngredient } =
    useFoodSelection();

  if (!selectedFood) {
    navigate("/food-selection");
    return null;
  }

  const defaultIngredients = selectedFood.defaultIngredients;
  const optionalIngredients = ingredientsData.filter(
    (ing) =>
      !defaultIngredients.some((defaultIng) => defaultIng.id === ing.id)
  );

  const isIngredientSelected = (ingredientId) => {
    return selectedIngredients.some((ing) => ing.id === ingredientId);
  };

  return (
    <Layout aboutRef={dummyRef} menuRef={dummyRef} shopRef={dummyRef} contactRef={dummyRef} darkNav={true}>
      <section className="ingredients-selection-section">
        <Container>
        <div className="back-button">
          <Button
            className="btn-back"
            onClick={() => navigate("/food-selection")}
          >
            ← Back
          </Button>
        </div>

        <h1 className="selection-title">Customize Your {selectedFood.name}</h1>

        <Row className="ingredients-content">
          {/* Selected Food Summary */}
          <Col md={4} className="mb-4">
            <div className="food-summary-card">
              <img
                src={selectedFood.image}
                alt={selectedFood.name}
                className="summary-image"
              />
              <h3>{selectedFood.name}</h3>
              <p>{selectedFood.description}</p>

              {/* Default Ingredients */}
              <div className="ingredients-section">
                <h5>Included Ingredients</h5>
                <div className="ingredients-list">
                  {defaultIngredients.map((ing) => (
                    <span key={ing.id} className="ingredient-tag locked">
                      {ing.name} ✓
                    </span>
                  ))}
                </div>
              </div>

              {/* Nutrition Summary */}
              <div className="nutrition-summary">
                <h5>Base Nutrition</h5>
                <div className="nutrition-grid">
                  <div className="nutrition-item">
                    <span className="label">Calories</span>
                    <span className="value">
                      {selectedFood.baseNutrition.calories}
                    </span>
                  </div>
                  <div className="nutrition-item">
                    <span className="label">Protein</span>
                    <span className="value">
                      {selectedFood.baseNutrition.protein}g
                    </span>
                  </div>
                  <div className="nutrition-item">
                    <span className="label">Carbs</span>
                    <span className="value">
                      {selectedFood.baseNutrition.carbs}g
                    </span>
                  </div>
                  <div className="nutrition-item">
                    <span className="label">Fat</span>
                    <span className="value">
                      {selectedFood.baseNutrition.fat}g
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Col>

          {/* Optional Ingredients Selection */}
          <Col md={8}>
            <div className="ingredients-card">
              <h4>
                Add Custom Ingredients (Max 6)
                <span className="counter">
                  {selectedIngredients.length}/6
                </span>
              </h4>

              <div className="optional-ingredients">
                {optionalIngredients.map((ingredient) => (
                  <div
                    key={ingredient.id}
                    className={`ingredient-option ${
                      isIngredientSelected(ingredient.id) ? "selected" : ""
                    } ${
                      selectedIngredients.length >= 6 &&
                      !isIngredientSelected(ingredient.id)
                        ? "disabled"
                        : ""
                    }`}
                    onClick={() => {
                      if (isIngredientSelected(ingredient.id)) {
                        removeIngredient(ingredient.id);
                      } else if (selectedIngredients.length < 6) {
                        addIngredient(ingredient);
                      }
                    }}
                  >
                    <div className="ingredient-header">
                      <h5>{ingredient.name}</h5>
                      <input
                        type="checkbox"
                        checked={isIngredientSelected(ingredient.id)}
                        onChange={() => {}}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>

                    <div className="ingredient-nutrition">
                      <span className="cal">
                        {ingredient.nutrition.calories} cal
                      </span>
                      <span className="protein">
                        {ingredient.nutrition.protein}g protein
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Ingredients Summary */}
              {selectedIngredients.length > 0 && (
                <div className="selected-ingredients-summary">
                  <h5>Selected Ingredients</h5>
                  <div className="selected-list">
                    {selectedIngredients.map((ing) => (
                      <span key={ing.id} className="ingredient-tag selected">
                        {ing.name}
                        <button
                          className="remove-btn"
                          onClick={() => removeIngredient(ing.id)}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Continue Button */}
              <Button
                className="btn-continue"
                onClick={() => navigate("/order-review")}
              >
                Review Order →
              </Button>
            </div>
          </Col>
        </Row>
        </Container>
      </section>
    </Layout>
  );
}
