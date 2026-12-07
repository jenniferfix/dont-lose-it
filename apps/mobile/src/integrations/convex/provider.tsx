import { useAuth } from "@clerk/expo";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import type React from "react";

const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL as string;

const convex = new ConvexReactClient(convexUrl, { unsavedChangesWarning: false });

export default function Provider({ children }: { children: React.ReactNode }) {
	return (
		<ConvexProviderWithClerk client={convex} useAuth={useAuth}>
			{children}
		</ConvexProviderWithClerk>
	);
}
