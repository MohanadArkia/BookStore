import { StyleSheet, Text, View } from "react-native";

const Tags = (props: any) => {
  const { tags } = props;

  return (
    <View style={styles.tagsContainer}>
      {tags.map((tag: { name: string }, index: number) => (
        <Text key={index} style={styles.tags}>
          {tag.name}
        </Text>
      ))}
    </View>
  );
};

export default Tags;

const styles = StyleSheet.create({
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
    fontSize: 15,
  },
});
