import { Image, StyleSheet, Text, View } from "react-native";

const BookCard = (props: any) => {
  const { name, image, author, price, tags } = props;

  const renderTags = () => {
    return tags.map((element: { name: string }, index: number) => (
      <Text key={index} style={styles.tags}>
        {element.name}
      </Text>
    ));
  };

  return (
    <View style={styles.bookCardContainer}>
      <Image source={image} style={styles.image} />
      <View style={styles.bookDetailsContainer}>
        <Text style={styles.bookName}>{name}</Text>
        <Text style={styles.bookAuthor}>{author}</Text>
        <Text style={styles.bookPrice}>{price} $</Text>
        <View style={styles.tagsContainer}>{renderTags()}</View>
      </View>
    </View>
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
    justifyContent: "center",
  },

  bookName: {
    color: "#FFEEC1",
  },

  bookPrice: {
    color: "#FFEEC1",
  },

  bookAuthor: {
    color: "#0B8C7C",
  },

  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },

  tags: {
    backgroundColor: "#665230",
    color: "#FFEEC1",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    fontSize: 12,
  },
});
