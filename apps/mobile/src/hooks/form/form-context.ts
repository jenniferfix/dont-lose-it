import { createFormHookContexts } from "@tanstack/react-form";

// Kept separate from `index.ts` so field/form components can import these
// without importing the hook that registers them (avoids a circular import).
export const { fieldContext, formContext, useFieldContext, useFormContext } =
	createFormHookContexts();
