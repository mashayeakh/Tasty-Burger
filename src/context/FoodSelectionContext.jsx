import { createContext, useContext, useState } from "react";

const FoodSelectionContext = createContext();

export function FoodSelectionProvider({ children }) {
  const [selectedFood, setSelectedFood] = useState(null);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const addIngredient = (ingredient) => {
    if (selectedIngredients.length < 6) {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
  };

  const removeIngredient = (ingredientId) => {
    setSelectedIngredients(
      selectedIngredients.filter((ing) => ing.id !== ingredientId)
    );
  };

  const calculateTotalNutrition = () => {
    if (!selectedFood) return null;

    let totalNutrition = { ...selectedFood.baseNutrition };

    selectedIngredients.forEach((ingredient) => {
      Object.keys(ingredient.nutrition).forEach((key) => {
        totalNutrition[key] =
          (totalNutrition[key] || 0) + ingredient.nutrition[key];
      });
    });

    return totalNutrition;
  };

  const resetSelection = () => {
    setSelectedFood(null);
    setSelectedIngredients([]);
    setQuantity(1);
  };

  return (
    <FoodSelectionContext.Provider
      value={{
        selectedFood,
        setSelectedFood,
        selectedIngredients,
        addIngredient,
        removeIngredient,
        quantity,
        setQuantity,
        calculateTotalNutrition,
        resetSelection,
      }}
    >
      {children}
    </FoodSelectionContext.Provider>
  );
}

export function useFoodSelection() {
  const context = useContext(FoodSelectionContext);
  if (!context) {
    throw new Error(
      "useFoodSelection must be used within FoodSelectionProvider"
    );
  }
  return context;
}
