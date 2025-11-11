import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import "react-native-reanimated";

export default function RootLayout() {
  return (
    <>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: "Video freeze repro",
            headerLargeTitle: true,
            headerTransparent: true,
          }}
        />
      </Stack>
      <StatusBar style="dark" />
    </>
  );
}
