import { createFormHook } from "@tanstack/react-form";
import { Label } from "@/components/ui/label";
import { CheckboxField } from "./checkbox-field";
import { DateField } from "./date-field";
import { DateRangeField } from "./date-range-field";
import { DateTimeField } from "./date-time-field";
import { FieldShell } from "./field-shell";
import { fieldContext, formContext } from "./form-context";
import { RadioGroupField } from "./radio-group-field";
import { SliderField } from "./slider-field";
import { StepperField } from "./stepper-field";
import { SubmitButton } from "./submit-button";
import { SwitchField } from "./switch-field";
import { TextField } from "./text-field";
import { TextareaField } from "./textarea-field";
import { TimeField } from "./time-field";
import { ToggleField } from "./toggle-field";
import { ToggleGroupField } from "./toggle-group-field";

/**
 * `useAppForm` is `useForm` with the app's field/form components bound. The
 * field components (`field.TextField`, `field.SwitchField`, ...) are bare
 * controls; compose the layout around them with `field.FieldShell` (label +
 * control + error), `field.Label`, or anything else:
 *
 *   const form = useAppForm({ ...itemFormOptions, onSubmit: ... });
 *
 *   <form.AppField name="name">
 *     {(field) => (
 *       <field.FieldShell label="Name">
 *         <field.TextField placeholder="Passport" />
 *       </field.FieldShell>
 *     )}
 *   </form.AppField>
 *
 *   <form.AppForm><form.SubmitButton>Save</form.SubmitButton></form.AppForm>
 *
 * `withForm` splits a large form into typed child components. Share the
 * options between parent and child with `formOptions`:
 *
 *   export const itemFormOptions = formOptions({ defaultValues: { name: "" } });
 *
 *   export const ItemDetails = withForm({
 *     ...itemFormOptions, // only used for types
 *     props: { title: "Details" },
 *     render: function Render({ form, title }) {
 *       return (
 *         <form.AppField name="name">
 *           {(field) => (
 *             <field.FieldShell label={title}>
 *               <field.TextField />
 *             </field.FieldShell>
 *           )}
 *         </form.AppField>
 *       );
 *     },
 *   });
 *
 *   // in the parent: <ItemDetails form={form} title="Item" />
 */
export const { useAppForm, withForm } = createFormHook({
	fieldContext,
	formContext,
	fieldComponents: {
		// Layout
		FieldShell,
		Label,
		// Controls
		TextField,
		TextareaField,
		SwitchField,
		CheckboxField,
		RadioGroupField,
		SliderField,
		StepperField,
		ToggleField,
		ToggleGroupField,
		DateField,
		DateRangeField,
		TimeField,
		DateTimeField,
	},
	formComponents: {
		SubmitButton,
	},
});

export { formOptions } from "@tanstack/react-form";
export type { DateRange } from "./date-range-field";
export { FieldError } from "./field-error";
export { FieldShell } from "./field-shell";
export { useFieldContext, useFormContext } from "./form-context";
