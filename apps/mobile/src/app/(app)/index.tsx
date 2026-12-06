import { useAuth } from "@clerk/expo";
import { useHostedAuth } from "@clerk/expo/hosted-auth";
import { ActivityIndicator, Button, View } from "react-native";
import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { ThemedText } from "@/components/themed-text";

export default function Home() {
	const { isLoaded, isSignedIn } = useAuth({ treatPendingAsSignedOut: false });
	const { startHostedAuth } = useHostedAuth();

	const handleSignUp = async () => {
		try {
			await startHostedAuth({ mode: "sign-up" });
		} catch (error) {
			throw error;
		}
	};

	if (!isLoaded) {
		return <ActivityIndicator size="large" />;
	}

	if (isSignedIn) {
		return (
			<View>
				<ThemedText>Welcome</ThemedText>
			</View>
		);
	}
	return <Button title="Sign up" onPress={handleSignUp} />;
}
