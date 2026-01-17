import SafeScreen from "@/components/SafeScreen";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Linking from "expo-linking";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const APP_VERSION = "1.0.0";
const BUILD_NUMBER = "2026.01.17";

const FEATURES = [
  { icon: "cart-outline", title: "Easy Shopping", description: "Browse thousands of products with ease" },
  { icon: "shield-checkmark-outline", title: "Secure Payments", description: "Your transactions are always protected" },
  { icon: "flash-outline", title: "Fast Delivery", description: "Get your orders delivered quickly" },
  { icon: "heart-outline", title: "Wishlist", description: "Save your favorite items for later" },
  { icon: "star-outline", title: "Reviews & Ratings", description: "Make informed purchase decisions" },
  { icon: "location-outline", title: "Order Tracking", description: "Track your orders in real-time" },
];

const SOCIAL_LINKS = [
  { icon: "logo-github", name: "GitHub", url: "https://github.com/nawneetgupta7479", color: "#333" },
  { icon: "logo-linkedin", name: "LinkedIn", url: "https://www.linkedin.com/in/nawneet-kumar-gupta-50aa95290/", color: "#0A66C2" },
  { icon: "logo-twitter", name: "Twitter", url: "https://x.com/nawneet_gu92059", color: "#1DA1F2" },
  { icon: "globe-outline", name: "Website", url: "https://nkgupta.me", color: "#1DB954" },
];

const AboutScreen = () => {
  const handleOpenLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <SafeScreen>
      {/* Header */}
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-text-primary text-2xl font-bold">About ShopKart</Text>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* App Logo & Info */}
        <LinearGradient
          colors={["#1DB95420", "transparent"]}
          className="items-center py-8 px-6"
        >
          <View className="bg-primary rounded-3xl w-24 h-24 items-center justify-center mb-4">
            <Ionicons name="storefront" size={50} color="#121212" />
          </View>
          <Text className="text-text-primary text-3xl font-bold mb-1">ShopKart</Text>
          <Text className="text-text-secondary text-sm mb-4">Your One-Stop Shopping Destination</Text>
          
          <View className="flex-row items-center">
            <View className="bg-surface px-4 py-2 rounded-full mr-2">
              <Text className="text-text-secondary text-xs">Version {APP_VERSION}</Text>
            </View>
            <View className="bg-surface px-4 py-2 rounded-full">
              <Text className="text-text-secondary text-xs">Build {BUILD_NUMBER}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* About Description */}
        <View className="px-6 mb-6">
          <View className="bg-surface rounded-2xl p-5">
            <Text className="text-text-primary font-bold text-lg mb-3">About Us</Text>
            <Text className="text-text-secondary text-sm leading-6">
              ShopKart is a modern e-commerce platform designed to provide you with the best shopping experience. 
              We offer a wide range of products from electronics to fashion, all at competitive prices.
              {"\n\n"}
              Our mission is to make online shopping simple, secure, and enjoyable for everyone. 
              With features like easy navigation, secure payments, and fast delivery, we ensure 
              that your shopping journey is smooth from start to finish.
            </Text>
          </View>
        </View>

        {/* Features */}
        <View className="px-6 mb-6">
          <Text className="text-text-primary text-lg font-bold mb-4">Features</Text>
          <View className="bg-surface rounded-2xl overflow-hidden">
            {FEATURES.map((feature, index) => (
              <View
                key={feature.title}
                className={`flex-row items-center p-4 ${
                  index < FEATURES.length - 1 ? "border-b border-background-lighter" : ""
                }`}
              >
                <View className="bg-primary/20 rounded-xl w-12 h-12 items-center justify-center mr-4">
                  <Ionicons name={feature.icon as any} size={24} color="#1DB954" />
                </View>
                <View className="flex-1">
                  <Text className="text-text-primary font-semibold">{feature.title}</Text>
                  <Text className="text-text-secondary text-xs mt-0.5">{feature.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Developer Info */}
        <View className="px-6 mb-6">
          <Text className="text-text-primary text-lg font-bold mb-4">Developer</Text>
          <View className="bg-surface rounded-2xl p-5">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary rounded-full w-16 h-16 items-center justify-center mr-4">
                <Text className="text-background text-2xl font-bold">NG</Text>
              </View>
              <View className="flex-1">
                <Text className="text-text-primary font-bold text-lg">Nawneet Gupta</Text>
                <Text className="text-text-secondary text-sm">Full Stack Developer</Text>
                <View className="flex-row items-center mt-1">
                  <Ionicons name="location-outline" size={14} color="#999" />
                  <Text className="text-text-secondary text-xs ml-1">India</Text>
                </View>
              </View>
            </View>

            {/* Social Links */}
            <View className="flex-row justify-between mt-2">
              {SOCIAL_LINKS.map((social) => (
                <TouchableOpacity
                  key={social.name}
                  className="items-center"
                  activeOpacity={0.7}
                  onPress={() => handleOpenLink(social.url)}
                >
                  <View
                    className="rounded-full w-12 h-12 items-center justify-center mb-1"
                    style={{ backgroundColor: social.color + "20" }}
                  >
                    <Ionicons name={social.icon as any} size={22} color={social.color} />
                  </View>
                  <Text className="text-text-secondary text-xs">{social.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Legal Links */}
        <View className="px-6 mb-6">
          <Text className="text-text-primary text-lg font-bold mb-4">Legal</Text>
          <View className="bg-surface rounded-2xl overflow-hidden">
            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-background-lighter"
              activeOpacity={0.7}
              onPress={() => router.push("/terms-of-service")}
            >
              <Ionicons name="document-text-outline" size={20} color="#999" />
              <Text className="text-text-primary font-semibold ml-3 flex-1">Terms of Service</Text>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center p-4 border-b border-background-lighter"
              activeOpacity={0.7}
              onPress={() => router.push("/privacy-policy")}
            >
              <Ionicons name="lock-closed-outline" size={20} color="#999" />
              <Text className="text-text-primary font-semibold ml-3 flex-1">Privacy Policy</Text>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center p-4"
              activeOpacity={0.7}
              onPress={() => router.push("/licenses")}
            >
              <Ionicons name="shield-outline" size={20} color="#999" />
              <Text className="text-text-primary font-semibold ml-3 flex-1">Licenses</Text>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View className="items-center px-6">
          <Text className="text-text-secondary text-xs">© 2026 ShopKart. All rights reserved.</Text>
          <Text className="text-text-secondary text-xs mt-1">Made with ❤️ by gupta_nawneet</Text>
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default AboutScreen;