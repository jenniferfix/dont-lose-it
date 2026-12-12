import { Link, Slot } from "expo-router";
import { PlusIcon } from "phosphor-react-native";
import { ScrollView } from "react-native";
import { Button } from "@/components/ui/button";
import { Header, HeaderRight, HeaderTitle } from "@/components/ui/header";
import { SafeAreaView } from "@/components/ui/safe-area-view";

export default function ListLayout() {
	return (
		<SafeAreaView className="flex-1">
			<Header>
				<HeaderTitle>List</HeaderTitle>
				<HeaderRight>
					<Link href="/(modals)/add-item" asChild>
						<Button
							variant="ghost"
							size="icon"
							icon={<PlusIcon />}
							onPress={(e) => {
								//
							}}
						/>
					</Link>
				</HeaderRight>
			</Header>
			<ScrollView>
				<Slot />
			</ScrollView>
		</SafeAreaView>
	);
}
