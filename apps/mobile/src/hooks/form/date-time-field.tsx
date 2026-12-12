import { DateTimePicker, type DateTimePickerProps } from "@/components/ui/time-picker";
import { useFieldContext } from "./form-context";

export type DateTimeFieldProps = Omit<DateTimePickerProps, "value" | "onChange">;

export function DateTimeField(props: DateTimeFieldProps) {
	const field = useFieldContext<Date | undefined>();

	return (
		<DateTimePicker
			value={field.state.value}
			onChange={(date) => {
				field.handleChange(date);
				// Never takes focus, so each change counts as a blur (runs `onBlur` validators).
				field.handleBlur();
			}}
			{...props}
		/>
	);
}
