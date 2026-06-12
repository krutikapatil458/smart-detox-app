import React, { useState, useEffect } from "react";
import { View, Text, Button } from "react-native";
import EmergencyScreen from "./EmergencyScreen";

const limits = {
  study: 6 * 60 * 60,
  entertainment: 2 * 60 * 60,
  work: 10 * 60 * 60,
  game: 2 * 60 * 60,
};

export default function TimerScreen({ mode }) {
  const [time, setTime] = useState(0);
  const [emergency, setEmergency] = useState(false);
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [emergencyTime, setEmergencyTime] = useState(0);

  const limit = limits[mode];

  // normal timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // emergency timer
  useEffect(() => {
    if (emergencyActive) {
      const interval = setInterval(() => {
        setEmergencyTime((t) => t + 1);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [emergencyActive]);

  // auto emergency end (2 hrs)
  if (emergencyTime >= 2 * 60 * 60) {
    alert("Emergency Ended 🔒");
    setEmergencyActive(false);
  }

  // LOCK SCREEN
  if (time >= limit && !emergencyActive && !emergency) {
    return (
      <View style={{ padding: 20 }}>
        <Text>❌ Time Over - App Locked</Text>

        <Button
          title="🚨 Emergency Access"
          onPress={() => setEmergency(true)}
        />
      </View>
    );
  }

  // EMERGENCY SCREEN
  if (emergency) {
    return (
      <EmergencyScreen
        onAllow={() => {
          setEmergency(false);
          setEmergencyActive(true);
          setEmergencyTime(0);
        }}
      />
    );
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>Mode: {mode}</Text>
      <Text>Used Time: {time} sec</Text>
      <Text>Limit: {limit} sec</Text>

      {time > limit * 0.8 && <Text>⚠️ You are near limit</Text>}
    </View>
  );
}