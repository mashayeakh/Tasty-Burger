import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import burgerData from "../../data/burgerData";
import Rating from "../../utils/Rating";
import Header from "../../components/layouts/Header";
import Footer from "../../components/layouts/Footer";
import { Container, Row, Col, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { useCart } from "../../context/CartContext";
import "./ProductDetailsStyle.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const product = burgerData.find((item) => item.id === id);

  if (!product) {
    return (
      <>
        <Header />
        <Container className="text-center py-5">
          <h3>Product not found</h3>
        </Container>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(
      `${product.title} (x${quantity}) added to cart!`,
      {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        icon: <i className="bi bi-check-circle"></i>,
      }
    );
  };

  const handleCheckout = () => {
    if (quantity > 0) {
      addToCart(product, quantity);
      toast.info("Proceeding to checkout...", {
        position: "top-center",
        autoClose: 1000,
      });
      setTimeout(() => {
        navigate("/checkout");
      }, 1000);
    }
  };

  return (
    <>
      <Header />
      <Container className="product-details py-5">
        <Row className="align-items-center">
          <Col lg={6} md={12} className="mb-4">
            <div className="product-image">
              <img src={product.image} alt={product.title} className="w-100" />
            </div>
          </Col>
          <Col lg={6} md={12}>
            <div className="product-info">
              <h1 className="product-title mb-3">{product.title}</h1>

              <div className="product-rating mb-3">
                <Rating rating={product.rating} />
                <span className="ms-2 text-muted">({product.rating} rating)</span>
              </div>

              <p className="product-description text-muted mb-4">
                {product.description}
              </p>

              <div className="product-price mb-4">
                <h2 className="price">৳{product.price}</h2>
              </div>

              <div className="quantity-selector mb-4">
                <label htmlFor="quantity">Quantity:</label>
                <select
                  id="quantity"
                  className="form-select w-25 ms-2"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </div>

              <div className="product-actions">
                <Button
                  className="add-to-cart-btn me-3"
                  onClick={handleAddToCart}
                >
                  <i className="bi bi-bag me-2"></i>
                  Add To Cart
                </Button>
                <Button
                  className="checkout-btn me-3"
                  onClick={handleCheckout}
                >
                  <i className="bi bi-credit-card me-2"></i>
                  Checkout
                </Button>
                <Button variant="outline-danger">
                  <i className="bi bi-heart"></i>
                </Button>
              </div>
            </div>
          </Col>
        </Row>

        <Row className="mt-5">
          <Col>
            <h3>Product Details</h3>
            <p>{product.description}</p>
          </Col>
        </Row>
      </Container>
      <Footer />
    </>
  );
}

export default ProductDetails;
