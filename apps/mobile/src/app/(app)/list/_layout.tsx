import { Slot } from "expo-router";
import { PlusIcon } from "phosphor-react-native";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/ui/button";
import { Header, HeaderRight, HeaderTitle } from "@/components/ui/header";

export default function ListLayout() {
	return (
		<SafeAreaView className="flex-1">
			<Header>
				<HeaderTitle>List</HeaderTitle>
				<HeaderRight>
					<Button variant="ghost" size="icon" icon={<PlusIcon />}></Button>
				</HeaderRight>
			</Header>
			<ScrollView>
				<Slot />
			</ScrollView>
		</SafeAreaView>
	);
}
