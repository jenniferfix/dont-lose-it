import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY as string;

export default function Provider({ children }: { children: React.ReactNode }) {
	return (
		<ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache} afterSignOutUrl="/">
			{children}
		</ClerkProvider>
	);
}
