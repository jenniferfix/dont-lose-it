import { TimePicker, type TimePickerProps } from "@/components/ui/time-picker";
import { FieldShell } from "./field-shell";
import { useFieldContext } from "./form-context";

export interface TimeFieldProps extends Omit<TimePickerProps, "value" | "onChange"> {
	label?: string;
}

export function TimeField({ label, ...props }: TimeFieldProps) {
	const field = useFieldContext<Date | undefined>();

	return (
		<FieldShell label={label}>
			<TimePicker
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
