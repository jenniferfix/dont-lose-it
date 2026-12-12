import { Toggle, type ToggleProps } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";
import { FieldShell } from "./field-shell";
import { useFieldContext } from "./form-context";

export interface ToggleFieldProps extends Omit<ToggleProps, "pressed" | "onPressedChange"> {
	label?: string;
}

export function ToggleField({ label, className, ...props }: ToggleFieldProps) {
	const field = useFieldContext<boolean>();

	return (
		<FieldShell label={label}>
			<Toggle
				pressed={field.state.value}
				onPressedChange={(pressed) => {
					field.handleChange(pressed);
					// Nothing to blur, so each press counts as one (runs `onBlur` validators).
					field.handleBlur();
				}}
				accessibilityLabel={label}
				// Don't stretch to the column's width.
				className={cn("self-start", className)}
				{...props}
			/>
		</FieldShell>
	);
}
