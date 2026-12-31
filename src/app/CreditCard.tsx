import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const CreditCard = () => {
  const nav = useRouter();

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [saveCard, setSaveCard] = useState(false);

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 19);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const handlePayment = () => {
    const digits = cardNumber.replace(/\s/g, "");

    if (!cardName || digits.length < 12 || !expiryDate || cvv.length < 3) {
      alert("Please enter valid card details.");
      return;
    }

    alert("Card details submitted!");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.back()}>
          <Ionicons name="arrow-back-circle-sharp" size={45} color="#0B8C7C" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Credit Card</Text>

        <View style={{ width: 45 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Card Preview */}
        <View style={styles.cardPreview}>
          <View style={styles.cardTop}>
            <Ionicons name="card" size={35} color="#FFEEC1" />
            <Text style={styles.cardBrand}>CREDIT CARD</Text>
          </View>

          <Text style={styles.previewNumber}>
            {cardNumber || "•••• •••• •••• ••••"}
          </Text>

          <View style={styles.cardBottom}>
            <View>
              <Text style={styles.cardLabel}>CARD HOLDER</Text>
              <Text style={styles.previewInfo}>{cardName || "YOUR NAME"}</Text>
            </View>

            <View>
              <Text style={styles.cardLabel}>EXPIRES</Text>
              <Text style={styles.previewInfo}>{expiryDate || "MM/YY"}</Text>
            </View>
          </View>
        </View>

        {/* Card Details */}
        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>Card Details</Text>

          <Text style={styles.inputLabel}>Cardholder Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Name on card"
            placeholderTextColor="#A5B8AE"
            value={cardName}
            onChangeText={setCardName}
            autoCapitalize="words"
          />

          <Text style={styles.inputLabel}>Card Number</Text>
          <TextInput
            style={styles.input}
            placeholder="1234 5678 9012 3456"
            placeholderTextColor="#A5B8AE"
            keyboardType="number-pad"
            value={cardNumber}
            onChangeText={(value) => setCardNumber(formatCardNumber(value))}
          />

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.inputLabel}>Expiry Date</Text>
              <TextInput
                style={styles.input}
                placeholder="MM/YY"
                placeholderTextColor="#A5B8AE"
                keyboardType="number-pad"
                maxLength={5}
                value={expiryDate}
                onChangeText={setExpiryDate}
              />
            </View>

            <View style={styles.halfInput}>
              <Text style={styles.inputLabel}>CVV</Text>
              <TextInput
                style={styles.input}
                placeholder="123"
                placeholderTextColor="#A5B8AE"
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry
                value={cvv}
                onChangeText={setCvv}
              />
            </View>
          </View>

          {/* Save Card */}
          <View style={styles.saveCardContainer}>
            <Text style={styles.saveCardText}>Save card for later</Text>
            <Switch
              value={saveCard}
              onValueChange={setSaveCard}
              trackColor={{
                false: "#47635B",
                true: "#0B8C7C",
              }}
              thumbColor="#FFEEC1"
            />
          </View>
        </View>

        {/* Security Info */}
        <View style={styles.securityInfo}>
          <Ionicons name="shield-checkmark-outline" size={25} color="#0B8C7C" />
          <Text style={styles.securityText}>
            Your payment information should be handled securely.
          </Text>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmButton} onPress={handlePayment}>
          <Text style={styles.confirmButtonText}>Confirm Payment</Text>
          <Ionicons name="lock-closed" size={20} color="#FFEEC1" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default CreditCard;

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

  cardPreview: {
    backgroundColor: "#0B5148",
    borderRadius: 20,
    padding: 22,
    height: 210,
    justifyContent: "space-between",
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#0B8C7C",
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardBrand: {
    color: "#FFEEC1",
    fontSize: 13,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  previewNumber: {
    color: "#FFEEC1",
    fontSize: 21,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cardLabel: {
    color: "#A5B8AE",
    fontSize: 10,
    marginBottom: 5,
  },

  previewInfo: {
    color: "#FFEEC1",
    fontSize: 14,
    fontWeight: "bold",
  },

  formContainer: {
    backgroundColor: "#032924",
    borderRadius: 15,
    padding: 18,
  },

  sectionTitle: {
    color: "#FFEEC1",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 20,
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
    fontSize: 15,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#0B8C7C",
  },

  row: {
    flexDirection: "row",
    gap: 12,
  },

  halfInput: {
    flex: 1,
  },

  saveCardContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 5,
  },

  saveCardText: {
    color: "#FFEEC1",
    fontSize: 15,
    fontWeight: "600",
  },

  securityInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 20,
    paddingHorizontal: 5,
  },

  securityText: {
    color: "#A5B8AE",
    fontSize: 13,
    flex: 1,
  },

  confirmButton: {
    backgroundColor: "#0B8C7C",
    borderRadius: 15,
    padding: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  confirmButtonText: {
    color: "#FFEEC1",
    fontSize: 19,
    fontWeight: "bold",
  },
});
