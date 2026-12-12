import { Checkbox, type CheckboxProps } from "@/components/ui/checkbox";
import { useFieldContext } from "./form-context";

export type CheckboxFieldProps = Omit<CheckboxProps, "checked" | "onCheckedChange">;

export function CheckboxField(props: CheckboxFieldProps) {
	const field = useFieldContext<boolean>();

	return (
		<Checkbox
			checked={field.state.value}
			onCheckedChange={(checked) => {
				field.handleChange(checked);
				// Never takes focus, so each change counts as a blur (runs `onBlur` validators).
				field.handleBlur();
			}}
			{...props}
		/>
	);
}
