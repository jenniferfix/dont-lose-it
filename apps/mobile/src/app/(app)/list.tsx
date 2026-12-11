import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "@/components/ui/text";

export default function ItemList() {
	return (
		<SafeAreaView className="flex-1">
			<ScrollView className="flex-1">
				<Text variant="h2">List</Text>
			</ScrollView>
		</SafeAreaView>
	);
}
