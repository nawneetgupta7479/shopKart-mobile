import  useCart  from "@/hooks/useCart";
import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, Tabs } from "expo-router";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabsLayout = () => {
  const { isSignedIn, isLoaded } = useAuth();
  const { cart } = useCart();
  const insets = useSafeAreaInsets();

  const cartItemCount = cart?.items?.length || 0;

  if (!isLoaded) return null;
  if (!isSignedIn) return <Redirect href={"/(auth)"} />;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#1DB954",
        tabBarInactiveTintColor: "#666666",
        tabBarStyle: {
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "#1A1A1A",
          borderTopWidth: 1,
          borderTopColor: "#2A2A2A",
          height: 70 + insets.bottom,
          paddingTop: 5,
          paddingBottom: insets.bottom + 10,
          paddingHorizontal: 20,
          elevation: 0,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.15,
          shadowRadius: 12,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginTop: 4,
        },
        tabBarIconStyle: {
          marginBottom: -2,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Shop",
          tabBarIcon: ({ color, focused }) => (
            <View className="items-center">
              {focused && (
                <View className="absolute -top-2 w-1 h-1 rounded-full bg-primary" />
              )}
              <Ionicons
                name={focused ? "storefront" : "storefront-outline"}
                size={24}
                color={color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color, focused }) => (
            <View className="items-center">
              {focused && (
                <View className="absolute -top-2 w-1 h-1 rounded-full bg-primary" />
              )}
              <View>
                <Ionicons
                  name={focused ? "cart" : "cart-outline"}
                  size={24}
                  color={color}
                />
                {cartItemCount > 0 && (
                  <View className="absolute -top-1 -right-2 bg-primary rounded-full min-w-[18px] h-[18px] items-center justify-center px-1">
                    <Text className="text-background text-[10px] font-bold">
                      {cartItemCount > 99 ? "99+" : cartItemCount}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <View className="items-center">
              {focused && (
                <View className="absolute -top-2 w-1 h-1 rounded-full bg-primary" />
              )}
              <Ionicons
                name={focused ? "person" : "person-outline"}
                size={24}
                color={color}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
