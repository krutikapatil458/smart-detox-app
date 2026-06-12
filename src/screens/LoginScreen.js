import React, { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import axios from "axios";
import Dashboard from "./Dashboard";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const login = async () => {
    try {
      await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      setLoggedIn(true);
    } catch (err) {
      alert("Invalid login");
    }
  };

  if (loggedIn) return <Dashboard />;

  return (
    <View style={{ padding: 20 }}>
      <Text>Login</Text>

      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Password" secureTextEntry onChangeText={setPassword} />

      <Button title="Login" onPress={login} />
    </View>
  );
}