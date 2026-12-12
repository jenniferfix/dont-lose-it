import { DateRangePicker, type DateRangePickerProps } from "@/components/ui/date-picker";
import { FieldShell } from "./field-shell";
import { useFieldContext } from "./form-context";

/** Field value for `DateRangeField`. `end` is unset until the second date is picked. */
export interface DateRange {
	start: Date;
	end?: Date;
}

export interface DateRangeFieldProps
	extends Omit<DateRangePickerProps, "startDate" | "endDate" | "onRangeChange"> {
	label?: string;
}

export function DateRangeField({ label, ...props }: DateRangeFieldProps) {
	const field = useFieldContext<DateRange | undefined>();

	return (
		<FieldShell label={label}>
			<DateRangePicker
				startDate={field.state.value?.start}
				endDate={field.state.value?.end}
				onRangeChange={(start, end) => {
					field.handleChange({ start, end });
					// Nothing to blur, so each pick counts as one (runs `onBlur` validators).
					field.handleBlur();
				}}
				{...props}
			/>
		</FieldShell>
	);
}
