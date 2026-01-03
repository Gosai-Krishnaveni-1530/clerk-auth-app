import { SignedIn, SignedOut } from "@clerk/clerk-expo";
import { Redirect, Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <>
      <SignedOut>
        <Redirect href="/auth/sign-in" />
      </SignedOut>

      <SignedIn>
        <Tabs>
          <Tabs.Screen
            name="index"
            options={{ title: "Home" }}
          />
          <Tabs.Screen
            name="profile"
            options={{ title: "Profile" }}
          />
        </Tabs>
      </SignedIn>
    </>
  );
}
