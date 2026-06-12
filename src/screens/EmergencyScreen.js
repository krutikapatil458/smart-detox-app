import React, { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";

export default function EmergencyScreen({ onAllow }) {
  const [reason, setReason] = useState("");

  return (
    <View style={{ padding: 20 }}>
      <Text>🚨 Emergency Mode</Text>

      <TextInput
        placeholder="Enter reason"
        onChangeText={setReason}
        style={{ borderWidth: 1 }}
      />

      <Button
        title="Grant 2 Hours Access"
        onPress={() => {
          if (reason.length < 5) {
            alert("Enter valid reason");
            return;
          }

          onAllow();
        }}
      />
    </View>
  );
}