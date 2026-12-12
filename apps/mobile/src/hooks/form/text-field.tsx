import type React from "react";
import type { TextInput } from "react-native";
import { Input, type InputProps } from "@/components/ui/input";
import { useFieldContext } from "./form-context";

export interface TextFieldProps
	extends Omit<InputProps, "value" | "defaultValue" | "onChangeText"> {
	/** Forwarded to the TextInput, e.g. to focus the next field from `onSubmitEditing`. */
	ref?: React.Ref<React.ComponentRef<typeof TextInput>>;
}

export function TextField({ onBlur, ...props }: TextFieldProps) {
	const field = useFieldContext<string>();

	return (
		<Input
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
