import type React from "react";
import { FormItem } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { FieldError } from "./field-error";

interface FieldShellProps {
	label?: string;
	children: React.ReactNode;
}

/** Label above the control, first error below. Must render inside a field component. */
export function FieldShell({ label, children }: FieldShellProps) {
	return (
		<FormItem>
			{label ? <Label>{label}</Label> : null}
			{children}
			<FieldError />
		</FormItem>
	);
}
