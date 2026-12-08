import { useAuth } from "@clerk/expo";
import { useHostedAuth } from "@clerk/expo/hosted-auth";
import { ActivityIndicator, Button, View } from "react-native";
import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function Home() {
	const { isLoaded, isSignedIn } = useAuth({ treatPendingAsSignedOut: false });
	const { startHostedAuth } = useHostedAuth();

	if (!isLoaded) {
		return <ActivityIndicator size="large" />;
	}

	return (
		<ThemedView>
			<ThemedText>Welcome</ThemedText>
		</ThemedView>
	);
}
