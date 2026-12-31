import AppContext from "@/store/AppContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const CheckOut = () => {
  const nav = useRouter();

  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const { cart } = useContext(AppContext);

  const totalPrice = cart.reduce((total: number, item: any) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.back()}>
          <Ionicons name="arrow-back-circle-sharp" size={45} color="#0B8C7C" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Checkout</Text>

        <View style={{ width: 45 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Shipping Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipping Information</Text>

          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#A5B8AE"
            value={fullName}
            onChangeText={setFullName}
          />

          <Text style={styles.inputLabel}>Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your address"
            placeholderTextColor="#A5B8AE"
            value={address}
            onChangeText={setAddress}
          />

          <Text style={styles.inputLabel}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            placeholderTextColor="#A5B8AE"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>

          <TouchableOpacity
            style={styles.paymentOption}
            onPress={() => setPaymentMethod("Cash")}
          >
            <Ionicons name="cash-outline" size={25} color="#FFEEC1" />
            <Text style={styles.paymentText}>Cash on Delivery</Text>
            <Ionicons
              name={
                paymentMethod === "Cash"
                  ? "radio-button-on"
                  : "radio-button-off"
              }
              size={22}
              color="#0B8C7C"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.paymentOption}
            onPress={() => nav.push("/CreditCard")}
          >
            <Ionicons name="card-outline" size={25} color="#FFEEC1" />
            <Text style={styles.paymentText}>Credit Card</Text>
            <Ionicons
              name={
                paymentMethod === "Card"
                  ? "radio-button-on"
                  : "radio-button-off"
              }
              size={22}
              color="#0B8C7C"
            />
          </TouchableOpacity>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Subtotal</Text>
            <Text style={styles.summaryText}>{totalPrice}₪</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Shipping</Text>
            <Text style={styles.summaryText}>Free</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalText}>{totalPrice}₪</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.orderButton}
          onPress={() => {
            if (!fullName || !address || !phone) {
              alert("Please fill in all shipping details.");
              return;
            }

            alert("Order details are ready!");
          }}
        >
          <Text style={styles.orderButtonText}>Place Order</Text>
          <Ionicons name="arrow-forward" size={22} color="#FFEEC1" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default CheckOut;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#04332D",
  },

  header: {
    height: 90,
    paddingHorizontal: "5%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#032924",
  },

  headerTitle: {
    color: "#FFEEC1",
    fontSize: 25,
    fontWeight: "bold",
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

  section: {
    backgroundColor: "#032924",
    borderRadius: 15,
    padding: 18,
    marginBottom: 20,
  },

  sectionTitle: {
    color: "#FFEEC1",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 18,
  },

  inputLabel: {
    color: "#FFEEC1",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#04332D",
    borderRadius: 10,
    padding: 14,
    color: "#FFEEC1",
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#0B8C7C",
  },

  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#0B5148",
    gap: 12,
  },

  paymentText: {
    color: "#FFEEC1",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },

  summaryText: {
    color: "#FFEEC1",
    fontSize: 16,
  },

  divider: {
    height: 2,
    backgroundColor: "#0B8C7C",
    marginVertical: 12,
  },

  totalText: {
    color: "#FFEEC1",
    fontSize: 21,
    fontWeight: "bold",
  },

  orderButton: {
    backgroundColor: "#0B8C7C",
    borderRadius: 15,
    padding: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    marginTop: 5,
  },

  orderButtonText: {
    color: "#FFEEC1",
    fontSize: 19,
    fontWeight: "bold",
  },
});
