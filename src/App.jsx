import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./styles/toastStyles.css";
import { CartProvider } from "./context/CartContext";
import { FoodSelectionProvider } from "./context/FoodSelectionContext";
import Home from "./pages/home"
import FoodSelection from "./pages/foodSelection"
import IngredientsSelection from "./pages/ingredientsSelection"
import OrderReview from "./pages/orderReview"

function App() {
  return (
    <CartProvider>
      <FoodSelectionProvider>
        <BrowserRouter>
          <ToastContainer
            position="top-right"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/food-selection" element={<FoodSelection />} />
            <Route path="/select-ingredients" element={<IngredientsSelection />} />
            <Route path="/order-review" element={<OrderReview />} />
          </Routes>
        </BrowserRouter>
      </FoodSelectionProvider>
    </CartProvider>
  );
}

export default App;
