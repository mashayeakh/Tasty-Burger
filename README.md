# 🍔 FoodApp - Food Customization Platform

A modern, interactive food customization application built with React that allows users to select food items, customize them with various ingredients, and review nutritional information before checkout.

## ✨ Features

### Multi-Step Food Customization Workflow

- **Step 1: Food Selection** - Browse and select from 4 food categories (Pizza, Soup, Curry, Platter)
- **Step 2: Ingredient Customization** - Add up to 6 custom ingredients from 12 available options
- **Step 3: Order Review** - View complete order summary with real-time nutritional calculations

### Real-Time Nutritional Tracking

- Base food nutrition information displayed at selection
- Custom ingredient nutrition values
- Total nutrition calculation (Calories, Protein, Carbs, Fat, Fiber, Calcium, Iron)
- Individual and cumulative nutrition breakdown

### User Experience

- Responsive design for mobile, tablet, and desktop
- Smooth page transitions and animations
- Clean, modern UI with gradient accents
- Easy navigation with persistent navbar
- Quantity selector for orders
- Price breakdown calculator

### Content

- **8 Food Items**: 2 each of Pizza, Soup, Curry, Platter categories
- **12 Optional Ingredients**: Carrot, Onion, Beetroot, Fish, Broccoli, Bell Pepper, Mushroom, Spinach, Chicken Breast, Paneer, Tomato, Garlic
- High-quality food images from Unsplash API
- Detailed nutritional information for each item

## 🛠️ Tech Stack

### Frontend Framework

- **React 18** - UI library for building component-based interfaces
- **React Router v6** - Client-side routing and navigation
- **React Bootstrap** - Bootstrap components with React integration

### State Management

- **React Context API** - Global state management for food selection workflow
- **React Hooks** - useState, useRef, useContext for component logic

### Styling

- **CSS3** - Custom styling with gradients, animations, and transitions
- **Bootstrap 5** - Responsive grid and utility classes
- **Modern CSS Features** - Flexbox, Grid, Custom Properties

### External Resources

- **Unsplash API** - High-quality food images
- **React Toastify** - Toast notifications (available for future use)

## 📦 Project Structure

```
src/
├── components/
│   ├── cards/
│   │   └── Cards.jsx
│   ├── home/
│   │   ├── AboutSection.jsx
│   │   ├── BrandSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── CopyrightSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── MenuSection.jsx
│   │   ├── PromotionSection.jsx
│   │   ├── ReviewSection.jsx
│   │   └── ShopSection.jsx
│   ├── layouts/
│   │   ├── Header.jsx (Navbar with navigation)
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx (Main layout wrapper)
│   │   └── Navbar.jsx (Alternative navbar)
│   └── others/
│       └── ScrollTop.jsx
├── context/
│   ├── CartContext.jsx (Shopping cart context)
│   └── FoodSelectionContext.jsx (Multi-step workflow state)
├── data/
│   ├── foodItemsData.jsx (8 food items with nutrition)
│   ├── ingredientsData.jsx (12 ingredients with nutrition)
│   ├── aboutData.jsx
│   ├── burgerData.jsx
│   ├── contentData.jsx
│   └── reviewData.jsx
├── pages/
│   ├── home/
│   │   └── index.jsx
│   ├── foodSelection/
│   │   ├── index.jsx
│   │   └── FoodSelectionStyle.css
│   ├── ingredientsSelection/
│   │   ├── index.jsx
│   │   └── IngredientsSelectionStyle.css
│   └── orderReview/
│       ├── index.jsx
│       └── OrderReviewStyle.css
├── styles/
│   ├── HeaderStyle.css
│   ├── HomeStyle.css
│   └── toastStyles.css
├── App.jsx (Main app component with routing)
├── index.css
└── main.jsx
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/mashayeakh/Tasty-Burger.git
   cd food_app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5175` (or the port shown in terminal)
   - App automatically opens on `localhost:5175`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📱 How to Use

### Navigation

1. **Home Page** - Welcome page with app overview and featured content
   - Click "Customize Food Now" button to start
   - OR click "Customize Food" in navbar

2. **Food Selection Page** (`/food-selection`)
   - Select a food category (Pizza, Soup, Curry, Platter)
   - Browse available food items with images and descriptions
   - Click "Select" button on any food item to proceed
   - Click logo to return home

3. **Ingredients Selection Page** (`/select-ingredients`)
   - View selected food with base nutrition information
   - See included ingredients (locked by default)
   - Choose up to 6 optional ingredients from the available list
   - Track your selections with the counter (0/6)
   - Click "Review Order →" to proceed
   - Click "Back" to select different food

4. **Order Review Page** (`/order-review`)
   - View complete order summary with food image
   - Adjust quantity with +/- buttons
   - See all ingredients (included + custom)
   - View total nutritional information with detailed breakdown
   - See price breakdown (base price + ingredient cost × quantity)
   - Click "Proceed to Checkout" to finalize
   - Click logo to return home

### Navigation Links

- **Logo** - Always returns to home page
- **ABOUT** - Scrolls to about section (home page only)
- **OUR MENU** - Scrolls to menu section (home page only)
- **CUSTOMIZE FOOD** - Takes to food selection page
- **SHOP** - Scrolls to shop section (home page only)
- **CONTACT** - Scrolls to contact section (home page only)

## 🎨 UI/UX Features

### Color Scheme

- **Primary Purple** - `#667eea` to `#764ba2` gradient for accents
- **Clean White** - Background for clarity and readability
- **Dark Text** - `#333` for optimal contrast

### Interactive Elements

- Animated buttons with hover effects
- Smooth page transitions
- Category filter buttons with active states
- Ingredient selection with visual feedback
- Nutrition cards with hover animations
- Price breakdown display with real-time calculations

### Responsive Design

- Mobile-first approach
- Tablet optimized layouts
- Desktop enhanced experience
- Flexible grid system
- Touch-friendly buttons and interactions

## 📊 Data Structure

### Food Item Object

```javascript
{
  id: "pizza-001",
  name: "Margherita Pizza",
  category: "Pizza",
  image: "https://images.unsplash.com/...",
  description: "Classic pizza with tomato, mozzarella, and basil",
  baseNutrition: {
    calories: 285,
    protein: 12,
    carbs: 36,
    fat: 10,
    fiber: 2,
    calcium: 180,
    iron: 2.5
  },
  defaultIngredients: ["Tomato Sauce", "Mozzarella Cheese", "Basil"]
}
```

### Ingredient Object

```javascript
{
  id: "ing-001",
  name: "Carrot",
  image: "https://images.unsplash.com/...",
  nutrition: {
    calories: 25,
    protein: 0.6,
    carbs: 6,
    fat: 0.2,
    fiber: 1.7,
    calcium: 20,
    iron: 0.3
  }
}
```

## 🔄 State Management

### FoodSelectionContext

Manages the multi-step food customization workflow:

- `selectedFood` - Currently selected food item
- `selectedIngredients` - Array of selected custom ingredients (max 6)
- `quantity` - Order quantity
- `calculateTotalNutrition()` - Computes total nutrition from base + ingredients
- `resetSelection()` - Clears selections for new order

### CartContext

Available for future shopping cart functionality

## 🎯 Key Components

### Header.jsx

- Responsive navbar with navigation links
- Dark mode support for customization pages
- Logo navigation to home page
- Mobile hamburger menu

### Layout.jsx

- Main layout wrapper for pages
- Includes Header and Footer
- Supports dark navbar mode prop

### FoodSelectionContext

- Central state management for workflow
- Nutrition calculation logic
- Ingredient management (add/remove)

## 🔮 Future Enhancements

- [ ] User authentication and accounts
- [ ] Order history and saved preferences
- [ ] Shopping cart with multiple items
- [ ] Payment gateway integration
- [ ] Dietary restriction filters (Vegan, Gluten-free, etc.)
- [ ] Favorite items/recipes
- [ ] Advanced search and filtering
- [ ] User reviews and ratings
- [ ] Admin dashboard for menu management
- [ ] Order tracking system
- [ ] Mobile app version
- [ ] API integration for backend

## 🐛 Known Issues & Fixes

### Fixed Issues

- ✅ Navbar visibility on all pages
- ✅ Logo navigation to home page
- ✅ Black text on customization pages
- ✅ Button visibility on white background
- ✅ Image loading from external sources

## 📝 CSS Files

- `HeaderStyle.css` - Navigation styling with dark mode support
- `FoodSelectionStyle.css` - Food selection page styling
- `IngredientsSelectionStyle.css` - Ingredients page styling
- `OrderReviewStyle.css` - Order review page styling
- `HomeStyle.css` - Home page styling
- `toastStyles.css` - Toast notification styling

## 🔐 Security & Performance

- React Router for secure client-side routing
- Context API for efficient state management
- Optimized component rendering with React hooks
- Lazy loading support for images
- Mobile-optimized performance

## 📄 License

This project is part of the Programming Hero practice series. All rights reserved.

## 👨‍💻 Developer

**Mashaya Eakh**

- GitHub: [@mashayeakh](https://github.com/mashayeakh)
- Repository: [Tasty-Burger](https://github.com/mashayeakh/Tasty-Burger)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/mashayeakh/Tasty-Burger/issues).

## 📞 Support

For support, questions, or suggestions, please open an issue on the GitHub repository.

---

**Made with ❤️ using React, Bootstrap, and CSS3**

Last Updated: February 2026
