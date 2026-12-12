import "../global.css";
import { PortalHost } from "@rn-primitives/portal";
import { useConvexAuth } from "convex/react";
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
					<RootNavigator />
					<PortalHost />
				</ThemeProvider>
			</ConvexProvider>
		</ClerkProvider>
	);
}

function RootNavigator() {
	const { isLoading, isAuthenticated } = useConvexAuth();

	if (isLoading) return <AnimatedSplashOverlay />;

	return (
		<>
			<AnimatedSplashOverlay />
			<Stack>
				<Stack.Protected guard={!!isAuthenticated}>
					<Stack.Screen name="(app)" options={{ headerShown: false }} />
				</Stack.Protected>
				<Stack.Protected guard={!!isAuthenticated}>
					<Stack.Screen name="(modals)/add-item" options={{ headerShown: false }} />
				</Stack.Protected>
				<Stack.Protected guard={!isAuthenticated}>
					<Stack.Screen name="sign-in" options={{ headerShown: false }} />
				</Stack.Protected>
			</Stack>
		</>
	);
}
