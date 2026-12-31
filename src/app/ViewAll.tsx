import Header from "@/components/Header";
import Data from "@/res/data";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const ViewAll = () => {
  const nav = useRouter();

  const goBack = () => {
    nav.back();
  };

  const renderAllForYouBooks = () => {
    return Data.filter((element) => element.forYou).map((element, index) => {
      return (
        <View key={index}>
          <Image source={element.image} style={styles.viewAllBookCovers} />
        </View>
      );
    });
  };

  return (
    <View style={styles.viewAllContainer}>
      <Header />
      <View style={styles.viewAllHeader}>
        <TouchableOpacity style={styles.goBack} onPress={goBack}>
          <Ionicons name="arrow-back-circle-sharp" size={50} color="#FFEEC1" />
        </TouchableOpacity>
        <Text style={styles.viewAllTitle}>View All</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {renderAllForYouBooks()}
      </ScrollView>
    </View>
  );
};

export default ViewAll;

const styles = StyleSheet.create({
  viewAllContainer: {
    flex: 1,
    backgroundColor: "#04332D",
  },

  viewAllBookCovers: {
    width: 195,
    height: 195,
    resizeMode: "contain",
    marginTop: "10%",
  },

  scrollViewContent: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
  },
  goBack: {
    marginHorizontal: "5%",
  },
  viewAllTitle: {
    color: "#FFEEC1",
    fontSize: 30,
  },
  viewAllHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: "5%",
  },
});
