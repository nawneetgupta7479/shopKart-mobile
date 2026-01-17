import SafeScreen from "@/components/SafeScreen";
import { useOrder } from "@/hooks/useOrders";
import { capitalizeFirstLetter, formatDate, getStatusColor } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from "react-native";

const OrderDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  console.log("Order ID from params:", id);

  const { data: order, isLoading, isError, error } = useOrder(id!);

  console.log("Query state:", { isLoading, isError, error });
  console.log("Order data:", order);

  if (isLoading) return <LoadingUI />;
  if (isError || !order) {
    console.log("Error or no order - showing ErrorUI");
    return <ErrorUI />;
  }

  const totalItems = order.orderItems.reduce((sum, item) => sum + item.quantity, 0);
  const statusColor = getStatusColor(order.status);

  return (
    <SafeScreen>
      {/* Header */}
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-text-primary text-xl font-bold">
            Order #{order._id.slice(-8).toUpperCase()}
          </Text>
          <Text className="text-text-secondary text-sm">{formatDate(order.createdAt)}</Text>
        </View>
        <View
          className="px-3 py-1.5 rounded-full"
          style={{ backgroundColor: statusColor + "20" }}
        >
          <Text className="text-xs font-bold" style={{ color: statusColor }}>
            {capitalizeFirstLetter(order.status)}
          </Text>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Order Items */}
        <View className="px-6 py-4">
          <Text className="text-text-primary text-lg font-bold mb-4">
            Items ({totalItems})
          </Text>

          {order.orderItems.map((item) => {
            // Handle product ID - it can be a string or an object
            const productId = typeof item.product === 'string' ? item.product : item.product?._id;

            return (
              <TouchableOpacity
                key={item._id}
                className="bg-surface rounded-2xl p-4 mb-3 flex-row"
                activeOpacity={0.8}
                onPress={() => {
                  if (productId) {
                    router.push(`/product/${productId}` as any);
                  }
                }}
              >
                <Image
                  source={item.image}
                  style={{ width: 80, height: 80, borderRadius: 12 }}
                  contentFit="cover"
                />

                <View className="flex-1 ml-4 justify-center">
                  <Text className="text-text-primary font-bold text-base mb-1" numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text className="text-text-secondary text-sm mb-2">Qty: {item.quantity}</Text>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-primary font-bold text-lg">
                      ${item.price.toFixed(2)}
                    </Text>
                    <Text className="text-text-secondary text-sm">
                      Total: ${(item.price * item.quantity).toFixed(2)}
                    </Text>
                  </View>
                </View>

                <View className="justify-center ml-2">
                  <Ionicons name="chevron-forward" size={20} color="#666" />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Shipping Address */}
        <View className="px-6 mb-4">
          <Text className="text-text-primary text-lg font-bold mb-3">Shipping Address</Text>
          <View className="bg-surface rounded-2xl p-4">
            <View className="flex-row items-start">
              <View className="bg-primary/20 rounded-full p-2 mr-3">
                <Ionicons name="location" size={20} color="#1DB954" />
              </View>
              <View className="flex-1">
                <Text className="text-text-primary font-bold text-base mb-1">
                  {order.shippingAddress.fullName}
                </Text>
                <Text className="text-text-secondary text-sm leading-5">
                  {order.shippingAddress.streetAddress}
                </Text>
                <Text className="text-text-secondary text-sm">
                  {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                  {order.shippingAddress.zipCode}
                </Text>
                <View className="flex-row items-center mt-2">
                  <Ionicons name="call-outline" size={14} color="#999" />
                  <Text className="text-text-secondary text-sm ml-1">
                    {order.shippingAddress.phoneNumber}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Payment Info */}
        <View className="px-6 mb-4">
          <Text className="text-text-primary text-lg font-bold mb-3">Payment Information</Text>
          <View className="bg-surface rounded-2xl p-4">
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-row items-center">
                <Ionicons name="card-outline" size={20} color="#999" />
                <Text className="text-text-secondary text-sm ml-2">Payment Status</Text>
              </View>
              <View
                className="px-3 py-1 rounded-full"
                style={{
                  backgroundColor:
                    order.paymentResult?.status === "succeeded" ? "#10B98120" : "#F59E0B20",
                }}
              >
                <Text
                  className="text-xs font-bold"
                  style={{
                    color: order.paymentResult?.status === "succeeded" ? "#10B981" : "#F59E0B",
                  }}
                >
                  {capitalizeFirstLetter(order.paymentResult?.status || "pending")}
                </Text>
              </View>
            </View>

            {order.paymentResult?.id && (
              <View className="flex-row items-center">
                <Ionicons name="document-text-outline" size={16} color="#999" />
                <Text className="text-text-secondary text-xs ml-2">
                  ID: {order.paymentResult.id.slice(-12)}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Order Summary */}
        <View className="px-6">
          <Text className="text-text-primary text-lg font-bold mb-3">Order Summary</Text>
          <View className="bg-surface rounded-2xl p-4">
            <View className="flex-row justify-between mb-2">
              <Text className="text-text-secondary text-sm">Subtotal</Text>
              <Text className="text-text-primary font-semibold">
                ${(order.totalPrice / 1.18).toFixed(2)}
              </Text>
            </View>
            <View className="flex-row justify-between mb-2">
              <Text className="text-text-secondary text-sm">Shipping</Text>
              <Text className="text-text-primary font-semibold">$10.00</Text>
            </View>
            <View className="flex-row justify-between mb-3">
              <Text className="text-text-secondary text-sm">Tax (8%)</Text>
              <Text className="text-text-primary font-semibold">
                ${((order.totalPrice / 1.18) * 0.08).toFixed(2)}
              </Text>
            </View>
            <View className="border-t border-background-lighter pt-3 flex-row justify-between">
              <Text className="text-text-primary font-bold text-lg">Total</Text>
              <Text className="text-primary font-bold text-xl">
                ${order.totalPrice.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* Order Timeline */}
        <View className="px-6 mt-4 mb-4">
          <Text className="text-text-primary text-lg font-bold mb-3">Order Status</Text>
          <View className="bg-surface rounded-2xl p-4">
            <OrderTimeline status={order.status} />
          </View>
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default OrderDetailScreen;

// Order Timeline Component - Updated with only 3 statuses
function OrderTimeline({ status }: { status: string }) {
  const steps = [
    { key: "pending", label: "Order Placed", icon: "receipt-outline" },
    { key: "shipped", label: "Shipped", icon: "airplane-outline" },
    { key: "delivered", label: "Delivered", icon: "checkmark-circle-outline" },
  ];

  const currentIndex = steps.findIndex((step) => step.key === status);

  return (
    <View>
      {steps.map((step, index) => {
        const isCompleted = index <= currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <View key={step.key} className="flex-row">
            {/* Icon and Line */}
            <View className="items-center mr-4">
              <View
                className={`w-10 h-10 rounded-full items-center justify-center ${
                  isCompleted ? "bg-primary" : "bg-background-lighter"
                }`}
              >
                <Ionicons
                  name={step.icon as any}
                  size={20}
                  color={isCompleted ? "#121212" : "#666"}
                />
              </View>
              {index < steps.length - 1 && (
                <View
                  className={`w-0.5 h-12 ${isCompleted ? "bg-primary" : "bg-background-lighter"}`}
                />
              )}
            </View>

            {/* Text */}
            <View className="flex-1 pb-8">
              <Text
                className={`font-bold text-base ${
                  isCompleted ? "text-text-primary" : "text-text-secondary"
                }`}
              >
                {step.label}
              </Text>
              {isCurrent && (
                <Text className="text-primary text-xs mt-1">Current Status</Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

function LoadingUI() {
  return (
    <SafeScreen>
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-text-primary text-xl font-bold">Order Details</Text>
      </View>
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#1DB954" />
        <Text className="text-text-secondary mt-4">Loading order...</Text>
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
        <Text className="text-text-primary text-xl font-bold">Order Details</Text>
      </View>
      <View className="flex-1 items-center justify-center px-6">
        <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
        <Text className="text-text-primary font-semibold text-xl mt-4">Order not found</Text>
        <Text className="text-text-secondary text-center mt-2">
          This order may have been removed or doesn't exist
        </Text>
        <TouchableOpacity
          className="bg-primary rounded-2xl px-6 py-3 mt-6"
          activeOpacity={0.8}
          onPress={() => router.back()}
        >
          <Text className="text-background font-bold">Go Back</Text>
        </TouchableOpacity>
      </View>
    </SafeScreen>
  );
}