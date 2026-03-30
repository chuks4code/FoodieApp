import { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Image,
} from 'react-native';

import { RecipesContext } from '../context/RecipesContext';

export default function AddRecipeScreen({ navigation, route }) {
  const { addRecipe, updateRecipe } = useContext(RecipesContext);

  const mode = route?.params?.mode;
  const existingRecipe = route?.params?.recipe;

  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState('');

  // 🔥 PREFILL WHEN EDITING
  useEffect(() => {
    if (mode === 'edit' && existingRecipe) {
      setTitle(existingRecipe.title);
      setImage(existingRecipe.image);
      setIngredients(existingRecipe.ingredients.join(','));
      setSteps(existingRecipe.steps.join(','));
    }
  }, []);

  // 🔥 SAVE FUNCTION
  const handleSave = () => {
    if (!title || !image || !ingredients || !steps) {
    alert('Please fill all fields!');
    return;
  }

    const newRecipe = {
      id: existingRecipe?.id || Date.now().toString(),
      title,
      image,
      ingredients: ingredients.split(','),
      steps: steps.split(','),
      time: '20 mins',
      servings: '2',
      calories: '200 cal',
      difficulty: 'Easy',
    };

    if (mode === 'edit') {
      updateRecipe(newRecipe);
    } else {
      addRecipe(newRecipe);
    }

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {mode === 'edit' ? 'Edit Recipe' : 'Add New Recipe'}
      </Text>

      <TextInput
        placeholder="Recipe Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
        style={styles.input}
      />

      {image ? (
        <Image source={{ uri: image }} style={styles.imagePreview} />
      ) : null}

      <TextInput
        placeholder="Ingredients (comma separated)"
        value={ingredients}
        onChangeText={setIngredients}
        style={styles.input}
      />

      <TextInput
        placeholder="Steps (comma separated)"
        value={steps}
        onChangeText={setSteps}
        style={styles.input}
      />

      <Button title="Save Recipe" onPress={handleSave} />

      <View style={{ marginTop: 10 }}>
        <Button title="Back to Home" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
  imagePreview: {
    width: '100%',
    height: 150,
    marginBottom: 10,
    borderRadius: 10,
  },
});