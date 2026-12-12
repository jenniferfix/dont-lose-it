import type React from "react";
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from "@/components/ui/toggle-group";
import { FieldShell } from "./field-shell";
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
	label?: string;
	options: readonly ToggleGroupOption[];
}

export function ToggleGroupField({ label, options, ...props }: ToggleGroupFieldProps) {
	const field = useFieldContext<string>();

	const setValue = (value: string) => {
		field.handleChange(value);
		// Nothing to blur, so each pick counts as one (runs `onBlur` validators).
		field.handleBlur();
	};

	return (
		<FieldShell label={label}>
			<ToggleGroup
				value={field.state.value}
				onValueChange={setValue}
				accessibilityLabel={label}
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
		</FieldShell>
	);
}
