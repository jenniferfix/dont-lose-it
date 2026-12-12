import { Switch, type SwitchProps } from "@/components/ui/switch";
import { useFieldContext } from "./form-context";

export type SwitchFieldProps = Omit<SwitchProps, "value" | "onValueChange">;

export function SwitchField(props: SwitchFieldProps) {
	const field = useFieldContext<boolean>();

	return (
		<Switch
			value={field.state.value}
			onValueChange={(value) => {
				field.handleChange(value);
				// Never takes focus, so each change counts as a blur (runs `onBlur` validators).
				field.handleBlur();
			}}
			{...props}
		/>
	);
}
