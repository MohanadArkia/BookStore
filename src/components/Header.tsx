import AppContext from "@/store/AppContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Header = (props: any) => {
  const { icon } = props;
  const nav = useRouter();
  const { cart } = useContext(AppContext);

  const goToCart = () => {
    nav.push("/Cart");
  };

  const checkIfItemInCart = () => {
    if (cart.length > 0) {
      return <View style={styles.itemInCart} />;
    }
  };

  return (
    <View style={styles.headerContainer}>
      <View style={styles.logoAndNameContainer}>
        <View style={styles.groupingLogoAndName}>
          <View style={styles.boxLogo}>
            {icon || <Ionicons name="bookmark" size={40} color="#04332D" />}
          </View>
          <View style={styles.logoTextContainer}>
            <Text style={styles.storeName}>Mohanad</Text>
            <Text style={styles.bookStoreText}>BOOK STORE</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.cart} onPress={goToCart}>
          <MaterialIcons name="shopping-cart" size={40} color="#0B8C7C" />
          {checkIfItemInCart()}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "#04332D",
    width: "100%",
    height: "7%",
    justifyContent: "center",
  },

  boxLogo: {
    width: 60,
    height: 60,
    backgroundColor: "#FFEEC1",
    borderRadius: 10,
    marginLeft: "5%",
    alignItems: "flex-end",
    justifyContent: "center",
  },

  logoAndNameContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logoTextContainer: {
    justifyContent: "center",
    marginLeft: "3%",
  },
  storeName: {
    color: "#FFEEC1",
    fontSize: 30,
  },
  bookStoreText: {
    color: "#FFEEC1",
    fontSize: 17,
    letterSpacing: 3,
  },

  groupingLogoAndName: {
    flexDirection: "row",
  },

  cart: {
    marginRight: "2%",
    flexDirection: "row",
  },
  itemInCart: {
    width: 10,
    height: 10,
    borderRadius: 90,
    backgroundColor: "#FFEEC1",
  },
});
