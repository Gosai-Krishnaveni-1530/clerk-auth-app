import { useUser } from "@clerk/clerk-expo";
import { StyleSheet, Text, View } from "react-native";

export default function Home() {
  const { user } = useUser();

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Welcome to the App!</Text>
      <Text style={styles.subtitle}>Hello, {user?.firstName || user?.username || 'User'}!</Text>
      <Text style={styles.description}>
        This is your home screen. Navigate to the Profile tab to view your details and logout.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 20,
    marginBottom: 20,
    color: '#666',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#888',
    lineHeight: 24,
  },
});
