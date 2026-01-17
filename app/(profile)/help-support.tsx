import SafeScreen from "@/components/SafeScreen";
import { useApi } from "@/lib/api";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "@tanstack/react-query";
import * as Linking from "expo-linking";
import { router } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const FAQ_ITEMS = [
  {
    id: 1,
    question: "How do I track my order?",
    answer: "Go to Profile > Orders and tap on your order to see the real-time tracking status.",
  },
  {
    id: 2,
    question: "What payment methods are accepted?",
    answer: "We accept all major credit/debit cards through our secure Stripe payment gateway.",
  },
  {
    id: 3,
    question: "How can I return a product?",
    answer: "You can initiate a return within 7 days of delivery. Go to your order details and tap 'Return Item'.",
  },
  {
    id: 4,
    question: "How do I change my shipping address?",
    answer: "Go to Profile > Addresses to add, edit, or remove your shipping addresses.",
  },
  {
    id: 5,
    question: "Is my payment information secure?",
    answer: "Yes! We use Stripe for payment processing. Your card details are never stored on our servers.",
  },
  {
    id: 6,
    question: "How do I contact customer support?",
    answer: "You can raise an issue below or email us at support@shopkart.com.",
  },
];

const ISSUE_TYPES = [
  { id: "order", label: "Order Issue", icon: "bag-outline" },
  { id: "payment", label: "Payment Issue", icon: "card-outline" },
  { id: "delivery", label: "Delivery Issue", icon: "airplane-outline" },
  { id: "product", label: "Product Issue", icon: "cube-outline" },
  { id: "account", label: "Account Issue", icon: "person-outline" },
  { id: "other", label: "Other", icon: "help-outline" },
];

const HelpSupportScreen = () => {
  const { user } = useUser();
  const api = useApi();

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [selectedIssueType, setSelectedIssueType] = useState<string | null>(null);
  const [issueSubject, setIssueSubject] = useState("");
  const [issueDescription, setIssueDescription] = useState("");

  const { mutate: submitIssue, isPending: isSubmitting } = useMutation({
    mutationFn: async (issueData: {
      type: string;
      subject: string;
      description: string;
      userEmail: string;
      userName: string;
    }) => {
      const { data } = await api.post("/issues", issueData);
      return data;
    },
    onSuccess: () => {
      Alert.alert(
        "Issue Submitted",
        "Your issue has been submitted successfully. Our team will get back to you within 24-48 hours.",
        [{ text: "OK", onPress: () => resetForm() }]
      );
    },
    onError: (error: any) => {
      Alert.alert(
        "Submission Failed",
        error?.response?.data?.message || "Failed to submit issue. Please try again."
      );
    },
  });

  const resetForm = () => {
    setShowIssueForm(false);
    setSelectedIssueType(null);
    setIssueSubject("");
    setIssueDescription("");
  };

  const handleSubmitIssue = () => {
    if (!selectedIssueType) {
      Alert.alert("Error", "Please select an issue type");
      return;
    }
    if (!issueSubject.trim()) {
      Alert.alert("Error", "Please enter a subject");
      return;
    }
    if (!issueDescription.trim()) {
      Alert.alert("Error", "Please describe your issue");
      return;
    }

    submitIssue({
      type: selectedIssueType,
      subject: issueSubject.trim(),
      description: issueDescription.trim(),
      userEmail: user?.emailAddresses?.[0]?.emailAddress || "",
      userName: `${user?.firstName || ""} ${user?.lastName || ""}`.trim(),
    });
  };

  const handleContactEmail = () => {
    Linking.openURL("mailto:support@shopkart.com");
  };

  const handleContactPhone = () => {
    Linking.openURL("tel:+911234567890");
  };

  return (
    <SafeScreen>
      {/* Header */}
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-text-primary text-2xl font-bold">Help & Support</Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          {/* Quick Contact */}
          <View className="px-6 py-4">
            <Text className="text-text-primary text-lg font-bold mb-4">Contact Us</Text>
            <View className="flex-row">
              <TouchableOpacity
                className="flex-1 bg-surface rounded-2xl p-4 items-center mr-2"
                activeOpacity={0.7}
                onPress={handleContactEmail}
              >
                <View className="bg-primary/20 rounded-full w-12 h-12 items-center justify-center mb-2">
                  <Ionicons name="mail-outline" size={24} color="#1DB954" />
                </View>
                <Text className="text-text-primary font-semibold text-sm">Email Us</Text>
                <Text className="text-text-secondary text-xs mt-1">support@shopkart.com</Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-1 bg-surface rounded-2xl p-4 items-center ml-2"
                activeOpacity={0.7}
                onPress={handleContactPhone}
              >
                <View className="bg-blue-500/20 rounded-full w-12 h-12 items-center justify-center mb-2">
                  <Ionicons name="call-outline" size={24} color="#3B82F6" />
                </View>
                <Text className="text-text-primary font-semibold text-sm">Call Us</Text>
                <Text className="text-text-secondary text-xs mt-1">+91 123-456-7890</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* FAQ Section */}
          <View className="px-6 mb-6">
            <Text className="text-text-primary text-lg font-bold mb-4">
              Frequently Asked Questions
            </Text>
            <View className="bg-surface rounded-2xl overflow-hidden">
              {FAQ_ITEMS.map((faq, index) => (
                <TouchableOpacity
                  key={faq.id}
                  className={`p-4 ${index < FAQ_ITEMS.length - 1 ? "border-b border-background-lighter" : ""}`}
                  activeOpacity={0.7}
                  onPress={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                >
                  <View className="flex-row items-center justify-between">
                    <Text className="text-text-primary font-semibold flex-1 pr-2">
                      {faq.question}
                    </Text>
                    <Ionicons
                      name={expandedFaq === faq.id ? "chevron-up" : "chevron-down"}
                      size={20}
                      color="#666"
                    />
                  </View>
                  {expandedFaq === faq.id && (
                    <Text className="text-text-secondary text-sm mt-3 leading-5">
                      {faq.answer}
                    </Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Raise an Issue Section */}
          <View className="px-6 mb-6">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-text-primary text-lg font-bold">Raise an Issue</Text>
              {showIssueForm && (
                <TouchableOpacity onPress={resetForm}>
                  <Text className="text-primary text-sm font-semibold">Cancel</Text>
                </TouchableOpacity>
              )}
            </View>

            {!showIssueForm ? (
              <TouchableOpacity
                className="bg-primary rounded-2xl py-4 flex-row items-center justify-center"
                activeOpacity={0.8}
                onPress={() => setShowIssueForm(true)}
              >
                <Ionicons name="add-circle-outline" size={22} color="#121212" />
                <Text className="text-background font-bold text-base ml-2">
                  Submit a New Issue
                </Text>
              </TouchableOpacity>
            ) : (
              <View className="bg-surface rounded-2xl p-5">
                {/* Issue Type Selection */}
                <Text className="text-text-primary font-semibold mb-3">Issue Type</Text>
                <View className="flex-row flex-wrap mb-4">
                  {ISSUE_TYPES.map((type) => (
                    <TouchableOpacity
                      key={type.id}
                      className={`flex-row items-center px-3 py-2 rounded-full mr-2 mb-2 ${
                        selectedIssueType === type.id
                          ? "bg-primary"
                          : "bg-background-lighter"
                      }`}
                      activeOpacity={0.7}
                      onPress={() => setSelectedIssueType(type.id)}
                    >
                      <Ionicons
                        name={type.icon as any}
                        size={16}
                        color={selectedIssueType === type.id ? "#121212" : "#999"}
                      />
                      <Text
                        className={`text-xs font-semibold ml-1 ${
                          selectedIssueType === type.id
                            ? "text-background"
                            : "text-text-secondary"
                        }`}
                      >
                        {type.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Subject Input */}
                <Text className="text-text-primary font-semibold mb-2">Subject</Text>
                <TextInput
                  className="bg-background-lighter text-text-primary rounded-xl px-4 py-3 mb-4"
                  placeholder="Brief description of your issue"
                  placeholderTextColor="#666"
                  value={issueSubject}
                  onChangeText={setIssueSubject}
                  maxLength={100}
                />

                {/* Description Input */}
                <Text className="text-text-primary font-semibold mb-2">Description</Text>
                <TextInput
                  className="bg-background-lighter text-text-primary rounded-xl px-4 py-3 mb-4"
                  placeholder="Please provide detailed information about your issue..."
                  placeholderTextColor="#666"
                  value={issueDescription}
                  onChangeText={setIssueDescription}
                  multiline
                  numberOfLines={5}
                  textAlignVertical="top"
                  style={{ minHeight: 120 }}
                  maxLength={1000}
                />

                {/* User Info Display */}
                <View className="bg-background-lighter rounded-xl p-3 mb-4">
                  <Text className="text-text-secondary text-xs mb-1">Submitting as:</Text>
                  <Text className="text-text-primary font-semibold">
                    {user?.firstName} {user?.lastName}
                  </Text>
                  <Text className="text-text-secondary text-sm">
                    {user?.emailAddresses?.[0]?.emailAddress}
                  </Text>
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                  className="bg-primary rounded-xl py-4 flex-row items-center justify-center"
                  activeOpacity={0.8}
                  onPress={handleSubmitIssue}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <ActivityIndicator size="small" color="#121212" />
                  ) : (
                    <>
                      <Ionicons name="send" size={20} color="#121212" />
                      <Text className="text-background font-bold text-base ml-2">
                        Submit Issue
                      </Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </View>

        
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeScreen>
  );
};

export default HelpSupportScreen;