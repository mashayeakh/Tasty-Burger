# Quick Reference Guide

## 🎯 Features Overview

### Feature 1: Toast Notifications

**What it does:** Shows a beautiful notification when user adds items to cart

**Where to see it:**

1. Go to home page
2. Click "Add To Cart" on any burger card
3. OR navigate to any product details page (`/product/{id}`)
4. Click "Add To Cart" button
5. Toast appears in top-right corner for 2 seconds

**Toast Message Format:**

```
✓ Crispy Chicken (x1) added to cart!
```

---

### Feature 2: Checkout Page

**What it does:** Complete checkout experience with order summary and payment form

**How to access:**

1. Option A: Click "Checkout" button on product details page
2. Option B: Navigate to `/checkout` directly

**Checkout Form Includes:**

- Customer information (Name, Email, Phone, Address, City)
- Credit card details (Number, Expiry, CVV)
- Order summary with pricing
- Subtotal + Tax (10%) = Total calculation

---

### Feature 3: Cart Context (Global State)

**What it does:** Manages cart items globally across entire app

**Available Functions:**

```javascript
const {
  cart, // Array of cart items
  addToCart, // Add product to cart
  removeFromCart, // Remove item from cart
  updateQuantity, // Change quantity
  clearCart, // Empty cart
  getTotalItems, // Get total quantity
  getTotalPrice, // Get total price
} = useCart();
```

---

## 🔧 How to Use in Your Code

### Adding Items to Cart

```javascript
import { useCart } from "path/to/CartContext";

function MyComponent() {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(productObject, quantity);
  };
}
```

### Showing Toast

```javascript
import { toast } from "react-toastify";

// Success toast
toast.success("Product added!", {
  position: "top-right",
  autoClose: 2000,
});

// Error toast
toast.error("Something went wrong!", {
  position: "top-right",
});

// Info toast
toast.info("Loading...", {
  position: "top-center",
});
```

---

## 📋 Demo Payment Details

**For testing checkout:**

- Card Number: `4111 1111 1111 1111`
- Expiry: Any future date (e.g., `12/25`)
- CVV: Any 3 digits (e.g., `123`)
- Name: Any name (e.g., `John Doe`)
- Email: Any email (e.g., `john@example.com`)
- Phone: Any number (e.g., `01234567890`)
- Address: Any address
- City: Any city

**Result:** Payment will be processed (simulated) and user will see success message and redirect to home.

---

## 🎨 Customization

### Change Toast Colors

Edit: `src/styles/toastStyles.css`

```css
.Toastify__toast--success {
  background: linear-gradient(135deg, #your-color-1, #your-color-2);
}
```

### Change Button Colors

Edit product details and checkout styling files:

- `src/pages/productDetails/ProductDetailsStyle.css`
- `src/pages/checkout/CheckoutStyle.css`

### Modify Toast Duration

Change in `src/pages/productDetails/index.jsx`:

```javascript
autoClose: 2000; // milliseconds (2 seconds)
```

---

## 📱 Responsive Breakpoints

**Desktop:** 1024px and above

- Side-by-side order summary and payment form

**Tablet:** 768px - 1023px

- Payment card below order summary

**Mobile:** Below 768px

- Full-width single column
- Optimized touch targets
- No sticky positioning

---

## 🚀 Performance Notes

- Toast notifications are lightweight and performant
- Cart state is managed locally (no API calls for demo)
- All styling is optimized with CSS
- No unused dependencies
- Fast refresh enabled for development

---

## 🐛 Troubleshooting

**Toast not showing?**

- Make sure `ToastContainer` is in App.jsx
- Check that `react-toastify` CSS is imported

**Cart not persisting on refresh?**

- This is expected behavior (demo uses local state)
- To persist, implement localStorage in CartContext

**Checkout button not working?**

- Ensure all form fields are filled
- Check browser console for errors
- Toast should show form validation message if fields are empty

---

## 📚 File Locations

```
src/
├── App.jsx                          # Main app with routes
├── pages/
│   ├── productDetails/
│   │   ├── index.jsx               # Product details page
│   │   └── ProductDetailsStyle.css # Styling
│   └── checkout/
│       ├── index.jsx               # Checkout page
│       └── CheckoutStyle.css       # Styling
├── context/
│   └── CartContext.jsx             # Cart state management
├── styles/
│   └── toastStyles.css             # Toast styling
└── components/
    └── cards/
        └── Cards.jsx               # Product cards
```

---

## ✅ Testing Checklist

- [ ] Click "Add to Cart" on home page → See toast
- [ ] Navigate to product details → Click "Add to Cart" → See toast
- [ ] Click "Checkout" button → See checkout page
- [ ] Fill all checkout form fields
- [ ] Click "Complete Payment" → See success toast
- [ ] Auto-redirect to home after 3 seconds
- [ ] Test on mobile (responsive design)
- [ ] Test multiple cart additions
- [ ] Test quantity selector (1-5)

---

## 🎓 Learning Resources

- React Context API: Used for global cart state
- React Toastify: For notification system
- React Bootstrap: UI components
- React Router: Page navigation
- Custom CSS: Styling and responsive design

All features use modern React patterns and best practices! 🚀
