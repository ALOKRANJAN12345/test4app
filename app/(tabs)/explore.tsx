
        import React, { useState } from "react";
       import { View, Text, StyleSheet, TouchableOpacity, FlatList, SafeAreaView } from "react-native";

        const CartScreen = () => {
         const [cartItems, setCartItems] = useState([
           { id: "1", name: "Item name", price: 750, quantity: 1 },
            { id: "2", name: "Item name", price: 750, quantity: 1 },
             { id: "3", name: "Item name", price: 750, quantity: 1 },
          ]);

          const handleIncrease = (id) => {
          setCartItems((prev) =>
            prev.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity + 1 } : item
           )
          );
         };

          const handleDecrease = (id) => {
            setCartItems((prev) =>
           prev.map((item) =>
             item.id === id && item.quantity > 1
                ? { ...item, quantity: item.quantity - 1 }
               : item
            )
          );
          };

        const total = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
           0
          );

           const renderItem = ({ item }) => (
            <View style={styles.itemContainer}>
             <View style={styles.imagePlaceholder} />
               <View style={styles.itemDetails}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>${item.price}</Text>
                <View style={styles.quantityContainer}>
                 <TouchableOpacity
                  style={styles.qtyButton}
                   onPress={() => handleDecrease(item.id)}
                  >
                    <Text style={styles.qtyText}>-</Text>
                 </TouchableOpacity>
                 <Text style={styles.qtyCount}>{item.quantity}</Text>
                   <TouchableOpacity
            style={styles.qtyButton}
                onPress={() => handleIncrease(item.id)}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My cart</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalAmount}>${total}</Text>
      </View>

      <TouchableOpacity style={styles.payButton}>
        <Text style={styles.payText}>PAY NOW</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1221", // dark navy background
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 20,
    marginBottom: 20,
    textAlign: "center",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E2636",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  imagePlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: "#2E3A59",
    borderRadius: 8,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 15,
  },
  itemName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  itemPrice: {
    color: "#aaa",
    marginTop: 4,
    marginBottom: 8,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyButton: {
    backgroundColor: "#2E3A59",
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  qtyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  qtyCount: {
    color: "#fff",
    marginHorizontal: 10,
    fontSize: 16,
  },
  totalContainer: {
    backgroundColor: "#1E2636",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderRadius: 10,
    position: "absolute",
    bottom: 80,
    left: 20,
    right: 20,
  },
  totalText: {
    color: "#aaa",
    fontSize: 16,
  },
  totalAmount: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  payButton: {
    backgroundColor: "#007BFF",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
  payText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
