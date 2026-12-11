import { View, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

const bg = {
	background: "bg-background",
	backgroundElement: "bg-secondary",
	backgroundSelected: "bg-selected",
};

export type ThemedViewProps = ViewProps & { type?: keyof typeof bg };

export function ThemedView({ className, type = "background", ...rest }: ThemedViewProps) {
	return <View className={cn(bg[type], className)} {...rest} />;
}
