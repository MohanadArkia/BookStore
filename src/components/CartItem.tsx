import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

const CartItem = (props: any) => {
  const { name, image, price, quantity } = props;

  return (
    <View style={styles.cartItemContainer}>
      <View style={styles.mainContent}>
        <Image source={image} style={styles.cartImg} />

        <View style={styles.itemInfo}>
          <Text style={styles.cartItemName}>{name}</Text>
          <Text style={styles.cartItemPrice}>Price: {price}₪</Text>
          <Text style={styles.cartItemQuantity}>Quantity: {quantity}</Text>
        </View>
      </View>

      <View style={styles.divider} />
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  cartItemContainer: {
    width: "90%",
    minHeight: 160,
    padding: 12,
    marginVertical: 10,
    borderRadius: 15,
  },

  cartImg: {
    width: 115,
    height: 140,
    resizeMode: "contain",
    marginRight: 18,
  },
  itemInfo: {
    flex: 1,
    justifyContent: "center",
    gap: 12,
  },

  cartItemName: {
    color: "#FFEEC1",
    fontSize: 19,
    fontWeight: "700",
    lineHeight: 26,
    marginBottom: 8,
  },

  cartItemPrice: {
    color: "#FFEEC1",
    fontSize: 18,
    fontWeight: "600",
  },

  cartItemQuantity: {
    color: "#FFEEC1",
    fontSize: 16,
    fontWeight: "600",
  },

  mainContent: {
    flexDirection: "row",
    alignItems: "center",
  },

  divider: {
    width: "100%",
    height: 4,
    backgroundColor: "#032924",
    marginTop: 10,
  },
});
