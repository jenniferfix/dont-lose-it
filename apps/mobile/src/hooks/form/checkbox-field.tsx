import { View } from "react-native";
import { Checkbox, type CheckboxProps } from "@/components/ui/checkbox";
import { FormItem } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { FieldError } from "./field-error";
import { useFieldContext } from "./form-context";

export interface CheckboxFieldProps extends Omit<CheckboxProps, "checked" | "onCheckedChange"> {
	label: string;
	description?: string;
}

export function CheckboxField({ label, description, disabled, ...props }: CheckboxFieldProps) {
	const field = useFieldContext<boolean>();

	const setValue = (checked: boolean) => {
		field.handleChange(checked);
		// A checkbox never takes focus, so treat each toggle as a blur: marks the
		// field as blurred and runs any `onBlur` validators.
		field.handleBlur();
	};

	return (
		<FormItem>
			<View className="flex-row items-center gap-1">
				{/* The Checkbox has a 48px touch target around a 20px box; pull it left
				    so the box lines up with the other fields' left edge. */}
				<View className="-ms-3.5">
					<Checkbox
						checked={field.state.value}
						onCheckedChange={setValue}
						disabled={disabled}
						accessibilityLabel={label}
						accessibilityHint={description}
						{...props}
					/>
				</View>
				{/* The Checkbox carries the label/hint for screen readers, so hide the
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
			</View>
			<FieldError />
		</FormItem>
	);
}
