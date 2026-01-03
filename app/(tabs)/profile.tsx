import { useAuth, useUser } from "@clerk/clerk-expo";
import { Button, Text, View } from "react-native";

export default function Profile() {
  const { user } = useUser();
  const { signOut } = useAuth();

  return (
    <View>
      <Text>User ID: {user?.id}</Text>
      <Text>Email: {user?.primaryEmailAddress?.emailAddress}</Text>

      <Button title="Logout" onPress={() => signOut()} />
    </View>
  );
}
