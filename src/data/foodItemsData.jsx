// Food items with nutritional information
const foodItems = [
  {
    id: "pizza-001",
    name: "Margherita Pizza",
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&h=500&fit=crop",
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
  },
  {
    id: "pizza-002",
    name: "Pepperoni Pizza",
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07f4ee?w=500&h=500&fit=crop",
    description: "Spicy pizza with pepperoni and mozzarella",
    baseNutrition: {
      calories: 320,
      protein: 14,
      carbs: 35,
      fat: 15,
      fiber: 2,
      calcium: 200,
      iron: 2.8
    },
    defaultIngredients: ["Tomato Sauce", "Mozzarella Cheese", "Pepperoni"]
  },
  {
    id: "soup-001",
    name: "Vegetable Soup",
    category: "Soup",
    image: "https://images.unsplash.com/photo-1547592166-7aae4d755744?w=500&h=500&fit=crop",
    description: "Healthy vegetable soup with seasonal vegetables",
    baseNutrition: {
      calories: 120,
      protein: 4,
      carbs: 18,
      fat: 3,
      fiber: 4,
      calcium: 45,
      iron: 1.2
    },
    defaultIngredients: ["Vegetable Broth", "Carrots", "Celery", "Onions"]
  },
  {
    id: "soup-002",
    name: "Chicken Soup",
    category: "Soup",
    image: "https://images.unsplash.com/photo-1547592166-7aae4d755744?w=500&h=500&fit=crop",
    description: "Hearty chicken soup with noodles",
    baseNutrition: {
      calories: 180,
      protein: 18,
      carbs: 15,
      fat: 6,
      fiber: 1,
      calcium: 40,
      iron: 1.5
    },
    defaultIngredients: ["Chicken Broth", "Shredded Chicken", "Noodles", "Onions"]
  },
  {
    id: "curry-001",
    name: "Chicken Curry",
    category: "Curry",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=500&fit=crop",
    description: "Spicy and aromatic chicken curry",
    baseNutrition: {
      calories: 250,
      protein: 22,
      carbs: 12,
      fat: 14,
      fiber: 2,
      calcium: 60,
      iron: 2.0
    },
    defaultIngredients: ["Chicken", "Curry Sauce", "Onions", "Garlic", "Ginger"]
  },
  {
    id: "curry-002",
    name: "Non-Veg Curry",
    category: "Curry",
    image: "https://images.unsplash.com/photo-1603894542802-f92ef3991c18?w=500&h=500&fit=crop",
    description: "Mixed meat curry with rich spices",
    baseNutrition: {
      calories: 280,
      protein: 25,
      carbs: 14,
      fat: 16,
      fiber: 2,
      calcium: 70,
      iron: 2.5
    },
    defaultIngredients: ["Mixed Meat", "Curry Base", "Onions", "Tomatoes", "Spices"]
  },
  {
    id: "platter-001",
    name: "Chicken Platter",
    category: "Platter",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
    description: "Complete meal with grilled chicken and sides",
    baseNutrition: {
      calories: 450,
      protein: 40,
      carbs: 35,
      fat: 18,
      fiber: 3,
      calcium: 100,
      iron: 3.0
    },
    defaultIngredients: ["Grilled Chicken", "Rice", "Vegetables", "Sauce"]
  },
  {
    id: "platter-002",
    name: "Vegetarian Platter",
    category: "Platter",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=500&fit=crop",
    description: "Nutritious vegetarian meal with fresh ingredients",
    baseNutrition: {
      calories: 380,
      protein: 12,
      carbs: 50,
      fat: 12,
      fiber: 8,
      calcium: 150,
      iron: 2.5
    },
    defaultIngredients: ["Mixed Vegetables", "Rice", "Beans", "Herbs"]
  }
];

export default foodItems;
