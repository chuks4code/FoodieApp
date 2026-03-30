import { View, Text, FlatList, StyleSheet, Button,Image,TouchableOpacity, } from 'react-native';
import { useContext } from 'react';
import { RecipesContext } from '../context/RecipesContext';
import RecipeCard from '../components/RecipeCard';

export default function MyFoodScreen({ navigation }) {
  const { recipes, deleteRecipe } = useContext(RecipesContext);

  return (
    <View style={styles.container}>
      <Button title="Back to Home" onPress={() => navigation.goBack()} />

      <View style={{ marginVertical: 10 }}>
        <Button
          title="Add New Recipe"
          onPress={() =>
            navigation.navigate('AddRecipe', { mode: 'add' })
          }
        />
      </View>

      {recipes.length === 0 ? (
        <Text>No recipes added yet.</Text>
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id}
         renderItem={({ item }) => (
            <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />

                <Text style={styles.title}>{item.title}</Text>

                {/* SHOW DATA 👇 */}
                <Text style={styles.text}>{item.ingredients}</Text>
                <Text style={styles.text}>{item.steps}</Text>

                {/* BUTTONS */}
                <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() =>
                    navigation.navigate('AddRecipe', {
                        mode: 'edit',
                        recipe: item,
                    })
                    }
                >
                    <Text style={styles.btnText}>EDIT</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.deleteBtn}
                    onPress={() => deleteRecipe(item.id)}
                >
                    <Text style={styles.btnText}>DELETE</Text>
                </TouchableOpacity>
                </View>
            </View>
            )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },card: {
  backgroundColor: '#fff',
  borderRadius: 10,
  padding: 10,
  marginBottom: 15,
  elevation: 3,
},

image: {
  width: '100%',
  height: 150,
  borderRadius: 10,
},

title: {
  fontSize: 18,
  fontWeight: 'bold',
  marginTop: 10,
},

text: {
  fontSize: 12,
  color: '#555',
  marginTop: 5,
},

actions: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 10,
},

editBtn: {
  backgroundColor: '#4CAF50',
  padding: 10,
  borderRadius: 5,
  flex: 1,
  marginRight: 5,
  alignItems: 'center',
},

deleteBtn: {
  backgroundColor: '#f44336',
  padding: 10,
  borderRadius: 5,
  flex: 1,
  marginLeft: 5,
  alignItems: 'center',
},

btnText: {
  color: '#fff',
  fontWeight: 'bold',
},
});