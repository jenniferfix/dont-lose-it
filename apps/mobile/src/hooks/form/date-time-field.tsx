import { DateTimePicker, type DateTimePickerProps } from "@/components/ui/time-picker";
import { FieldShell } from "./field-shell";
import { useFieldContext } from "./form-context";

export interface DateTimeFieldProps extends Omit<DateTimePickerProps, "value" | "onChange"> {
	label?: string;
}

export function DateTimeField({ label, ...props }: DateTimeFieldProps) {
	const field = useFieldContext<Date | undefined>();

	return (
		<FieldShell label={label}>
			<DateTimePicker
				value={field.state.value}
				onChange={(date) => {
					field.handleChange(date);
					// Nothing to blur, so each pick counts as one (runs `onBlur` validators).
					field.handleBlur();
				}}
				{...props}
			/>
		</FieldShell>
	);
}
