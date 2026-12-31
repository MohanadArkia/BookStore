import CartItem from "@/components/CartItem";
import Header from "@/components/Header";
import AppContext from "@/store/AppContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Cart = () => {
  const nav = useRouter();
  const { cart, setCart } = useContext(AppContext);

  const totalPrice = cart.reduce((total: number, item: any) => {
    return total + item.price * item.quantity;
  }, 0);

  const goToCheckout = () => {
    nav.push("/CheckOut");
  };

  const renderEmptyCart = () => {
    if (cart.length == 0) {
      return (
        <View style={styles.emptyCartContainer}>
          <Text style={styles.cartEmptyTxt}>Cart is empty</Text>
        </View>
      );
    }
  };

  const renderCartItems = () => {
    return cart.map((element: any, index: number) => {
      return (
        <View key={index}>
          <CartItem {...element} />
        </View>
      );
    });
  };
  const goBack = () => {
    nav.back();
  };

  return (
    <View style={styles.container}>
      <Header
        icon={
          <TouchableOpacity style={styles.goBack} onPress={goBack}>
            <Ionicons
              name="arrow-back-circle-sharp"
              size={50}
              color="#0B8C7C"
            />
          </TouchableOpacity>
        }
      />
      {cart == 0 ? renderEmptyCart() : renderCartItems()}
      {cart != 0 ? (
        <View style={styles.footer}>
          <Text style={styles.totalText}>Total: {totalPrice}₪</Text>
          <TouchableOpacity style={styles.checkOutBtn} onPress={goToCheckout}>
            <Text style={styles.checkOutTxt}>Checkout</Text>
          </TouchableOpacity>
        </View>
      ) : (
        []
      )}
    </View>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#04332D",
  },
  goBack: {
    marginHorizontal: "5%",
  },
  footer: {
    position: "absolute",
    backgroundColor: "#032924",
    width: "100%",
    height: "15%",
    bottom: 0,
    alignItems: "center",
  },
  totalText: {
    color: "#FFEEC1",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 25,
  },
  checkOutBtn: {
    backgroundColor: "#FFEEC1",
    width: "50%",
    height: "30%",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  checkOutTxt: {
    color: "#032924",
    fontSize: 30,
    fontWeight: "bold",
  },
  emptyCartContainer: {
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  cartEmptyTxt: {
    fontSize: 50,
    color: "#FFEEC1",
    fontWeight: "bold",
  },
});
