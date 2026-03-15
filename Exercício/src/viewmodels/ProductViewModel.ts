import { useState } from "react";
import { Alert } from "react-native";
import { Product } from "../models/Product";
import { ProductService } from "../service/ProductService";

export function useProductViewModel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [text, setText] = useState("");

  const service = new ProductService();

  function addProduct() {
    const error = service.validateName(text, products);

    if (error) {
      Alert.alert("Atenção", error);
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: text.trim()
    };

    setProducts([...products, newProduct]);
    setText("");
  }

  function removeProduct(id: number) {
    setProducts(products.filter(product => product.id !== id));
  }

  function finishPurchase() {
    if (products.length === 0) {
      Alert.alert("Carrinho vazio", "Adicione produtos antes de finalizar a compra.");
      return;
    }
    
    Alert.alert(
      "Sucesso", 
      `Compra finalizada com ${products.length} itens!`,
      [{ text: "OK", onPress: () => setProducts([]) }] 
    );
  }

  return {
    products, text, setText, addProduct, removeProduct, finishPurchase
  };
}