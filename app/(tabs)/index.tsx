import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ padding: 30 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Smart Detox App 🚀
      </Text>

      <Button title="Login" onPress={() => router.push('/login' as any)} />
      <Button title="Dashboard" onPress={() => router.push('dashboard' as any)} />
    </View>
  );
}