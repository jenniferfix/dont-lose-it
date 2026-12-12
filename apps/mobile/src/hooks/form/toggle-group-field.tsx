import type React from "react";
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from "@/components/ui/toggle-group";
import { useFieldContext } from "./form-context";

export interface ToggleGroupOption {
	value: string;
	/** Text or an icon. */
	label: React.ReactNode;
	/** Needed when `label` isn't plain text. */
	accessibilityLabel?: string;
	disabled?: boolean;
}

export interface ToggleGroupFieldProps
	extends Omit<ToggleGroupProps, "value" | "onValueChange" | "children"> {
	options: readonly ToggleGroupOption[];
}

export function ToggleGroupField({ options, ...props }: ToggleGroupFieldProps) {
	const field = useFieldContext<string>();

	return (
		<ToggleGroup
			value={field.state.value}
			onValueChange={(value) => {
				field.handleChange(value);
				// Never takes focus, so each change counts as a blur (runs `onBlur` validators).
				field.handleBlur();
			}}
			{...props}
		>
			{options.map((option) => (
				<ToggleGroupItem
					key={option.value}
					value={option.value}
					accessibilityLabel={option.accessibilityLabel}
					disabled={option.disabled}
				>
					{option.label}
				</ToggleGroupItem>
			))}
		</ToggleGroup>
	);
}
