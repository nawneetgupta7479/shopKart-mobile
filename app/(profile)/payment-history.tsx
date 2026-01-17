import SafeScreen from "@/components/SafeScreen";
import { usePaymentHistory } from "@/hooks/usePaymentHistory";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
    ActivityIndicator,
    Linking,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

function PaymentHistoryScreen() {
  const { data, isLoading, isError } = usePaymentHistory();

  const handleViewReceipt = (receiptUrl: string) => {
    Linking.openURL(receiptUrl);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "succeeded":
        return "#10B981";
      case "pending":
        return "#F59E0B";
      case "failed":
        return "#EF4444";
      default:
        return "#6B7280";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "succeeded":
        return "checkmark-circle";
      case "pending":
        return "time";
      case "failed":
        return "close-circle";
      default:
        return "help-circle";
    }
  };

  if (isLoading) return <LoadingUI />;
  if (isError) return <ErrorUI />;

  const payments = data?.payments || [];

  return (
    <SafeScreen>
      {/* HEADER */}
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-text-primary text-2xl font-bold">Payment History</Text>
        <Text className="text-text-secondary text-sm ml-auto">
          {data?.count || 0} {data?.count === 1 ? "payment" : "payments"}
        </Text>
      </View>

      {payments.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="receipt-outline" size={80} color="#666" />
          <Text className="text-text-primary font-semibold text-xl mt-4">No payment history</Text>
          <Text className="text-text-secondary text-center mt-2">
            Your payment transactions will appear here
          </Text>
        </View>
      ) : (
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <View className="px-6 py-4">
            {payments.map((payment) => {
              const statusColor = getStatusColor(payment.status);
              const statusIcon = getStatusIcon(payment.status);

              return (
                <View key={payment.id} className="bg-surface rounded-3xl mb-3 overflow-hidden">
                  <View className="p-5">
                    {/* Header */}
                    <View className="flex-row items-center justify-between mb-4">
                      <View className="flex-row items-center">
                        <View
                          className="rounded-full p-2 mr-3"
                          style={{ backgroundColor: statusColor + "20" }}
                        >
                          <Ionicons name={statusIcon as any} size={24} color={statusColor} />
                        </View>
                        <View>
                          <Text className="text-text-primary font-bold text-lg">
                            ${payment.amount.toFixed(2)}
                          </Text>
                          <Text className="text-text-secondary text-xs">
                            {payment.currency.toUpperCase()}
                          </Text>
                        </View>
                      </View>
                      <View
                        className="px-3 py-1 rounded-full"
                        style={{ backgroundColor: statusColor + "20" }}
                      >
                        <Text className="font-semibold text-xs" style={{ color: statusColor }}>
                          {payment.status.toUpperCase()}
                        </Text>
                      </View>
                    </View>

                    {/* Details */}
                    <View className="space-y-2 mb-4">
                      <View className="flex-row items-center">
                        <Ionicons name="calendar-outline" size={16} color="#999" />
                        <Text className="text-text-secondary text-sm ml-2">
                          {formatDate(payment.created)}
                        </Text>
                      </View>

                      {payment.receiptNumber && (
                        <View className="flex-row items-center">
                          <Ionicons name="document-text-outline" size={16} color="#999" />
                          <Text className="text-text-secondary text-sm ml-2">
                            Receipt #{payment.receiptNumber}
                          </Text>
                        </View>
                      )}

                      {payment.description && (
                        <View className="flex-row items-center">
                          <Ionicons name="information-circle-outline" size={16} color="#999" />
                          <Text className="text-text-secondary text-sm ml-2">
                            {payment.description}
                          </Text>
                        </View>
                      )}

                      <View className="flex-row items-center">
                        <Ionicons name="card-outline" size={16} color="#999" />
                        <Text className="text-text-secondary text-sm ml-2 capitalize">
                          {payment.paymentMethod}
                        </Text>
                      </View>
                    </View>

                    {/* View Receipt Button */}
                    {payment.status.toLowerCase() === "succeeded" && payment.receiptUrl && (
                      <TouchableOpacity
                        className="bg-primary rounded-xl py-3 flex-row items-center justify-center"
                        activeOpacity={0.8}
                        onPress={() => handleViewReceipt(payment.receiptUrl)}
                      >
                        <Ionicons name="open-outline" size={18} color="#121212" />
                        <Text className="text-background font-bold ml-2">
                          View Receipt
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>
      )}
    </SafeScreen>
  );
}

export default PaymentHistoryScreen;

function LoadingUI() {
  return (
    <SafeScreen>
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-text-primary text-2xl font-bold">Payment History</Text>
      </View>
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text className="text-text-secondary mt-4">Loading payments...</Text>
      </View>
    </SafeScreen>
  );
}

function ErrorUI() {
  return (
    <SafeScreen>
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-text-primary text-2xl font-bold">Payment History</Text>
      </View>
      <View className="flex-1 items-center justify-center px-6">
        <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
        <Text className="text-text-primary font-semibold text-xl mt-4">
          Failed to load payments
        </Text>
        <Text className="text-text-secondary text-center mt-2">
          Please try again later
        </Text>
      </View>
    </SafeScreen>
  );
}