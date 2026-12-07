import { useHostedAuth } from "@clerk/expo/hosted-auth";
import * as Linking from "expo-linking";
import { Button } from "react-native";

export default function SignIn() {
	const { startHostedAuth } = useHostedAuth();

	return (
		<Button
			title="Sign up"
			onPress={() =>
				startHostedAuth({ mode: "sign-up", redirectUrl: Linking.createURL("hosted-auth-callback") })
			}
		/>
	);
}
