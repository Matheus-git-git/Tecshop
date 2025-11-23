import React from "react";
import "react-native-gesture-handler";
import "react-native-reanimated";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./screens/HomeScreen";
import Products from "./screens/Products";
import ProductDetails from "./screens/ProductDetails";
import MediaScreen from "./screens/MediaScreen";
import CartScreen from "./screens/CartScreen";
import { CartProvider } from "./contexts/CartContext";

// ✅ Tipagem das rotas
export type RootStackParamList = {
  Home: undefined;
  Products: undefined;
  ProductDetails: { product: any };
  Cart: undefined;
  Media: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

// ✅ Rotas de abas (Tab Navigator)
function TabRoutes() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#1e90ff",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "Início") iconName = "home";
          else if (route.name === "Produtos") iconName = "phone-portrait";
          else if (route.name === "Carrinho") iconName = "cart";
          else if (route.name === "Mídia") iconName = "videocam";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen name="Produtos" component={Products} />
      <Tab.Screen name="Carrinho" component={CartScreen} />
      <Tab.Screen name="Mídia" component={MediaScreen} />
    </Tab.Navigator>
  );
}

// ✅ Stack Navigator principal
export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator>
          {/* Tela inicial com abas */}
          <Stack.Screen
            name="Home"
            component={TabRoutes}
            options={{ headerShown: false }}
          />

          {/* Tela de detalhes do produto */}
          <Stack.Screen
            name="ProductDetails"
            component={ProductDetails}
            options={{
              title: "Detalhes do Produto",
              headerStyle: { backgroundColor: "#1e90ff" },
              headerTintColor: "#fff",
            }}
          />

          {/* Tela do carrinho */}
          <Stack.Screen
            name="Cart"
            component={CartScreen}
            options={{
              title: "Carrinho",
              headerStyle: { backgroundColor: "#1e90ff" },
              headerTintColor: "#fff",
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
