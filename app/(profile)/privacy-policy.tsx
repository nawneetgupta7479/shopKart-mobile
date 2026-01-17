import SafeScreen from "@/components/SafeScreen";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function PrivacyPolicy() {
  return (
    <SafeScreen>
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-text-primary text-2xl font-bold">Privacy Policy</Text>
      </View>

      <ScrollView 
        className="flex-1 px-6 py-4" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <Text className="text-text-secondary text-xs mb-6">Last Updated: January 18, 2026</Text>

        <Text className="text-text-primary font-bold text-lg mb-3">1. Introduction</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          ShopKart ("we", "our", or "us") is committed to protecting your privacy. This Privacy 
          Policy explains how we collect, use, disclose, and safeguard your information when you 
          use our mobile application. Please read this policy carefully to understand our practices 
          regarding your personal data.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">2. Information We Collect</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-2">
          We collect several types of information from and about users:
        </Text>
        
        <Text className="text-text-primary font-semibold text-base mb-2 mt-3">
          Personal Information
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Name and contact information (email, phone number)
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Shipping and billing addresses
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Payment information (processed securely through Stripe)
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          • Account credentials (username, password)
        </Text>

        <Text className="text-text-primary font-semibold text-base mb-2">
          Usage Information
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Products viewed, searched, and purchased
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • App usage patterns and preferences
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Device information (model, OS version, unique identifiers)
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          • Log data (IP address, access times, pages viewed)
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">3. How We Use Your Information</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-2">
          We use the collected information for the following purposes:
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Processing and fulfilling your orders
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Managing your account and providing customer support
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Sending order confirmations and shipping updates
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Personalizing your shopping experience
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Improving our products and services
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Detecting and preventing fraud
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          • Complying with legal obligations
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">4. Information Sharing</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-2">
          We may share your information with:
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Service providers (payment processors, shipping companies)
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Business partners for joint marketing efforts
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Law enforcement when required by law
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          • Third parties in connection with a business transfer or acquisition
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">5. Data Security</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          We implement appropriate technical and organizational measures to protect your personal 
          information against unauthorized access, alteration, disclosure, or destruction. This 
          includes encryption, secure servers, and regular security assessments. However, no 
          method of transmission over the internet is 100% secure.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">6. Data Retention</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          We retain your personal information for as long as necessary to fulfill the purposes 
          outlined in this policy, unless a longer retention period is required by law. Order 
          history and transaction records are retained for 7 years for tax and legal purposes.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">7. Your Rights</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-2">
          You have the following rights regarding your personal data:
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Access: Request copies of your personal information
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Correction: Request correction of inaccurate data
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Deletion: Request deletion of your personal data
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          • Portability: Request transfer of your data to another service
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          • Opt-out: Unsubscribe from marketing communications
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">8. Cookies and Tracking</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          We use cookies and similar tracking technologies to enhance your experience, analyze 
          usage patterns, and deliver personalized content. You can control cookie preferences 
          through your device settings, but disabling cookies may limit functionality.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">9. Third-Party Services</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          Our app integrates with third-party services such as Stripe (payments), Clerk (authentication), 
          and analytics providers. These services have their own privacy policies, and we encourage 
          you to review them.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">10. Children's Privacy</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          ShopKart is not intended for children under 13 years of age. We do not knowingly collect 
          personal information from children. If you believe we have collected information from a 
          child, please contact us immediately.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">11. International Transfers</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          Your information may be transferred to and processed in countries other than your country 
          of residence. We ensure appropriate safeguards are in place to protect your data in 
          accordance with this policy.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">12. Changes to Privacy Policy</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          We may update this Privacy Policy from time to time. We will notify you of significant 
          changes by posting the updated policy in the app and updating the "Last Updated" date. 
          Your continued use constitutes acceptance of the changes.
        </Text>

        <Text className="text-text-primary font-bold text-lg mb-3">13. Contact Us</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-2">
          For questions, concerns, or requests regarding this Privacy Policy or your data:
        </Text>
        <Text className="text-text-secondary text-sm leading-6 mb-1">
          Email: privacy@shopkart.com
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