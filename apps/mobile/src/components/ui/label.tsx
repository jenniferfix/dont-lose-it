import { cn } from "cn";
import type React from "react";
import { Text } from "react-native";

export interface LabelProps extends React.ComponentPropsWithoutRef<typeof Text> {
	className?: string;
}

export function Label({ className, ...props }: LabelProps) {
	return (
		<Text
			className={cn("text-sm font-medium text-foreground leading-none mb-2", className)}
			{...props}
		/>
	);
}
