import { Slider, type SliderProps } from "@/components/ui/slider";
import { useFieldContext } from "./form-context";

export type SliderFieldProps = Omit<SliderProps, "value" | "onValueChange">;

export function SliderField(props: SliderFieldProps) {
	const field = useFieldContext<number>();

	return (
		<Slider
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
