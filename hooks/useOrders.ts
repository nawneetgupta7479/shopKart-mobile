import { useApi } from "@/lib/api";
import { Order } from "@/types";
import { useQuery } from "@tanstack/react-query";

export const useOrders = () => {
  const api = useApi();

  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      const { data } = await api.get("/orders");
      return data.orders;
    },
  });
};

// New hook for single order
export const useOrder = (orderId: string) => {
  const api = useApi();

  return useQuery<Order>({
    queryKey: ["order", orderId],
    queryFn: async () => {
      const { data } = await api.get(`/orders/${orderId}`);
      console.log("Single order API response:", data);
      return data.order;
    },
    enabled: !!orderId,
  });
};
