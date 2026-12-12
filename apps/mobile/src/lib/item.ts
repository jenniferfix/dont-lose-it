import { z } from "zod";
import { fieldStringZ } from "./primitives";

export const nameZ = fieldStringZ.min(1, { error: "Name is required" });
export const descriptionZ = z.string();
export const scanCodeZ = fieldStringZ;
