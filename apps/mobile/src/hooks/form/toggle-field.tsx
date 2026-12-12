import { Toggle, type ToggleProps } from "@/components/ui/toggle";
import { useFieldContext } from "./form-context";

export type ToggleFieldProps = Omit<ToggleProps, "pressed" | "onPressedChange">;

export function ToggleField(props: ToggleFieldProps) {
	const field = useFieldContext<boolean>();

	return (
		<Toggle
			pressed={field.state.value}
			onPressedChange={(pressed) => {
				field.handleChange(pressed);
				// Never takes focus, so each change counts as a blur (runs `onBlur` validators).
				field.handleBlur();
			}}
			{...props}
		/>
	);
}
