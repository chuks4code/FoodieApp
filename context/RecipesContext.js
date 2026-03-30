import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const RecipesContext = createContext();

export function RecipesProvider({ children }) {
  const [recipes, setRecipes] = useState([]);

  //  LOAD SAVED DATA
  useEffect(() => {
    loadRecipes();
  }, []);

  const loadRecipes = async () => {
    try {
      const storedRecipes = await AsyncStorage.getItem('recipes');
      if (storedRecipes !== null) {
        setRecipes(JSON.parse(storedRecipes));
      }
    } catch (error) {
      console.log('Error loading recipes', error);
    }
  };

  //  SAVE DATA
  const saveRecipes = async (newRecipes) => {
    try {
      await AsyncStorage.setItem('recipes', JSON.stringify(newRecipes));
    } catch (error) {
      console.log('Error saving recipes', error);
    }
  };

  const addRecipe = (recipe) => {
    const updated = [...recipes, recipe];
    setRecipes(updated);
    saveRecipes(updated);
  };

  const deleteRecipe = (id) => {
    const updated = recipes.filter((item) => item.id !== id);
    setRecipes(updated);
    saveRecipes(updated);
  };

  const updateRecipe = (updatedRecipe) => {
    const updated = recipes.map((item) =>
      item.id === updatedRecipe.id ? updatedRecipe : item
    );
    setRecipes(updated);
    saveRecipes(updated);
  };

  return (
    <RecipesContext.Provider
      value={{ recipes, addRecipe, deleteRecipe, updateRecipe }}
    >
      {children}
    </RecipesContext.Provider>
  );
}