import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';

export default function DetailsScreen({ route, navigation }) {
  const { recipe } = route.params;
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);
  const favorite = isFavorite(recipe.id);

  return (
    <ScrollView style={styles.container}>
      
      {/* IMAGE SECTION */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: recipe.image }} style={styles.image} />

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={{ fontWeight: 'bold' }}>← Back</Text>
        </TouchableOpacity>

        {/* Heart Icon */}
          <TouchableOpacity
             style={styles.heart}
            onPress={() => toggleFavorite(recipe)}
>
            <Text style={{ fontSize: 18 }}>
            {favorite ? '❤️' : '🤍'}
            </Text>
        </TouchableOpacity>
      </View>

      {/* TITLE */}
      <Text style={styles.title}>{recipe.title}</Text>

      {/* CATEGORY */}
      <Text style={styles.category}>Beef | British</Text>

      {/* INFO CARDS */}
      <View style={styles.infoRow}>
        <View style={styles.infoBox}>
          <Text>⏱</Text>
          <Text>35 Mins</Text>
        </View>

        <View style={styles.infoBox}>
          <Text>👥</Text>
          <Text>03 Servings</Text>
        </View>

        <View style={styles.infoBox}>
          <Text>🔥</Text>
          <Text>103 Cal</Text>
        </View>

        <View style={styles.infoBox}>
          <Text>📊</Text>
          <Text>Medium</Text>
        </View>
      </View>

      {/* INGREDIENTS */}
      <Text style={styles.section}>Ingredients</Text>

      {recipe.ingredients.map((item, index) => (
        <View key={index} style={styles.ingredientBox}>
          <Text style={styles.dot}>●</Text>
          <Text>{item}</Text>
        </View>
      ))}

      {/* STEPS */}
      <Text style={styles.section}>Steps</Text>

      {recipe.steps.map((step, index) => (
        <Text key={index} style={styles.step}>
          {index + 1}. {step}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
  },

  imageContainer: {
    position: 'relative',
  },

  image: {
    width: '100%',
    height: 220,
    borderRadius: 20,
  },

  backBtn: {
    position: 'absolute',
    top: 15,
    left: 15,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  heart: {
    position: 'absolute',
    top: 15,
    right: 15,
    fontSize: 18,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
  },

  category: {
    textAlign: 'center',
    color: 'gray',
    marginBottom: 15,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  infoBox: {
    backgroundColor: '#f2f2f2',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    width: '23%',
  },

  section: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  ingredientBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f7efd9',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  dot: {
    color: '#f4b400',
    marginRight: 10,
  },

  step: {
    marginBottom: 8,
  },
});