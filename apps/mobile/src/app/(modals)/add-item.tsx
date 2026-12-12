import { router } from "expo-router";
import { Pressable, ScrollView, View } from "react-native";
import { Form, FormItem } from "@/components/ui/form";
import { Header, HeaderBackButton, HeaderLeft, HeaderTitle } from "@/components/ui/header";
import { KeyboardView } from "@/components/ui/keyboard-view";
import { SafeAreaView } from "@/components/ui/safe-area-view";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { FieldError, useAppForm } from "@/hooks/form";
import { descriptionZ, nameZ, scanCodeZ } from "@/lib/item";

export default function AddItemModal() {
	const form = useAppForm({
		defaultValues: {
			name: "",
			description: "",
			scanCode: "",
		},
	});
	return (
		<SafeAreaView className="flex-1 bg-background">
			<Header>
				<HeaderLeft>
					<HeaderBackButton
						onPress={() => (router.canGoBack() ? router.back() : router.replace("/list"))}
					/>
				</HeaderLeft>
				<HeaderTitle>Add Item</HeaderTitle>
			</Header>
			<KeyboardView>
				<form.AppForm>
					<ScrollView>
						<Form className="flex-1 py-2 px-4">
							<form.AppField
								name="name"
								validators={{
									onBlur: nameZ,
								}}
								children={(field) => (
									<field.FieldShell label="Name">
										<field.TextField placeholder="Your name" autoFocus />
									</field.FieldShell>
								)}
							/>
							<form.AppField
								name="description"
								children={(field) => (
									<field.FieldShell label="Description">
										<field.TextareaField rows={3} placeholder="Some description of your item" />
									</field.FieldShell>
								)}
							/>
							<form.AppField
								name="scanCode"
								children={(field) => (
									<FormItem>
										<field.Label>Scan code</field.Label>
										<field.TextField placeholder="a3cd2cc3-ff3e-4d98-9c33-e24b0caa179c" />
									</FormItem>
								)}
							/>
						</Form>
					</ScrollView>
				</form.AppForm>
			</KeyboardView>
		</SafeAreaView>
	);
}
