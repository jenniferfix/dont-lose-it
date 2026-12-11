import { TabList, TabSlot, Tabs, TabTrigger } from "expo-router/ui";
import { HouseIcon, ImageIcon, TreeViewIcon } from "phosphor-react-native";
import { TabBar, TabBarItem } from "@/components/ui/tab-bar";

export default function () {
	return (
		<Tabs>
			<TabSlot />
			<TabList asChild>
				<TabBar>
					<TabTrigger name="index" href="/" asChild>
						<TabBarItem icon={<HouseIcon size={20} />} label="Home" />
					</TabTrigger>
					<TabTrigger name="list" href="/list" asChild>
						<TabBarItem icon={<TreeViewIcon size={20} />} label="List" />
					</TabTrigger>
					<TabTrigger name="canvas" href="/canvas" asChild>
						<TabBarItem icon={<ImageIcon size={20} />} label="Canvas" />
					</TabTrigger>
				</TabBar>
			</TabList>
		</Tabs>
	);
}
