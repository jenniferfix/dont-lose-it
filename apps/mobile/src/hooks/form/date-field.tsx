import { DatePicker, type DatePickerProps } from "@/components/ui/date-picker";
import { FieldShell } from "./field-shell";
import { useFieldContext } from "./form-context";

export interface DateFieldProps extends Omit<DatePickerProps, "value" | "onChange"> {
	label?: string;
}

export function DateField({ label, ...props }: DateFieldProps) {
	const field = useFieldContext<Date | undefined>();

	return (
		<FieldShell label={label}>
			<DatePicker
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
