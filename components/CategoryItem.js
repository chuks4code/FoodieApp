import { View, Text, Image, StyleSheet } from 'react-native';


export default function CategoryItem({ item, selected }) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: item.image }}
        style={[
          styles.image,
          selected && styles.selectedImage,
        ]}
      />
      <Text style={styles.text}>{item.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: 15,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  selectedImage: {
    borderWidth: 3,
    borderColor: 'green',
  },
  text: {
    fontSize: 12,
    marginTop: 5,
  },
});