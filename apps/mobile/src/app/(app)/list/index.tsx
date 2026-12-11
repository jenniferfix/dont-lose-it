import { ScrollView, View } from "react-native";
import { List, ListItem, ListItemDescription, ListItemTitle } from "@/components/ui/list";

export default function ItemList() {
	return (
		<ScrollView>
			<List>
				{Array.from({ length: 200 }).map((_, i) => (
					<ListItem key={i}>
						<View>
							<ListItemTitle>{i}</ListItemTitle>
							<ListItemDescription>{`Number ${i}`}</ListItemDescription>
						</View>
					</ListItem>
				))}
			</List>
		</ScrollView>
	);
}
