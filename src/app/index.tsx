import ForYou from "@/components/ForYou";
import Header from "@/components/Header";
import { StyleSheet, View } from "react-native";

const index = () => {
  return (
    <View style={styles.container}>
      <Header />
      <ForYou />
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#04332D",
  },
});
