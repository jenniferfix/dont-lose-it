import "../global.css";
import * as SplashScreen from "expo-splash-screen";
import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { ApiProvider } from "@/lib/orpc";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
	return (
		<ApiProvider>
			<ThemeProvider defaultTheme="system">
				<AnimatedSplashOverlay />
				<AppTabs />
			</ThemeProvider>
		</ApiProvider>
	);
}
