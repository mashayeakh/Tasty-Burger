import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useFoodSelection } from "../../context/FoodSelectionContext";
import foodData from "../../data/foodItemsData";
import Layout from "../../components/layouts/Layout";
import "./FoodSelectionStyle.css";

export default function FoodSelection() {
  const navigate = useNavigate();
  const { setSelectedFood } = useFoodSelection();
  const [selectedCategory, setSelectedCategory] = useState("Pizza");
  const dummyRef = useRef(null);

  const categories = ["Pizza", "Soup", "Curry", "Platter"];
  const foodItems = foodData.filter(
    (food) => food.category === selectedCategory
  );

  const handleSelectFood = (food) => {
    setSelectedFood(food);
    navigate("/select-ingredients");
  };

  return (
    <Layout aboutRef={dummyRef} menuRef={dummyRef} shopRef={dummyRef} contactRef={dummyRef} darkNav={true}>
      <section className="food-selection-section">
      <Container>
        <h1 className="selection-title">Choose Your Food</h1>
        <p className="selection-subtitle">
          Select a food item and customize with your favorite ingredients
        </p>

        {/* Category Navigation */}
        <div className="category-nav">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Food Items Carousel */}
        <Row className="food-items-row">
          {foodItems.map((food) => (
            <Col key={food.id} md={6} lg={6} className="mb-4">
              <div className="food-card">
                <div className="food-image-container">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="food-image"
                  />
                  <div className="food-overlay">
                    <Button
                      className="btn-select"
                      onClick={() => handleSelectFood(food)}
                    >
                      Select
                    </Button>
                  </div>
                </div>
                <div className="food-info">
                  <h3 className="food-name">{food.name}</h3>
                  <p className="food-description">{food.description}</p>
                  <div className="nutrition-badge">
                    <span className="cal-badge">
                      {food.baseNutrition.calories} cal
                    </span>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
      </section>
    </Layout>
  );
}
