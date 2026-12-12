import { DateRangePicker, type DateRangePickerProps } from "@/components/ui/date-picker";
import { useFieldContext } from "./form-context";

/** Field value for `DateRangeField`. `end` is unset until the second date is picked. */
export interface DateRange {
	start: Date;
	end?: Date;
}

export type DateRangeFieldProps = Omit<
	DateRangePickerProps,
	"startDate" | "endDate" | "onRangeChange"
>;

export function DateRangeField(props: DateRangeFieldProps) {
	const field = useFieldContext<DateRange | undefined>();

	return (
		<DateRangePicker
			startDate={field.state.value?.start}
			endDate={field.state.value?.end}
			onRangeChange={(start, end) => {
				field.handleChange({ start, end });
				// Never takes focus, so each change counts as a blur (runs `onBlur` validators).
				field.handleBlur();
			}}
			{...props}
		/>
	);
}
