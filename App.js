import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppNavigator from './navigation/AppNavigator';
import { FavoritesProvider } from './context/FavoritesContext';
import { RecipesProvider } from './context/RecipesContext';

export default function App() {
   return (
    <RecipesProvider>
      <FavoritesProvider>
        <AppNavigator />
      </FavoritesProvider>
    </RecipesProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
