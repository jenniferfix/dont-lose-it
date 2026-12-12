import { View } from "react-native";
import { FormItem } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Switch, type SwitchProps } from "@/components/ui/switch";
import { Text } from "@/components/ui/text";
import { FieldError } from "./field-error";
import { useFieldContext } from "./form-context";

export interface SwitchFieldProps extends Omit<SwitchProps, "value" | "onValueChange"> {
	label: string;
	description?: string;
}

export function SwitchField({ label, description, disabled, ...props }: SwitchFieldProps) {
	const field = useFieldContext<boolean>();

	const setValue = (value: boolean) => {
		field.handleChange(value);
		// A switch never takes focus, so treat each toggle as a blur: marks the
		// field as blurred and runs any `onBlur` validators.
		field.handleBlur();
	};

	return (
		<FormItem>
			<View className="flex-row items-center justify-between gap-4">
				{/* The Switch carries the label/hint for screen readers, so hide the
				    visible text from them to avoid announcing it twice. */}
				<View
					className="flex-1 gap-1"
					accessibilityElementsHidden
					importantForAccessibility="no-hide-descendants"
				>
					<Label
						className="mb-0"
						onPress={disabled ? undefined : () => setValue(!field.state.value)}
					>
						{label}
					</Label>
					{description ? <Text variant="muted">{description}</Text> : null}
				</View>
				<Switch
					value={field.state.value}
					onValueChange={setValue}
					disabled={disabled}
					accessibilityLabel={label}
					accessibilityHint={description}
					{...props}
				/>
			</View>
			<FieldError />
		</FormItem>
	);
}
