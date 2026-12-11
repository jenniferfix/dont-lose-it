import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Home() {
	const insets = useSafeAreaInsets();
	return (
		<View className="flex-1 gap-4 bg-background px-4" style={{ paddingTop: insets.top + 16 }}>
			<Text className="text-red-500">Welcome</Text>
		</View>
	);
}
