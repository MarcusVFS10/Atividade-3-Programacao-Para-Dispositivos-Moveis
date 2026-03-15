import { View, Text, StyleSheet } from "react-native";
import { Product } from "../models/Product";
import CustomButton from "./CustomButton";

interface Props {
  product: Product;
  onRemove: (id: number) => void;
}

export default function ProductItem({ product, onRemove }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{product.name}</Text>
      <CustomButton 
        title="X" 
        variant="danger" 
        onPress={() => onRemove(product.id)}
        style={styles.deleteBtn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    elevation: 1,
  },
  name: {
    fontSize: 18,
    color: "#333",
    flex: 1,
  },
  deleteBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  }
});