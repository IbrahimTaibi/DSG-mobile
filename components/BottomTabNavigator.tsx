import { Tabs } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

// Global cart count state (you can replace this with your cart context/state management)
let globalCartCount = 0;
const cartUpdateListeners: ((count: number) => void)[] = [];

export const updateCartCount = (count: number) => {
  globalCartCount = count;
  cartUpdateListeners.forEach((listener) => listener(count));
};

export const addToCart = () => {
  updateCartCount(globalCartCount + 1);
};

export const removeFromCart = () => {
  updateCartCount(Math.max(0, globalCartCount - 1));
};

export default function BottomTabNavigator() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const [cartCount, setCartCount] = useState(globalCartCount);

  useEffect(() => {
    const updateListener = (count: number) => {
      setCartCount(count);
    };

    cartUpdateListeners.push(updateListener);

    return () => {
      const index = cartUpdateListeners.indexOf(updateListener);
      if (index > -1) {
        cartUpdateListeners.splice(index, 1);
      }
    };
  }, []);

  const CartIcon = ({ color }: { color: string }) => (
    <View style={styles.cartIconContainer}>
      <IconSymbol name="cart.fill" size={28} color={color} />
      {cartCount > 0 && (
        <View style={[styles.cartBadge, { backgroundColor: colors.tint }]}>
          <Text style={styles.cartBadgeText}>
            {cartCount > 99 ? "99+" : cartCount}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.tint,
        tabBarInactiveTintColor: colors.tabIconDefault,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.tabIconDefault,
          borderTopWidth: 1,
        },
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="products"
        options={{
          title: "Produits",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="cube.box.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Panier",
          tabBarIcon: ({ color }) => <CartIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: "Commandes",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="doc.text.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="person.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  cartIconContainer: {
    position: "relative",
  },
  cartBadge: {
    position: "absolute",
    top: -8,
    right: -12,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
});
