import { useSelector } from "@tanstack/react-form";
import { Text } from "react-native";
import { useFieldContext } from "./form-context";

// Validators can return strings, and Standard Schema validators (zod) return
// issue objects with a `message`.
function toMessage(error: unknown): string | undefined {
	if (typeof error === "string") return error;
	if (
		typeof error === "object" &&
		error !== null &&
		"message" in error &&
		typeof error.message === "string"
	) {
		return error.message;
	}
	return undefined;
}

/**
 * Shows the current field's first error, styled like aniui's `FormMessage`
 * (which reads errors from aniui's own form state, not TanStack's).
 * Must render inside a field component.
 */
export function FieldError() {
	const field = useFieldContext<unknown>();
	const message = useSelector(field.store, (state) => {
		for (const error of state.meta.errors) {
			const msg = toMessage(error);
			if (msg) return msg;
		}
		return undefined;
	});

	if (!message) return null;

	return (
		<Text className="text-destructive text-sm" accessibilityRole="alert">
			{message}
		</Text>
	);
}
