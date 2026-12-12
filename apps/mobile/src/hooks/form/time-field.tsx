import { TimePicker, type TimePickerProps } from "@/components/ui/time-picker";
import { useFieldContext } from "./form-context";

export type TimeFieldProps = Omit<TimePickerProps, "value" | "onChange">;

export function TimeField(props: TimeFieldProps) {
	const field = useFieldContext<Date | undefined>();

	return (
		<TimePicker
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
