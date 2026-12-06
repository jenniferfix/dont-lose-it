import "../global.css";
import { ClerkProvider, useAuth } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { ApiProvider } from "@/lib/orpc";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY as string;

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	return (
		<ApiProvider>
			<ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
				<ThemeProvider defaultTheme="system">
					{/* <AnimatedSplashOverlay /> */}
					{/* <AppTabs /> */}
					<RootNavigator />
				</ThemeProvider>
			</ClerkProvider>
		</ApiProvider>
	);
}

function RootNavigator() {
	const { isLoaded, isSignedIn } = useAuth({ treatPendingAsSignedOut: false });

	if (!isLoaded) return null;

	return (
		<>
			<AnimatedSplashOverlay />
			<Stack>
				<Stack.Protected guard={!!isSignedIn}>
					<Stack.Screen name="(app)" />
				</Stack.Protected>
				<Stack.Protected guard={!isSignedIn}>
					<Stack.Screen name="sign-in" />
				</Stack.Protected>
			</Stack>
		</>
	);
}
