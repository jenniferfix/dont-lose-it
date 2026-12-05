import "../global.css";
import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { ApiProvider } from "@/lib/orpc";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY as string;

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
	return (
		<ApiProvider>
			<ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
				<ThemeProvider defaultTheme="system">
					{/* <AnimatedSplashOverlay /> */}
					{/* <AppTabs /> */}
					<Slot />
				</ThemeProvider>
			</ClerkProvider>
		</ApiProvider>
	);
}
