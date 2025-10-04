import { ThemedText } from "@/components/themed-text";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { addToCart } from "./BottomTabNavigator";

const { width } = Dimensions.get("window");

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  originalPrice: string;
  discount: string;
  image: string;
  rating: number;
  reviews: number;
  description: string;
}

interface ProductCardProps {
  product: Product;
  onPress?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export function ProductCard({
  product,
  onPress,
  onAddToCart,
}: ProductCardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  return (
    <TouchableOpacity
      style={[styles.productCard, { backgroundColor: colors.background }]}
      onPress={() => onPress?.(product)}>
      <View style={styles.productImageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.productImage}
          resizeMode="cover"
        />
        <View style={[styles.discountBadge, { backgroundColor: colors.tint }]}>
          <ThemedText style={styles.discountText}>
            {product.discount}
          </ThemedText>
        </View>
      </View>
      <View style={styles.productInfo}>
        <ThemedText style={styles.productCategory}>
          {product.category}
        </ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.productName}>
          {product.name}
        </ThemedText>
        <ThemedText style={styles.productDescription}>
          {product.description}
        </ThemedText>
        <View style={styles.productRating}>
          <IconSymbol name="star.fill" size={14} color="#FFD700" />
          <ThemedText style={styles.ratingText}>{product.rating}</ThemedText>
          <ThemedText style={styles.reviewsText}>
            ({product.reviews})
          </ThemedText>
        </View>
        <View style={styles.productPricing}>
          <ThemedText
            type="title"
            style={[styles.productPrice, { color: colors.tint }]}>
            {product.price}
          </ThemedText>
          <ThemedText style={styles.originalPrice}>
            {product.originalPrice}
          </ThemedText>
        </View>
        <TouchableOpacity
          style={[styles.addToCartButton, { backgroundColor: colors.tint }]}
          onPress={() => {
            addToCart();
            onAddToCart?.(product);
          }}>
          <IconSymbol name="plus" size={16} color="#fff" />
          <ThemedText style={styles.addToCartText}>
            Ajouter au Panier
          </ThemedText>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  productCard: {
    width: width * 0.7,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    overflow: "hidden",
  },
  productImageContainer: {
    height: 120,
    backgroundColor: "#f8f9fa",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  discountBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  productInfo: {
    padding: 16,
  },
  productCategory: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  productName: {
    fontSize: 16,
    marginBottom: 8,
    lineHeight: 20,
  },
  productDescription: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 8,
    lineHeight: 16,
  },
  productRating: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  ratingText: {
    fontSize: 12,
    marginLeft: 4,
    fontWeight: "600",
  },
  reviewsText: {
    fontSize: 12,
    opacity: 0.6,
    marginLeft: 4,
  },
  productPricing: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
  addToCartButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 8,
  },
  addToCartText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
});
