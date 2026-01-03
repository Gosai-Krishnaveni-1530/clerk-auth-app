import { useClerk, useSignUp } from "@clerk/clerk-expo";
import { router } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function SignUp() {
  const { signUp, isLoaded } = useSignUp();
  const { setActive } = useClerk();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSignUp = async (): Promise<void> => {
    if (!isLoaded) return;

    try {
      // Create sign-up attempt
      const result = await signUp.create({
        emailAddress: email,
        password,
      });

      console.log("SIGN UP STATUS:", result.status);
      console.log("SIGN UP RESULT:", JSON.stringify(result, null, 2));

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        alert("Account created successfully!");
        router.replace("/(tabs)");
      } else if (result.status === "missing_requirements") {
        // Handle missing requirements - prepare email verification
        await signUp.prepareEmailAddressVerification({
          strategy: "email_code",
        });
        alert("Additional verification required. Please check your email for verification instructions.");
        router.replace("/auth/verify-email");
      } else {
        alert("Sign up incomplete. Status: " + result.status);
      }

    } catch (err: any) {
      console.log("SIGN UP ERROR:", JSON.stringify(err, null, 2));
      alert(err?.errors?.[0]?.message || "Sign up failed");
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Sign Up</Text>

      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Create Account" onPress={onSignUp} />
    </View>
  );
}
