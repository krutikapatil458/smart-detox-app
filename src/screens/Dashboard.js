import React from "react";
import { View, Text, Button } from "react-native";
import TimerScreen from "./TimerScreen";

export default function Dashboard() {
  const [mode, setMode] = React.useState(null);

  if (mode) return <TimerScreen mode={mode} />;

  return (
    <View style={{ padding: 20 }}>
      <Text>Select Mode</Text>

      <Button title="Study (6 hrs)" onPress={() => setMode("study")} />
      <Button title="Entertainment (2 hrs)" onPress={() => setMode("entertainment")} />
      <Button title="Work (10 hrs)" onPress={() => setMode("work")} />
      <Button title="Gaming (2 hrs)" onPress={() => setMode("game")} />
    </View>
  );
}