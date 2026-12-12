import { RadioGroup, RadioGroupItem, type RadioGroupProps } from "@/components/ui/radio-group";
import { useFieldContext } from "./form-context";

export interface RadioGroupOption {
	value: string;
	label: string;
	disabled?: boolean;
}

export interface RadioGroupFieldProps
	extends Omit<RadioGroupProps, "value" | "onValueChange" | "children"> {
	options: readonly RadioGroupOption[];
}

export function RadioGroupField({ options, ...props }: RadioGroupFieldProps) {
	const field = useFieldContext<string>();

	return (
		<RadioGroup
			value={field.state.value}
			onValueChange={(value) => {
				field.handleChange(value);
				// Never takes focus, so each change counts as a blur (runs `onBlur` validators).
				field.handleBlur();
			}}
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
	);
}
