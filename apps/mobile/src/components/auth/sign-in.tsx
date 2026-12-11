import { useHostedAuth } from "@clerk/expo/hosted-auth";
import * as Linking from "expo-linking";
import { Button } from "@/components/ui/button";
import { SOCIAL_AUTH_CALLBACK } from "@/lib/auth";

export function SignUpButton() {
	const { startHostedAuth } = useHostedAuth();

	return (
		<Button
			className="w-full"
			onPress={async () => {
				try {
					startHostedAuth({
						mode: "sign-up",
						redirectUrl: Linking.createURL(SOCIAL_AUTH_CALLBACK),
					});
				} catch (err) {
					console.error("Auth failed", err);
				}
			}}
		>
			Sign-up
		</Button>
	);
}
