import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { useState } from 'react';
import { RECIPES } from '../data/dummyData';
import { CATEGORIES } from '../data/categories';
import RecipeCard from '../components/RecipeCard';
import CategoryItem from '../components/CategoryItem';

export default function HomeScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <FlatList
      data={RECIPES}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: 'space-between' }}

      ListHeaderComponent={
        <>
          {/* HEADER */}
          <View style={styles.header}>
            <Image
              source={{
                uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
              }}
              style={styles.avatar}
            />
            <Text style={styles.hello}>Hello, User!</Text>
          </View>

          {/* TITLE */}
          <Text style={styles.title}>
            Make your own food,{"\n"}
            stay at <Text style={styles.highlight}>home</Text>
          </Text>

          {/* CATEGORIES (THIS ScrollView is OK ✅) */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {CATEGORIES.map((item) => (
                            <TouchableOpacity
                key={item.id}
                onPress={() => {
                    setSelectedCategory(item.id);

                    if (item.title === 'My Food') {
                    navigation.navigate('MyFood');
                    }

                    if (item.title === 'Favorites') {
                    navigation.navigate('Favorites');
                    }
                }}
                >
                <CategoryItem
                  item={item}
                  selected={selectedCategory === item.id}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.recipeTitle}>Recipes</Text>
        </>
      }

      renderItem={({ item }) => (
        <View style={{ width: '48%' }}>
          <RecipeCard
            recipe={item}
            onPress={() =>
              navigation.navigate('Details', { recipe: item })
            }
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 15,
    paddingHorizontal: 15,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },

  hello: {
    backgroundColor: '#eee',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    paddingHorizontal: 15,
  },

  highlight: {
    color: 'orange',
  },

  recipeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    paddingHorizontal: 15,
  },
});