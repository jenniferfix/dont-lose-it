import { z } from "zod";

const MAX_STRING_LENGTH = 250;

export const fieldStringZ = z
	.string()
	.max(MAX_STRING_LENGTH, { error: `Max string length is ${MAX_STRING_LENGTH}` });
