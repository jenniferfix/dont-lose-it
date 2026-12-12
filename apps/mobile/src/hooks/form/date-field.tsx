import { DatePicker, type DatePickerProps } from "@/components/ui/date-picker";
import { useFieldContext } from "./form-context";

export type DateFieldProps = Omit<DatePickerProps, "value" | "onChange">;

export function DateField(props: DateFieldProps) {
	const field = useFieldContext<Date | undefined>();

	return (
		<DatePicker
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
