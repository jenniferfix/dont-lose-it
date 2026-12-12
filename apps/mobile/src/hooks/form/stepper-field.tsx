import { View } from "react-native";
import { FormItem } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Stepper, type StepperProps } from "@/components/ui/stepper";
import { Text } from "@/components/ui/text";
import { FieldError } from "./field-error";
import { useFieldContext } from "./form-context";

export interface StepperFieldProps extends Omit<StepperProps, "value" | "onChange"> {
	label: string;
	description?: string;
}

export function StepperField({ label, description, ...props }: StepperFieldProps) {
	const field = useFieldContext<number>();

	return (
		<FormItem>
			<View className="flex-row items-center justify-between gap-4">
				<View className="flex-1 gap-1">
					<Label className="mb-0">{label}</Label>
					{description ? <Text variant="muted">{description}</Text> : null}
				</View>
				<Stepper
					value={field.state.value}
					onChange={(value) => {
						field.handleChange(value);
						// Nothing to blur, so each step counts as one (runs `onBlur` validators).
						field.handleBlur();
					}}
					{...props}
				/>
			</View>
			<FieldError />
		</FormItem>
	);
}
