import Data from "@/res/data";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const ForYou = () => {
  const renderForYouBookCovers = () => {
    return Data.map((element, index) => {
      return (
        <View key={index}>
          <Image
            source={{ uri: element.image }}
            style={styles.forYouBookCovers}
          />
        </View>
      );
    });
  };

  return (
    <View>
      <View style={styles.forYouHeader}>
        <Text style={styles.forYouTitle}>For You</Text>
        <TouchableOpacity>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal={true}>{renderForYouBookCovers()}</ScrollView>
    </View>
  );
};

export default ForYou;

const styles = StyleSheet.create({
  forYouTitle: {
    color: "#FFEEC1",
    fontSize: 25,
  },

  forYouHeader: {
    marginHorizontal: "2%",
    marginTop: "10%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  viewAllText: {
    color: "#0B8C7C",
    textDecorationLine: "underline",
    fontSize: 18,
  },

  forYouBookCovers: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    marginTop: "10%",
  },
});
