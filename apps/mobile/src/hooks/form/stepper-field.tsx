import { Stepper, type StepperProps } from "@/components/ui/stepper";
import { useFieldContext } from "./form-context";

export type StepperFieldProps = Omit<StepperProps, "value" | "onChange">;

export function StepperField(props: StepperFieldProps) {
	const field = useFieldContext<number>();

	return (
		<Stepper
			value={field.state.value}
			onChange={(value) => {
				field.handleChange(value);
				// Never takes focus, so each change counts as a blur (runs `onBlur` validators).
				field.handleBlur();
			}}
			{...props}
		/>
	);
}
