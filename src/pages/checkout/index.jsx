import { useState } from "react";
import { Container, Row, Col, Button, Card, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Header from "../../components/layouts/Header";
import Footer from "../../components/layouts/Footer";
import { toast } from "react-toastify";
import "./CheckoutStyle.css";

function Checkout() {
  const navigate = useNavigate();
  const [cartItems] = useState([
    {
      id: 1,
      title: "Crispy Chicken",
      price: 99.15,
      quantity: 1,
      image: "/assets/menu/burger-11.jpg",
    },
    {
      id: 2,
      title: "Ultimate Bacon",
      price: 99.32,
      quantity: 1,
      image: "/assets/menu/burger-12.jpg",
    },
  ]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handlePayment = (e) => {
    e.preventDefault();

    // Validation
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.cardNumber ||
      !formData.expiryDate ||
      !formData.cvv
    ) {
      toast.error("Please fill in all fields!", {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    // Mock payment processing
    toast.loading("Processing payment...", { position: "top-center" });

    setTimeout(() => {
      toast.dismiss();
      toast.success("Payment Successful! Your order has been placed.", {
        position: "top-right",
        autoClose: 3000,
      });

      setTimeout(() => {
        navigate("/");
      }, 3000);
    }, 2000);
  };

  return (
    <>
      <Header />
      <Container className="checkout-container py-5">
        <Row>
          <Col lg={8}>
            <h2 className="checkout-title mb-4">Checkout</h2>

            {/* Order Summary */}
            <Card className="order-summary mb-4">
              <Card.Body>
                <h4 className="mb-3">Order Summary</h4>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="order-item d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom"
                  >
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="order-item-img me-3"
                      />
                      <div>
                        <h6 className="mb-1">{item.title}</h6>
                        <small className="text-muted">
                          Qty: {item.quantity}
                        </small>
                      </div>
                    </div>
                    <span className="price">৳{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}

                <div className="pricing-details mt-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Subtotal:</span>
                    <span>৳{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <span>Tax (10%):</span>
                    <span>৳{tax.toFixed(2)}</span>
                  </div>
                  <div className="total-price d-flex justify-content-between">
                    <strong>Total:</strong>
                    <strong>৳{total.toFixed(2)}</strong>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            {/* Payment Form */}
            <Card className="payment-card">
              <Card.Body>
                <h4 className="mb-4">Payment Information</h4>

                <Form onSubmit={handlePayment}>
                  {/* Billing Information */}
                  <h5 className="form-section-title mb-3">
                    Billing Information
                  </h5>

                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="fullName"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      placeholder="+880 1234567890"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                      type="text"
                      name="address"
                      placeholder="123 Main St"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>City</Form.Label>
                    <Form.Control
                      type="text"
                      name="city"
                      placeholder="Dhaka"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </Form.Group>

                  {/* Card Information */}
                  <h5 className="form-section-title mb-3">Card Information</h5>

                  <Form.Group className="mb-3">
                    <Form.Label>Card Number</Form.Label>
                    <Form.Control
                      type="text"
                      name="cardNumber"
                      placeholder="4111 1111 1111 1111"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      maxLength="16"
                      className="form-input"
                    />
                    <small className="text-muted">Demo: 4111111111111111</small>
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Expiry Date</Form.Label>
                        <Form.Control
                          type="text"
                          name="expiryDate"
                          placeholder="MM/YY"
                          value={formData.expiryDate}
                          onChange={handleInputChange}
                          maxLength="5"
                          className="form-input"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>CVV</Form.Label>
                        <Form.Control
                          type="text"
                          name="cvv"
                          placeholder="123"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          maxLength="3"
                          className="form-input"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <div className="demo-notice mb-3 p-3 bg-warning bg-opacity-10 rounded">
                    <small className="text-muted">
                      <i className="bi bi-info-circle me-2"></i>
                      This is a demo checkout. Use any dummy values to test.
                    </small>
                  </div>

                  <Button
                    type="submit"
                    className="checkout-btn w-100 mt-3"
                  >
                    <i className="bi bi-lock me-2"></i>
                    Complete Payment
                  </Button>

                  <Button
                    variant="outline-secondary"
                    className="w-100 mt-2"
                    onClick={() => navigate("/")}
                  >
                    Back to Home
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <Footer />
    </>
  );
}

export default Checkout;
