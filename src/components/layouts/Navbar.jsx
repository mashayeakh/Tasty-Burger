import { Link } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";
import "./NavbarStyle.css";

export default function CustomNavbar() {
  return (
    <Navbar expand="lg" className="navbar-custom" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-logo">
          <span className="logo-icon">🍽️</span>
          FoodApp
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto nav-items">
            <Nav.Link as={Link} to="/" className="nav-link-custom">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/food-selection" className="nav-link-custom">
              Customize Food
            </Nav.Link>
            <Nav.Link href="#about" className="nav-link-custom">
              About
            </Nav.Link>
            <Nav.Link href="#contact" className="nav-link-custom">
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
