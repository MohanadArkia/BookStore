import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Sort = (props: any) => {
  const { onSortChange } = props;
  const [activeCategory, setActiveCategory] = useState("Best Seller");

  const selectCategory = (name: string) => {
    setActiveCategory(name);
    onSortChange(name);
  };

  return (
    <View style={styles.sortContainer}>
      <TouchableOpacity onPress={() => selectCategory("Best Seller")}>
        <Text
          style={[
            styles.sortText,
            activeCategory === "Best Seller" && styles.activeSortText,
          ]}
        >
          Best Sellers
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => selectCategory("Latest")}>
        <Text
          style={[
            styles.sortText,
            activeCategory === "Latest" && styles.activeSortText,
          ]}
        >
          Latest
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => selectCategory("Coming Soon")}>
        <Text
          style={[
            styles.sortText,
            activeCategory === "Coming Soon" && styles.activeSortText,
          ]}
        >
          Coming Soon
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Sort;

const styles = StyleSheet.create({
  sortContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: "10%",
  },

  sortText: {
    color: "#0B8C7C",
    fontSize: 25,
  },

  activeSortText: {
    color: "#FFEEC1",
    fontWeight: "bold",
  },
});
