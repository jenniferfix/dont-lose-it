import { View } from "react-native";
import { FormItem } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Slider, type SliderProps } from "@/components/ui/slider";
import { Text } from "@/components/ui/text";
import { FieldError } from "./field-error";
import { useFieldContext } from "./form-context";

export interface SliderFieldProps extends Omit<SliderProps, "value" | "onValueChange"> {
	label?: string;
	/** Formats the value shown beside the label. Pass `null` to hide it. */
	formatValue?: ((value: number) => string) | null;
}

export function SliderField({ label, formatValue = String, ...props }: SliderFieldProps) {
	const field = useFieldContext<number>();

	return (
		<FormItem>
			{label || formatValue ? (
				// Label's own bottom margin moves to the row so the value lines up with it.
				<View className="mb-2 flex-row items-center justify-between gap-4">
					<Label className="mb-0">{label}</Label>
					{formatValue ? <Text variant="muted">{formatValue(field.state.value)}</Text> : null}
				</View>
			) : null}
			<Slider
				value={field.state.value}
				onValueChange={(value) => {
					field.handleChange(value);
					// Nothing to blur, so each change counts as one (runs `onBlur` validators).
					field.handleBlur();
				}}
				accessibilityLabel={label}
				{...props}
			/>
			<FieldError />
		</FormItem>
	);
}
