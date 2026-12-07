import "../global.css";
import { useAuth } from "@clerk/expo";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { ThemeProvider } from "@/components/ui/theme-provider";
import ClerkProvider from "@/integrations/clerk/provider";
import ConvexProvider from "@/integrations/convex/provider";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	return (
		<ClerkProvider>
			<ConvexProvider>
				<ThemeProvider defaultTheme="system">
					{/* <AnimatedSplashOverlay /> */}
					{/* <AppTabs /> */}
					<RootNavigator />
				</ThemeProvider>
			</ConvexProvider>
		</ClerkProvider>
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
