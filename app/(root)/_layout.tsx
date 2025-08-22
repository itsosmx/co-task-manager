import { Slot } from "expo-router";
import React from "react";
import { SafeAreaView, Text, View } from "react-native";

export default function HomeLayout() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="bg-primary px-6 py-4">
        <Text className="text-primary-foreground text-2xl font-bold mb-2">Task Manager</Text>
        <Text className="text-secondary">Stay organized and get things done!</Text>
      </View>
      <Slot />
    </SafeAreaView>
  );
}
