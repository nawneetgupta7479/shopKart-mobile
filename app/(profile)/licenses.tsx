import SafeScreen from "@/components/SafeScreen";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function Licenses() {
  return (
    <SafeScreen>
      <View className="px-6 pb-5 border-b border-surface flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-text-primary text-2xl font-bold">Licenses</Text>
      </View>

      <ScrollView 
        className="flex-1 px-6 py-4" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <Text className="text-text-primary font-bold text-lg mb-3">Open Source Libraries</Text>
        <Text className="text-text-secondary text-sm leading-6 mb-4">
          ShopKart is built using several open-source libraries and frameworks. We are grateful 
          to the open-source community for their contributions. Below is a list of major 
          dependencies and their respective licenses.
        </Text>

        {/* React & React Native */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">React Native</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: 0.74.0</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            A framework for building native apps using React. Developed by Meta Platforms, Inc.
          </Text>
        </View>

        {/* Expo */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">Expo</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ^51.0.0</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            An open-source platform for making universal native apps with React that run on 
            Android, iOS, and the web.
          </Text>
        </View>

        {/* React Navigation */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">Expo Router</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ~3.5.0</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            File-based routing for React Native and web applications built on Expo.
          </Text>
        </View>

        {/* Clerk */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">Clerk Expo</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ^2.4.6</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            Complete user management and authentication solution for React Native applications.
          </Text>
        </View>

        {/* Stripe */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">Stripe React Native</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ^0.38.6</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            Mobile payment processing SDK for accepting payments in React Native apps.
          </Text>
        </View>

        {/* React Query */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">TanStack Query</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ^5.62.7</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            Powerful asynchronous state management for React. Handles caching, synchronization, 
            and updates of server state.
          </Text>
        </View>

        {/* Axios */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">Axios</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ^1.7.9</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            Promise-based HTTP client for making API requests from the browser and Node.js.
          </Text>
        </View>

        {/* NativeWind */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">NativeWind</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ^4.0.0</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            Tailwind CSS for React Native. Provides utility-first styling with Tailwind classes.
          </Text>
        </View>

        {/* Expo Image */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">Expo Image</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ~1.12.0</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            High-performance image component with caching and advanced features.
          </Text>
        </View>

        {/* Expo Linear Gradient */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">Expo Linear Gradient</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ~13.0.0</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            Provides linear gradient components for creating beautiful color transitions.
          </Text>
        </View>

        {/* Ionicons */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">Expo Vector Icons</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ^14.0.0</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            Icon set library including Ionicons, MaterialIcons, FontAwesome, and more.
          </Text>
        </View>

        {/* React Native Safe Area Context */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">Safe Area Context</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: 4.10.0</Text>
          <Text className="text-primary text-sm font-semibold mb-2">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5">
            Handles safe area insets on iOS devices (notch, home indicator, etc.).
          </Text>
        </View>

        {/* TypeScript */}
        <View className="bg-surface rounded-2xl p-4 mb-3">
          <Text className="text-text-primary font-bold text-base mb-1">TypeScript</Text>
          <Text className="text-text-secondary text-xs mb-2">Version: ~5.3.0</Text>
          <Text className="text-primary text-sm font-semibold mb-2">Apache License 2.0</Text>
          <Text className="text-text-secondary text-xs leading-5">
            Typed superset of JavaScript that compiles to plain JavaScript. Developed by Microsoft.
          </Text>
        </View>

        {/* MIT License Details */}
        <View className="bg-surface rounded-2xl p-4 mb-3 mt-4">
          <Text className="text-text-primary font-bold text-base mb-3">MIT License</Text>
          <Text className="text-text-secondary text-xs leading-5 mb-2">
            Permission is hereby granted, free of charge, to any person obtaining a copy of this 
            software and associated documentation files (the "Software"), to deal in the Software 
            without restriction, including without limitation the rights to use, copy, modify, 
            merge, publish, distribute, sublicense, and/or sell copies of the Software.
          </Text>
          <Text className="text-text-secondary text-xs leading-5">
            THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, 
            INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A 
            PARTICULAR PURPOSE AND NONINFRINGEMENT.
          </Text>
        </View>

        <Text className="text-text-secondary text-xs leading-5 text-center mt-4">
          For complete license texts and additional dependencies, please visit the respective 
          project repositories.
        </Text>
      </ScrollView>
    </SafeScreen>
  );
}