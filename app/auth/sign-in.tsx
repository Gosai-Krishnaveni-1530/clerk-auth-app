import { useClerk, useSignIn } from "@clerk/clerk-expo";
import { router } from "expo-router";
import { useState } from "react";
import { Button, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function SignIn() {
  const { signIn, isLoaded } = useSignIn();
  const { setActive } = useClerk();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [needsSecondFactor, setNeedsSecondFactor] = useState(false);

  const onSignIn = async () => {
    if (!isLoaded) return;

    try {
      const result = await signIn.create({
        identifier: email,
        password,
      });

      console.log("SIGN IN STATUS:", result.status);

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        router.replace("/(tabs)");
      } else if (result.status === "needs_second_factor") {
        setNeedsSecondFactor(true);
        alert("Please check your email for the verification code.");
      } else {
        alert("Sign-in incomplete. Status: " + result.status);
      }
    } catch (err: any) {
      console.log("SIGN IN ERROR:", JSON.stringify(err, null, 2));
      alert(err?.errors?.[0]?.message || "Sign in failed");
    }
  };

  const onVerifySecondFactor = async () => {
    if (!isLoaded || !signIn) return;

    try {
      const result = await signIn.attemptSecondFactor({
        strategy: "email_code",
        code,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        router.replace("/(tabs)");
      } else {
        alert("Verification failed. Please try again.");
      }
    } catch (err: any) {
      console.log("VERIFICATION ERROR:", JSON.stringify(err, null, 2));
      alert(err?.errors?.[0]?.message || "Verification failed");
    }
  };

  if (needsSecondFactor) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Verify Your Identity</Text>
        <Text style={styles.subtitle}>
          We've sent a verification code to your email. Please enter it below.
        </Text>

        <TextInput
          placeholder="Verification Code"
          value={code}
          onChangeText={setCode}
          style={styles.input}
          keyboardType="numeric"
        />

        <Button title="Verify" onPress={onVerifySecondFactor} />

        <Pressable onPress={() => setNeedsSecondFactor(false)}>
          <Text style={styles.backText}>Back to Sign In</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <Button title="Sign In" onPress={onSignIn} />

      <Pressable onPress={() => router.push("/auth/sign-up")}>
        <Text style={styles.linkText}>
          Don't have an account? Sign Up
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
    lineHeight: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  linkText: {
    marginTop: 20,
    color: "blue",
    textAlign: 'center',
    fontSize: 16,
  },
  backText: {
    marginTop: 20,
    color: "#666",
    textAlign: 'center',
    fontSize: 16,
  },
});
