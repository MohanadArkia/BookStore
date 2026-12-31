import BookCard from "@/components/BookCard";
import ForYou from "@/components/ForYou";
import Header from "@/components/Header";
import Sort from "@/components/Sort";
import Data from "@/res/data";
import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const index = () => {
  const [activeCategory, setActiveCategory] = useState("Best Seller");

  const sortedBooks = [...Data]
    .filter((book) => {
      if (activeCategory === "Coming Soon") {
        return book.comingSoon === true;
      }
      return book.comingSoon === false;
    })
    .sort((a, b) => {
      switch (activeCategory) {
        case "Best Seller":
          return b.sales - a.sales;

        case "Latest":
          return (
            new Date(b.releaseDate).getTime() -
            new Date(a.releaseDate).getTime()
          );

        case "Coming Soon":
          return (
            new Date(a.releaseDate).getTime() -
            new Date(b.releaseDate).getTime()
          );

        default:
          return 0;
      }
    });

  const renderBooks = () => {
    return (
      <View style={styles.bodyContainer}>
        <Sort onSortChange={setActiveCategory} />
        <FlatList
          data={sortedBooks}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => {
            return (
              <TouchableOpacity>
                <BookCard {...item} />
              </TouchableOpacity>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyUpcomingBooks}>
              <Text style={styles.emptyText}>No upcoming books</Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
        />
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Header />
      <ForYou />

      {renderBooks()}
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#04332D",
  },
  bodyContainer: {
    flex: 1,
    backgroundColor: "#032924",
    borderRadius: 60,
    marginTop: "10%",
  },
  emptyText: {
    color: "#FFEEC1",
    fontSize: 30,
  },
  emptyUpcomingBooks: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  listContent: {
    flexGrow: 1,
  },
});
