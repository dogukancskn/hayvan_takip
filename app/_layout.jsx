import { CartProvider } from "@/contexts/cartContext";
import { ProductProvider } from "@/contexts/productContext";
import { Stack } from "expo-router";
import UserProvider from "../contexts/userContext";

export default function RootLayout() {
  return (
    <UserProvider>
      <ProductProvider>
        <CartProvider>
          <Stack screenOptions={{
            headerTitleAlign: "center"
          }}>
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(product)" options={{ headerShown: false }} />
            <Stack.Screen name="index" options={{ title: "Home" }} />
          </Stack>
        </CartProvider>
      </ProductProvider>
    </UserProvider>
  )
}
