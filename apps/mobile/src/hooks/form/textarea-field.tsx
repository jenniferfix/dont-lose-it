import type React from "react";
import type { TextInput } from "react-native";
import { Textarea, type TextareaProps } from "@/components/ui/textarea";
import { FieldShell } from "./field-shell";
import { useFieldContext } from "./form-context";

export interface TextareaFieldProps
	extends Omit<TextareaProps, "value" | "defaultValue" | "onChangeText"> {
	label?: string;
	ref?: React.Ref<React.ComponentRef<typeof TextInput>>;
}

export function TextareaField({ label, onBlur, ...props }: TextareaFieldProps) {
	const field = useFieldContext<string>();

	return (
		<FieldShell label={label}>
			<Textarea
				value={field.state.value}
				onChangeText={field.handleChange}
				onBlur={(event) => {
					field.handleBlur();
					onBlur?.(event);
				}}
				accessibilityLabel={label}
				{...props}
			/>
		</FieldShell>
	);
}
