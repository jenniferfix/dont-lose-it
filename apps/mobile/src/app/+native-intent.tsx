import { SOCIAL_AUTH_CALLBACK } from "@/lib/auth";

export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }) {
	try {
		if (path.includes(SOCIAL_AUTH_CALLBACK)) {
			return initial ? "/" : null;
		}
		return path;
	} catch {
		return "/";
	}
}
