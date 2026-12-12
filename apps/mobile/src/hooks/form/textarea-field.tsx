import type React from "react";
import type { TextInput } from "react-native";
import { Textarea, type TextareaProps } from "@/components/ui/textarea";
import { useFieldContext } from "./form-context";

export interface TextareaFieldProps
	extends Omit<TextareaProps, "value" | "defaultValue" | "onChangeText"> {
	ref?: React.Ref<React.ComponentRef<typeof TextInput>>;
}

export function TextareaField({ onBlur, ...props }: TextareaFieldProps) {
	const field = useFieldContext<string>();

	return (
		<Textarea
			value={field.state.value}
			onChangeText={field.handleChange}
			onBlur={(event) => {
				field.handleBlur();
				onBlur?.(event);
			}}
			{...props}
		/>
	);
}
