import Header from "@/components/Header";
import Tags from "@/components/Tags";
import AppContext from "@/store/AppContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useContext } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const BookInfo = () => {
  const params = useLocalSearchParams();

  const parsedTags = JSON.parse(params.tags as string);
  const nav = useRouter();
  const { cart, setCart } = useContext(AppContext);

  const onBuyPress = () => {
    addToCart();
    nav.push("/CheckOut");
  };

  const addToCart = () => {
    const cartItem = {
      name: params.name,
      image: params.image,
      author: params.author,
      price: Number(params.price),
      quantity: 1,
    };

    const existingBook = cart.some((item: any) => item.name === params.name);

    if (existingBook) {
      setCart((prevCart: any) =>
        prevCart.map((item: any) =>
          item.name === params.name
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart((prevCart: any) => [...prevCart, cartItem]);
    }
  };

  const goBack = () => {
    nav.back();
  };

  return (
    <View style={styles.bookInfoContainer}>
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
      <ScrollView>
        <Image source={params.image} style={styles.image} />
        <View style={styles.nameAndIconsContainer}>
          <Text style={styles.bookName}>{params.name}</Text>
          <TouchableOpacity>
            <MaterialCommunityIcons
              name="bookmark-plus"
              size={40}
              color="#0B8C7C"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.authorAndTagsContainer}>
          <View>
            <Text style={styles.bookAuthor}>{params.author}</Text>

            <Text style={styles.bookDescription}>{params.description}</Text>
            <Tags tags={parsedTags} />
          </View>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.addToCartBtn} onPress={addToCart}>
            <Text style={styles.addToCartTxt}>ADD TO CART</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buyBtn} onPress={onBuyPress}>
            <Text style={styles.buyBtnTxt}>BUY</Text>
            <Text style={styles.price}>INS. {params.price}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default BookInfo;

const styles = StyleSheet.create({
  bookInfoContainer: {
    flex: 1,
    backgroundColor: "#04332D",
  },
  tags: {
    backgroundColor: "#665230",
    color: "#FFEEC1",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    fontSize: 15,
  },
  image: {
    width: "60%",
    height: 350,
    resizeMode: "contain",
    alignSelf: "center",
    marginTop: 10,
  },
  authorAndTagsContainer: {
    width: "90%",
    alignItems: "flex-start",
    marginTop: 15,
  },
  bookName: {
    color: "#FFEEC1",
    fontSize: 30,
    fontWeight: "bold",
    flex: 1,
    marginRight: 10,
  },
  bookAuthor: {
    color: "#0B8C7C",
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
  },
  nameAndIconsContainer: {
    width: "90%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bookDescription: {
    color: "#FFEEC1",
    fontSize: 16,
    lineHeight: 26,
    marginBottom: 20,
    letterSpacing: 0.3,
  },
  footer: {
    width: "100%",
    minHeight: 110,
    backgroundColor: "#032924",
    alignItems: "center",
    justifyContent: "center",
  },

  addToCartBtn: {
    backgroundColor: "#032924",
    borderWidth: 1,
    borderColor: "#FFEEC1",
    padding: 20,
    width: "40%",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonsContainer: {
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    flexDirection: "row",
    paddingVertical: 15,
  },
  addToCartTxt: {
    color: "#FFEEC1",
    fontWeight: "400",
    fontSize: 25,
  },
  buyBtn: {
    backgroundColor: "#FFEEC1",
    borderWidth: 1,
    padding: 20,
    width: "40%",
    borderRadius: 10,
    justifyContent: "space-around",
    flexDirection: "row",
    alignItems: "center",
  },
  buyBtnTxt: {
    color: "#032924",
    fontWeight: "400",
    fontSize: 25,
  },
  price: {
    color: "#032924",
    fontWeight: "bold",
    fontSize: 25,
  },
  goBack: {
    marginHorizontal: "5%",
  },

  scrollView: {
    flex: 1,
    width: "100%",
  },

  scrollContent: {
    alignItems: "center",
    paddingBottom: 20,
  },
});
