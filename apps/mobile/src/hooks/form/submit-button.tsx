import { useSelector } from "@tanstack/react-form";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useFormContext } from "./form-context";

export type SubmitButtonProps = Omit<ButtonProps, "onPress" | "loading">;

/** Submits the form; shows a spinner while submitting and disables itself while invalid. */
export function SubmitButton({ children = "Submit", disabled, ...props }: SubmitButtonProps) {
	const form = useFormContext();
	const canSubmit = useSelector(form.store, (state) => state.canSubmit);
	const isSubmitting = useSelector(form.store, (state) => state.isSubmitting);

	return (
		<Button
			loading={isSubmitting}
			disabled={disabled || !canSubmit}
			onPress={() => form.handleSubmit()}
			{...props}
		>
			{children}
		</Button>
	);
}
