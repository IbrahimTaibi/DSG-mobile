import { ProductCard } from "@/components/ProductCard";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const featuredProducts = [
    {
      id: 1,
      name: "Légumes Bio Frais",
      category: "Produits",
      price: "75 DT",
      originalPrice: "99 DT",
      discount: "24% RÉDUC",
      image:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop&crop=center",
      rating: 4.8,
      reviews: 124,
      description: "Légumes bio frais livrés quotidiennement",
    },
    {
      id: 2,
      name: "Sélection Laitière Premium",
      category: "Laitiers",
      price: "55 DT",
      originalPrice: "69 DT",
      discount: "20% RÉDUC",
      image:
        "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop&crop=center",
      rating: 4.9,
      reviews: 89,
      description: "Produits laitiers de haute qualité des fermes locales",
    },
    {
      id: 3,
      name: "Collection Pain Artisanal",
      category: "Boulangerie",
      price: "48 DT",
      originalPrice: "60 DT",
      discount: "20% RÉDUC",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center",
      rating: 4.7,
      reviews: 156,
      description: "Pains artisanaux et pâtisseries fraîchement cuits",
    },
    {
      id: 4,
      name: "Sélection Viande Gourmet",
      category: "Viande",
      price: "138 DT",
      originalPrice: "177 DT",
      discount: "22% RÉDUC",
      image:
        "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop&crop=center",
      rating: 4.9,
      reviews: 67,
      description: "Coupures premium de viande et volaille",
    },
  ];

  const quickActions = [
    {
      title: "Parcourir Produits",
      icon: "cube.box.fill",
      description: "Explorer notre catalogue complet",
    },
    {
      title: "Nouvelle Commande",
      icon: "plus.circle.fill",
      description: "Créer une nouvelle commande",
    },
    {
      title: "Suivre Commandes",
      icon: "truck.box.fill",
      description: "Suivre vos livraisons",
    },
    {
      title: "Mon Compte",
      icon: "person.circle.fill",
      description: "Gérer votre profil",
    },
  ];

  const stats = [
    { number: "1,247", label: "Produits Disponibles", icon: "cube.box.fill" },
    { number: "12", label: "Commandes Actives", icon: "truck.box.fill" },
    { number: "98%", label: "Satisfaction Client", icon: "star.fill" },
    { number: "24/7", label: "Support Disponible", icon: "headphones" },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <ThemedView
        style={[styles.heroSection, { backgroundColor: colors.tint }]}>
        <View style={styles.heroContent}>
          <ThemedText style={styles.heroTitle}>Bienvenue chez DSG</ThemedText>
          <ThemedText style={styles.heroSubtitle}>
            Votre partenaire de confiance pour des produits alimentaires de gros
            premium à des prix imbattables
          </ThemedText>
          <TouchableOpacity style={styles.ctaButton}>
            <ThemedText style={styles.ctaButtonText}>
              Commencer les Achats
            </ThemedText>
            <IconSymbol name="arrow.right.circle.fill" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.heroStats}>
          <View style={styles.heroStat}>
            <ThemedText style={styles.heroStatNumber}>500+</ThemedText>
            <ThemedText style={styles.heroStatLabel}>
              Clients Satisfaits
            </ThemedText>
          </View>
          <View style={styles.heroStat}>
            <ThemedText style={styles.heroStatNumber}>10+</ThemedText>
            <ThemedText style={styles.heroStatLabel}>
              Années d'Expérience
            </ThemedText>
          </View>
        </View>
      </ThemedView>

      {/* Quick Actions */}
      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="title" style={styles.sectionTitle}>
            Actions Rapides
          </ThemedText>
          <TouchableOpacity>
            <ThemedText style={[styles.seeAllText, { color: colors.tint }]}>
              Voir Tout
            </ThemedText>
          </TouchableOpacity>
        </View>
        <View style={styles.actionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.actionCard,
                { backgroundColor: colors.background },
              ]}
              onPress={() => console.log(`${action.title} pressed`)}>
              <View
                style={[
                  styles.actionIconContainer,
                  { backgroundColor: colors.tint + "15" },
                ]}>
                <IconSymbol name={action.icon} size={24} color={colors.tint} />
              </View>
              <ThemedText type="defaultSemiBold" style={styles.actionTitle}>
                {action.title}
              </ThemedText>
              <ThemedText style={styles.actionDescription}>
                {action.description}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedView>

      {/* Featured Products */}
      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="title" style={styles.sectionTitle}>
            Produits Vedettes
          </ThemedText>
          <TouchableOpacity>
            <ThemedText style={[styles.seeAllText, { color: colors.tint }]}>
              Voir Tout
            </ThemedText>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.productsScroll}
          contentContainerStyle={styles.productsContainer}>
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={(product) =>
                console.log(`Product ${product.id} pressed`)
              }
              onAddToCart={(product) =>
                console.log(`Add to cart: ${product.name}`)
              }
            />
          ))}
        </ScrollView>
      </ThemedView>

      {/* Stats Section */}
      <ThemedView style={styles.section}>
        <ThemedText type="title" style={styles.sectionTitle}>
          Pourquoi Choisir DSG Grossiste ?
        </ThemedText>
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View
              key={index}
              style={[styles.statCard, { backgroundColor: colors.background }]}>
              <View
                style={[
                  styles.statIconContainer,
                  { backgroundColor: colors.tint + "15" },
                ]}>
                <IconSymbol name={stat.icon} size={24} color={colors.tint} />
              </View>
              <ThemedText
                type="title"
                style={[styles.statNumber, { color: colors.tint }]}>
                {stat.number}
              </ThemedText>
              <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>

      {/* Newsletter Section */}
      <ThemedView
        style={[
          styles.newsletterSection,
          { backgroundColor: colors.tint + "10" },
        ]}>
        <ThemedText type="title" style={styles.newsletterTitle}>
          Restez Informé
        </ThemedText>
        <ThemedText style={styles.newsletterSubtitle}>
          Recevez les dernières offres et annonces de nouveaux produits
          directement dans votre boîte mail
        </ThemedText>
        <View style={styles.newsletterForm}>
          <View
            style={[styles.emailInput, { backgroundColor: colors.background }]}>
            <IconSymbol name="envelope" size={20} color={colors.icon} />
            <ThemedText style={styles.emailPlaceholder}>
              Entrez votre adresse email
            </ThemedText>
          </View>
          <TouchableOpacity
            style={[styles.subscribeButton, { backgroundColor: colors.tint }]}>
            <ThemedText style={styles.subscribeButtonText}>
              S'abonner
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  // Hero Section
  heroSection: {
    padding: 24,
    paddingTop: 80,
    paddingBottom: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heroContent: {
    alignItems: "center",
    marginBottom: 24,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    opacity: 0.9,
    marginBottom: 24,
    lineHeight: 22,
  },
  ctaButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  ctaButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
  heroStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 16,
  },
  heroStat: {
    alignItems: "center",
  },
  heroStatNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  heroStatLabel: {
    fontSize: 12,
    color: "#fff",
    opacity: 0.8,
    marginTop: 4,
  },

  // Section Styles
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "600",
  },

  // Quick Actions
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  actionCard: {
    flex: 1,
    minWidth: "45%",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  actionTitle: {
    marginBottom: 8,
    textAlign: "center",
    fontSize: 14,
  },
  actionDescription: {
    textAlign: "center",
    fontSize: 12,
    opacity: 0.7,
  },

  // Featured Products
  productsScroll: {
    marginHorizontal: -20,
  },
  productsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 16,
  },

  // Stats Section
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  statCard: {
    flex: 1,
    minWidth: "45%",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  statLabel: {
    textAlign: "center",
    fontSize: 12,
    opacity: 0.7,
  },

  // Newsletter Section
  newsletterSection: {
    margin: 20,
    marginBottom: 40,
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
  },
  newsletterTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  newsletterSubtitle: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
  },
  newsletterForm: {
    width: "100%",
    flexDirection: "row",
    gap: 12,
  },
  emailInput: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  emailPlaceholder: {
    marginLeft: 8,
    fontSize: 14,
    opacity: 0.6,
  },
  subscribeButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  subscribeButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
