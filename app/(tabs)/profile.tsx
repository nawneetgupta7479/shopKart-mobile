import SafeScreen from "@/components/SafeScreen";
import { useOrders } from "@/hooks/useOrders";
import  useWishlist  from "@/hooks/useWishlist";
import { useAuth, useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const MENU_ITEMS = [
  { id: 1, icon: "bag-outline", title: "Orders", color: "#10B981", bgColor: "#10B98120", action: "/orders" },
  { id: 2, icon: "location-outline", title: "Addresses", color: "#F59E0B", bgColor: "#F59E0B20", action: "/addresses" },
  { id: 3, icon: "heart-outline", title: "Wishlist", color: "#EF4444", bgColor: "#EF444420", action: "/wishlist" },
  { id: 4, icon: "card-outline", title: "Payments", color: "#8B5CF6", bgColor: "#8B5CF620", action: "/payment-history" },
] as const;

const ProfileScreen = () => {
  const { signOut } = useAuth();
  const { user } = useUser();
  const { data: orders } = useOrders();
  const { wishlist, wishlistCount } = useWishlist();

  const handleMenuPress = (action: (typeof MENU_ITEMS)[number]["action"]) => {
    router.push(action);
  };

  // Calculate stats
  const totalOrders = orders?.length || 0;
  const totalSpent = orders?.reduce((sum, order) => sum + order.totalPrice, 0) || 0;

  return (
    <SafeScreen>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* PROFILE HEADER WITH GRADIENT */}
        <LinearGradient
          colors={["#1DB954", "#1DB95450", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          className="px-6 pt-4 pb-10"
        >
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-white text-2xl font-bold">Profile</Text>
            <TouchableOpacity
              className="bg-white/20 rounded-full p-2"
              onPress={() => router.push("/privacy-security")}
            >
              <Ionicons name="settings-outline" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* PROFILE CARD */}
          <View className="bg-surface rounded-3xl p-5 shadow-lg">
            <View className="flex-row items-center">
              <View className="relative">
                <View className="rounded-full p-1 bg-gradient-to-r from-primary to-green-400">
                  <Image
                    source={user?.imageUrl}
                    style={{ width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: "#1E1E1E" }}
                    transition={200}
                  />
                </View>
                <View className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1.5 border-2 border-surface">
                  <Ionicons name="checkmark" size={14} color="#121212" />
                </View>
              </View>

              <View className="flex-1 ml-4">
                <Text className="text-text-primary text-xl font-bold mb-0.5">
                  {user?.firstName} {user?.lastName}
                </Text>
                <Text className="text-text-secondary text-sm mb-2">
                  {user?.emailAddresses?.[0]?.emailAddress || "No email"}
                </Text>
                <View className="flex-row items-center">
                  <View className="bg-primary/20 px-3 py-1 rounded-full">
                    <Text className="text-primary text-xs font-bold">Premium Member</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* STATS ROW */}
            <View className="flex-row mt-5 pt-5 border-t border-background-lighter">
              <View className="flex-1 items-center">
                <Text className="text-primary text-2xl font-bold">{totalOrders}</Text>
                <Text className="text-text-secondary text-xs mt-1">Orders</Text>
              </View>
              <View className="w-px bg-background-lighter" />
              <View className="flex-1 items-center">
                <Text className="text-primary text-2xl font-bold">${totalSpent.toFixed(0)}</Text>
                <Text className="text-text-secondary text-xs mt-1">Total Spent</Text>
              </View>
              <View className="w-px bg-background-lighter" />
              <View className="flex-1 items-center">
                <View className="flex-row items-center">
                  <Ionicons name="heart" size={18} color="#EF4444" />
                  <Text className="text-primary text-2xl font-bold ml-1">{wishlistCount}</Text>
                </View>
                <Text className="text-text-secondary text-xs mt-1">Saved</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* QUICK ACTIONS */}
        <View className="px-6 -mt-2">
          <Text className="text-text-primary text-lg font-bold mb-4">Quick Actions</Text>
          <View className="flex-row flex-wrap justify-between">
            {MENU_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="bg-surface rounded-2xl p-4 items-center mb-3"
                style={{ width: "48%" }}
                activeOpacity={0.7}
                onPress={() => handleMenuPress(item.action)}
              >
                <View
                  className="rounded-2xl w-14 h-14 items-center justify-center mb-3"
                  style={{ backgroundColor: item.bgColor }}
                >
                  <Ionicons name={item.icon} size={26} color={item.color} />
                </View>
                <Text className="text-text-primary font-semibold text-sm">{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ACCOUNT SETTINGS */}
        <View className="px-6 mt-4">
          <Text className="text-text-primary text-lg font-bold mb-4">Account Settings</Text>
          
          <View className="bg-surface rounded-2xl overflow-hidden">
            {/* Privacy & Security */}
            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-background-lighter"
              activeOpacity={0.7}
              onPress={() => router.push("/privacy-security")}
            >
              <View className="bg-blue-500/20 rounded-xl w-10 h-10 items-center justify-center mr-3">
                <Ionicons name="shield-checkmark-outline" size={20} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="text-text-primary font-semibold">Privacy & Security</Text>
                <Text className="text-text-secondary text-xs">Manage your account security</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>

            {/* Help & Support */}
            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-background-lighter"
              activeOpacity={0.7}
              onPress={() => router.push("/help-support")}
            >
              <View className="bg-cyan-500/20 rounded-xl w-10 h-10 items-center justify-center mr-3">
                <Ionicons name="help-circle-outline" size={20} color="#06B6D4" />
              </View>
              <View className="flex-1">
                <Text className="text-text-primary font-semibold">Help & Support</Text>
                <Text className="text-text-secondary text-xs">Get help with your orders</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>

            {/* About */}
            <TouchableOpacity
              className="flex-row items-center p-4"
              activeOpacity={0.7}
              onPress={() => router.push("/about")}
            >
              <View className="bg-purple-500/20 rounded-xl w-10 h-10 items-center justify-center mr-3">
                <Ionicons name="information-circle-outline" size={20} color="#A855F7" />
              </View>
              <View className="flex-1">
                <Text className="text-text-primary font-semibold">About ShopKart</Text>
                <Text className="text-text-secondary text-xs">App info and legal</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* SIGNOUT BTN */}
        <View className="px-6 mt-6">
          <TouchableOpacity
            className="bg-red-500/10 rounded-2xl py-4 flex-row items-center justify-center border border-red-500/30"
            activeOpacity={0.8}
            onPress={() => signOut()}
          >
            <Ionicons name="log-out-outline" size={22} color="#EF4444" />
            <Text className="text-red-500 font-bold text-base ml-2">Sign Out</Text>
          </TouchableOpacity>
        </View>

        {/* FOOTER */}
        <View className="items-center mt-6">
          <View className="flex-row items-center mb-2">
            <Ionicons name="storefront" size={18} color="#1DB954" />
            <Text className="text-primary font-bold text-base ml-2">ShopKart</Text>
          </View>
          <Text className="text-text-secondary text-xs">Version 1.0.0</Text>
          <Text className="text-text-secondary text-xs mt-1">Made with ❤️ by gupta_nawneet</Text>
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default ProfileScreen;

// REACT NATIVE IMAGE VS EXPO IMAGE:

// React Native Image (what we have used so far):
// import { Image } from "react-native";
//
// <Image source={{ uri: url }} />

// Basic image component
// No built-in caching optimization
// Requires source={{ uri: string }}

// Expo Image (from expo-image):
// import { Image } from "expo-image";

// <Image source={url} />

// Caching - automatic disk/memory caching
// Placeholder - blur hash, thumbnail while loading
// Transitions - crossfade, fade animations
// Better performance - optimized native rendering
// Simpler syntax: source={url} or source={{ uri: url }}
// Supports contentFit instead of resizeMode

// Example with expo-image:
// <Image   source={user?.imageUrl}  placeholder={blurhash}  transition={200}  contentFit="cover"  className="size-20 rounded-full"/>

// Recommendation: For production apps, expo-image is better — faster, cached, smoother UX.
// React Native's Image works fine for simple cases though.
