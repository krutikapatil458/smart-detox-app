import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
  ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function Home() {

  const router = useRouter();

  return (
    <ScrollView style={styles.container}>

      {/* 🔥 HERO SECTION */}
      <LinearGradient
        colors={["#1a0b3c", "#3b1fa0", "#5f2cff"]}
        style={styles.hero}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.logo}>Smart Detox</Text>
        </View>

        {/* MAIN CONTENT */}
        <View style={styles.heroContent}>

          {/* LEFT TEXT */}
          <View style={styles.left}>

            <Text style={styles.title}>
              Take Control of Your Time
            </Text>

            <Text style={styles.subtitle}>
              Track • Limit • Focus • Achieve
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push('/login')}
            >
              <Text style={styles.btnText}>Get Started</Text>
            </TouchableOpacity>

          </View>

          {/* RIGHT IMAGE */}
          <Image
            source={{
              uri: "https://cdn.dribbble.com/users/1787323/screenshots/14153829/media/3f7f0d6d4c1c6b2c7e1c4c7c9c7e1d3b.png"
            }}
            style={styles.image}
            resizeMode="contain"
          />

        </View>

      </LinearGradient>

      {/* 🔥 FEATURES SECTION */}
      <View style={styles.features}>

        <Text style={styles.sectionTitle}>Why Smart Detox?</Text>

        <View style={styles.cards}>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>🔒 Fully Secure</Text>
            <Text style={styles.cardText}>
              Your data is safe and protected
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>⚡ Easy to Use</Text>
            <Text style={styles.cardText}>
              Simple and user-friendly interface
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>💸 Low Effort</Text>
            <Text style={styles.cardText}>
              Manage screen time effortlessly
            </Text>
          </View>

        </View>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0f172a"
  },

  hero: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 40
  },

  header: {
    marginBottom: 20
  },

  logo: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold"
  },

  heroContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },

  left: {
    width: width * 0.5
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10
  },

  subtitle: {
    color: "#ccc",
    marginBottom: 20
  },

  button: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignSelf: "flex-start"
  },

  btnText: {
    color: "#3b1fa0",
    fontWeight: "bold"
  },

  image: {
    width: width * 0.4,
    height: 180
  },

  features: {
    padding: 20
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15
  },

  cards: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 12,
    width: "30%"
  },

  cardTitle: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 5
  },

  cardText: {
    color: "#aaa",
    fontSize: 12
  }

});