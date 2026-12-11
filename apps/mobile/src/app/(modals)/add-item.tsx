import React, { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Text } from "@/components/ui/text";

export default function AddItemModal() {
	return (
		<SafeAreaView className="flex-1 bg-background">
			<View className="px-6 pt-6 pb-3">
				<Text variant="h3" className="font-bold">
					Add Item
				</Text>
			</View>
			<ScrollView></ScrollView>
		</SafeAreaView>
	);
}
