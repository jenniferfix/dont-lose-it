import { RadioGroup, RadioGroupItem, type RadioGroupProps } from "@/components/ui/radio-group";
import { FieldShell } from "./field-shell";
import { useFieldContext } from "./form-context";

export interface RadioGroupOption {
	value: string;
	label: string;
	disabled?: boolean;
}

export interface RadioGroupFieldProps
	extends Omit<RadioGroupProps, "value" | "onValueChange" | "children"> {
	label?: string;
	options: readonly RadioGroupOption[];
}

export function RadioGroupField({ label, options, ...props }: RadioGroupFieldProps) {
	const field = useFieldContext<string>();

	const setValue = (value: string) => {
		field.handleChange(value);
		// Nothing to blur, so each pick counts as one (runs `onBlur` validators).
		field.handleBlur();
	};

	return (
		<FieldShell label={label}>
			<RadioGroup
				value={field.state.value}
				onValueChange={setValue}
				accessibilityLabel={label}
				{...props}
			>
				{options.map((option) => (
					<RadioGroupItem
						key={option.value}
						value={option.value}
						label={option.label}
						disabled={option.disabled}
					/>
				))}
			</RadioGroup>
		</FieldShell>
	);
}
