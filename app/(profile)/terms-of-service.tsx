import SafeScreen from "@/components/SafeScreen";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function TermsOfService() {
  return (
    <SafeScreen>
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-text-primary text-2xl font-bold">Terms of Service</Text>
      </View>

      <ScrollView 
        className="flex-1 px-6 py-4" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <Text className="text-text-secondary text-xs mb-6">Last Updated: January 18, 2026</Text>

        <Text className="text-text-primary font-bold text-lg mb-3">1. Acceptance of Terms</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          By accessing and using ShopKart mobile application, you accept and agree to be bound by 
          the terms and provision of this agreement. If you do not agree to these Terms of Service, 
          please do not use our services.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">2. Use of Service</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-2">
          ShopKart provides an e-commerce platform for purchasing products. You agree to:
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Provide accurate and complete information during registration
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Maintain the security of your account credentials
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Not use the service for any illegal or unauthorized purpose
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          • Comply with all applicable laws and regulations
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">3. Account Registration</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          To access certain features of ShopKart, you must create an account. You are responsible 
          for maintaining the confidentiality of your account information and for all activities 
          that occur under your account. You must immediately notify us of any unauthorized use 
          of your account.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">4. Product Information</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          We strive to provide accurate product descriptions, pricing, and availability information. 
          However, we do not warrant that product descriptions or other content is accurate, complete, 
          reliable, current, or error-free. Prices are subject to change without notice.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">5. Orders and Payment</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          When you place an order, you agree to pay the price displayed at checkout, including 
          applicable taxes and shipping fees. We reserve the right to refuse or cancel any order 
          for any reason, including product availability, errors in pricing or product information, 
          or suspected fraud.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">6. Shipping and Delivery</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          We will make reasonable efforts to deliver products within the estimated timeframe. 
          However, delivery times are estimates and not guaranteed. ShopKart is not responsible 
          for delays caused by shipping carriers or circumstances beyond our control.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">7. Returns and Refunds</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          You may return eligible products within 7 days of delivery for a refund or exchange. 
          Products must be unused, in original packaging, and in resalable condition. Certain 
          products may not be eligible for return. Refunds will be processed within 5-10 business 
          days after we receive and inspect the returned item.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">8. Intellectual Property</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          All content on ShopKart, including text, graphics, logos, images, and software, is the 
          property of ShopKart or its licensors and is protected by copyright, trademark, and 
          other intellectual property laws. You may not reproduce, distribute, or create derivative 
          works without our express written permission.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">9. User Content</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          You may submit reviews, ratings, and other content. By submitting content, you grant 
          ShopKart a worldwide, non-exclusive, royalty-free license to use, reproduce, and display 
          your content. You are responsible for ensuring your content does not violate any laws 
          or third-party rights.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">10. Prohibited Activities</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-2">
          You agree not to:
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Use the service to transmit viruses or malicious code
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Attempt to gain unauthorized access to our systems
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Harass, abuse, or harm other users
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Use automated systems to access the service
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          • Engage in any fraudulent activity
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">11. Limitation of Liability</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          ShopKart shall not be liable for any indirect, incidental, special, consequential, or 
          punitive damages resulting from your use of or inability to use the service. Our total 
          liability shall not exceed the amount you paid for products purchased through our service 
          in the past 12 months.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">12. Disclaimer of Warranties</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          The service is provided "as is" without warranties of any kind, either express or implied. 
          We do not warrant that the service will be uninterrupted, secure, or error-free, or that 
          any defects will be corrected.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">13. Indemnification</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          You agree to indemnify and hold ShopKart harmless from any claims, damages, losses, 
          liabilities, and expenses arising from your use of the service, violation of these terms, 
          or infringement of any rights of another party.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">14. Modifications to Terms</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          We reserve the right to modify these Terms of Service at any time. We will notify you 
          of material changes by posting the updated terms in the app. Your continued use of the 
          service after changes constitutes acceptance of the modified terms.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">15. Termination</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          We may suspend or terminate your account at any time for violation of these terms or 
          for any other reason at our sole discretion. Upon termination, your right to use the 
          service will immediately cease.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">16. Governing Law</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          These Terms of Service shall be governed by and construed in accordance with the laws 
          of India, without regard to its conflict of law provisions. Any disputes shall be 
          resolved in the courts of India.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">17. Contact Information</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-2">
          If you have any questions about these Terms of Service, please contact us:
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          Email: support@shopkart.com
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          Phone: +91 123-456-7890
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-8">
          Address: ShopKart Technologies, India
        </Text>
      </ScrollView>
    </SafeScreen>
  );
}