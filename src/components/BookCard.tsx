import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Tags from "./Tags";

const BookCard = (props: any) => {
  const { name, image, author, description, price, tags } = props;
  const nav = useRouter();

  const goToBookInfo = () => {
    nav.push({
      pathname: "/BookInfo",
      params: { ...props, tags: JSON.stringify(tags) },
    });
  };

  return (
    <TouchableOpacity style={styles.bookCardContainer} onPress={goToBookInfo}>
      <Image source={image} style={styles.image} />
      <View style={styles.bookDetailsContainer}>
        <View>
          <Text style={styles.bookName}>{name}</Text>
          <Text style={styles.bookAuthor}>{author}</Text>
        </View>
        <View>
          <Text style={styles.bookPrice}>{price}$</Text>
          <Tags tags={tags} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default BookCard;

const styles = StyleSheet.create({
  bookCardContainer: {
    flexDirection: "row",
    marginVertical: "5%",
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  bookDetailsContainer: {
    justifyContent: "space-evenly",
  },

  bookName: {
    color: "#FFEEC1",
    marginBottom: "2%",
    fontSize: 20,
    width: "90%",
    flexWrap: "wrap",
  },

  bookPrice: {
    color: "#FFEEC1",
    fontSize: 20,
  },

  bookAuthor: {
    color: "#0B8C7C",
    fontSize: 18,
  },
});
