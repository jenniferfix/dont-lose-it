import { View } from "react-native";
import { SignUpButton } from "@/components/auth/sign-in";
import { Text } from "@/components/ui/text";

export default function SignIn() {
	return (
		<View className="flex-1 bg-background items-center justify-center gap-6  px-6">
			<Text variant="h2">Sign in to continue</Text>
			<SignUpButton />
		</View>
	);
}
