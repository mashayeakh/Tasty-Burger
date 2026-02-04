import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useFoodSelection } from "../../context/FoodSelectionContext";
import Layout from "../../components/layouts/Layout";
import "./OrderReviewStyle.css";

export default function OrderReview() {
  const navigate = useNavigate();
  const dummyRef = useRef(null);
  const {
    selectedFood,
    selectedIngredients,
    quantity,
    setQuantity,
    calculateTotalNutrition,
    resetSelection,
  } = useFoodSelection();

  if (!selectedFood) {
    navigate("/food-selection");
    return null;
  }

  const totalNutrition = calculateTotalNutrition();
  const basePrice = 299; // Base price for any food item
  const ingredientPrice = selectedIngredients.length * 50; // $50 per ingredient
  const totalPrice = (basePrice + ingredientPrice) * quantity;

  const handleCheckout = () => {
    // Handle checkout logic here
    alert(`Order placed! Total: $${totalPrice}`);
    resetSelection();
    navigate("/food-selection");
  };

  return (
    <Layout aboutRef={dummyRef} menuRef={dummyRef} shopRef={dummyRef} contactRef={dummyRef} darkNav={true}>
      <section className="order-review-section">
      <Container>
        {/* <div className="back-button">
          <Button
            className="btn-back"
            onClick={() => navigate("/select-ingredients")}
          >
            ← Back
          </Button>
        </div> */}

        <h1 className="review-title">Order Review</h1>

        <Row className="review-content">
          {/* Order Summary */}
          <Col md={5} className="mb-4">
            <div className="order-summary-card">
              <h3>Your Order</h3>

              {/* Food Item */}
              <div className="order-item">
                <img
                  src={selectedFood.image}
                  alt={selectedFood.name}
                  className="item-image"
                />
                <div className="item-details">
                  <h5>{selectedFood.name}</h5>
                  <p>{selectedFood.description}</p>
                </div>
              </div>

              {/* Quantity */}
              <div className="quantity-section">
                <label>Quantity:</label>
                <div className="quantity-control">
                  <button
                    className="qty-btn"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    −
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Ingredients */}
              <div className="ingredients-section">
                <h5>Ingredients</h5>

                <div className="ingredient-group">
                  <h6>Included:</h6>
                  <div className="ingredient-list">
                    {selectedFood.defaultIngredients.map((ing) => (
                      <span key={ing.id} className="ingredient-item default">
                        {ing.name}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedIngredients.length > 0 && (
                  <div className="ingredient-group">
                    <h6>Custom:</h6>
                    <div className="ingredient-list">
                      {selectedIngredients.map((ing) => (
                        <span key={ing.id} className="ingredient-item custom">
                          {ing.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="price-breakdown">
                <div className="price-row">
                  <span>Food Item</span>
                  <span>${basePrice}</span>
                </div>
                {ingredientPrice > 0 && (
                  <div className="price-row">
                    <span>Ingredients ({selectedIngredients.length} × $50)</span>
                    <span>${ingredientPrice}</span>
                  </div>
                )}
                <div className="price-row">
                  <span>Quantity</span>
                  <span>×{quantity}</span>
                </div>
                <div className="price-total">
                  <span>Total Price</span>
                  <span>${totalPrice}</span>
                </div>
              </div>
            </div>
          </Col>

          {/* Nutrition Information */}
          <Col md={7}>
            <div className="nutrition-card">
              <h3>Nutritional Information</h3>

              <div className="nutrition-summary">
                <div className="nutrition-section-title">
                  <h5>Total Nutrition (per serving)</h5>
                  <p className="text-muted">Including all ingredients</p>
                </div>

                <Row className="nutrition-grid">
                  <Col sm={6} className="mb-3">
                    <div className="nutrition-box calories">
                      <div className="nutrition-label">Calories</div>
                      <div className="nutrition-amount">
                        {totalNutrition.calories}
                      </div>
                      <div className="nutrition-unit">kcal</div>
                    </div>
                  </Col>

                  <Col sm={6} className="mb-3">
                    <div className="nutrition-box protein">
                      <div className="nutrition-label">Protein</div>
                      <div className="nutrition-amount">
                        {totalNutrition.protein}
                      </div>
                      <div className="nutrition-unit">g</div>
                    </div>
                  </Col>

                  <Col sm={6} className="mb-3">
                    <div className="nutrition-box carbs">
                      <div className="nutrition-label">Carbs</div>
                      <div className="nutrition-amount">
                        {totalNutrition.carbs}
                      </div>
                      <div className="nutrition-unit">g</div>
                    </div>
                  </Col>

                  <Col sm={6} className="mb-3">
                    <div className="nutrition-box fat">
                      <div className="nutrition-label">Fat</div>
                      <div className="nutrition-amount">{totalNutrition.fat}</div>
                      <div className="nutrition-unit">g</div>
                    </div>
                  </Col>

                  <Col sm={6} className="mb-3">
                    <div className="nutrition-box fiber">
                      <div className="nutrition-label">Fiber</div>
                      <div className="nutrition-amount">
                        {totalNutrition.fiber}
                      </div>
                      <div className="nutrition-unit">g</div>
                    </div>
                  </Col>

                  <Col sm={6} className="mb-3">
                    <div className="nutrition-box calcium">
                      <div className="nutrition-label">Calcium</div>
                      <div className="nutrition-amount">
                        {totalNutrition.calcium}
                      </div>
                      <div className="nutrition-unit">mg</div>
                    </div>
                  </Col>

                  <Col sm={6}>
                    <div className="nutrition-box iron">
                      <div className="nutrition-label">Iron</div>
                      <div className="nutrition-amount">
                        {totalNutrition.iron}
                      </div>
                      <div className="nutrition-unit">mg</div>
                    </div>
                  </Col>
                </Row>

                {/* Nutrition Breakdown */}
                <div className="nutrition-details">
                  <h5>Breakdown</h5>
                  <div className="breakdown-item">
                    <span className="label">Base Food:</span>
                    <div className="breakdown-values">
                      <span>{selectedFood.baseNutrition.calories} cal</span>
                      <span>{selectedFood.baseNutrition.protein}g protein</span>
                    </div>
                  </div>

                  {selectedIngredients.map((ing) => (
                    <div key={ing.id} className="breakdown-item">
                      <span className="label">+ {ing.name}:</span>
                      <div className="breakdown-values">
                        <span>{ing.nutrition.calories} cal</span>
                        <span>{ing.nutrition.protein}g protein</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Checkout Button */}
              <Button className="btn-checkout" onClick={handleCheckout}>
                Proceed to Checkout
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
      </section>
    </Layout>
  );
}
