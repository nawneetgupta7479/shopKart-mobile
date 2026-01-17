import { useEffect } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import "../global.css";
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ClerkProvider, ClerkLoaded, useAuth } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";

import { StripeProvider } from "@stripe/stripe-react-native";
import * as WebBrowser from "expo-web-browser";

// Important: Complete pending auth sessions
WebBrowser.maybeCompleteAuthSession();


const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error: any, query) => {
     console.error(`Query error on ${query.queryKey}:`, error);
    },
  }),
  mutationCache: new MutationCache({
    onError: (error: any) => {
      // global error handler for all mutations
      console.error("Mutation error:", error);
    },
  }),
});

function AuthHandler() {
  const { isSignedIn, isLoaded } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inCallback = segments[0] === "sso-callback";

    if (inCallback) return;

    if (isSignedIn && inAuthGroup) {
      router.replace("/(tabs)");
    } else if (!isSignedIn && !inAuthGroup) {
      router.replace("/(auth)");
    }
  }, [isSignedIn, isLoaded, segments]);

  return null;
}

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache}>
      <ClerkLoaded>
        <QueryClientProvider client={queryClient}>
          <StripeProvider publishableKey={process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY!}>
            <AuthHandler />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(auth)" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="(profile)" />
              <Stack.Screen name="product/[id]" />
              <Stack.Screen name="sso-callback" />
            </Stack>
          </StripeProvider>
        </QueryClientProvider>
      </ClerkLoaded>
    </ClerkProvider>
  );
};
