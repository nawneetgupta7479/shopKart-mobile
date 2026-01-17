import { useApi } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created: string;
  description: string;
  receiptUrl: string;
  receiptNumber: string;
  paymentMethod: string;
  metadata: {
    clerkId: string;
    userId: string;
    totalPrice: string;
  };
}

interface PaymentHistoryResponse {
  success: boolean;
  count: number;
  payments: Payment[];
}

export const usePaymentHistory = () => {
  const api = useApi();

  return useQuery<PaymentHistoryResponse>({
    queryKey: ["paymentHistory"],
    queryFn: async () => {
      const { data } = await api.get<PaymentHistoryResponse>("/payment/history");
      console.log(data);
      return data;
    },
  });
};