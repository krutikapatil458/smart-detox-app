import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function Login() {

  const router = useRouter();

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >

      {/* MAIN CARD */}
      <View style={styles.card}>

        {/* LEFT PANEL */}
        <LinearGradient
          colors={["#3a0ca3", "#4361ee"]}
          style={styles.left}
        >
          <Text style={styles.logo}>Smart Detox</Text>

          <Text style={styles.welcome}>
            Hello,{'\n'}Welcome!
          </Text>

          <Text style={styles.desc}>
            Manage your screen time smartly and improve focus
          </Text>

          <TouchableOpacity style={styles.leftBtn}>
            <Text style={styles.leftBtnText}>Learn More</Text>
          </TouchableOpacity>

        </LinearGradient>

        {/* RIGHT PANEL */}
        <View style={styles.right}>

          <Text style={styles.loginTitle}>Login</Text>

          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            style={styles.input}
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry
            style={styles.input}
          />

          <View style={styles.row}>
            <Text style={styles.remember}>Remember me</Text>
            <Text style={styles.forgot}>Forgot?</Text>
          </View>

          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => router.push('/dashboard')}
          >
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          <Text style={styles.signup}>
            Not a member? <Text style={{ color: "#4361ee" }}>Sign up</Text>
          </Text>

        </View>

      </View>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  card: {
    width: width * 0.9,
    height: 300,
    flexDirection: "row",
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 10
  },

  left: {
    width: "45%",
    padding: 20,
    justifyContent: "center"
  },

  logo: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 10
  },

  welcome: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10
  },

  desc: {
    color: "#ddd",
    fontSize: 12,
    marginBottom: 15
  },

  leftBtn: {
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 20,
    alignItems: "center",
    width: 100
  },

  leftBtnText: {
    color: "#3a0ca3",
    fontWeight: "bold",
    fontSize: 12
  },

  right: {
    width: "55%",
    padding: 20,
    justifyContent: "center"
  },

  loginTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 8,
    borderRadius: 8,
    marginBottom: 8
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10
  },

  remember: {
    fontSize: 12,
    color: "#555"
  },

  forgot: {
    fontSize: 12,
    color: "#4361ee"
  },

  loginBtn: {
    backgroundColor: "#4361ee",
    padding: 10,
    borderRadius: 8,
    alignItems: "center"
  },

  loginText: {
    color: "#fff",
    fontWeight: "bold"
  },

  signup: {
    marginTop: 10,
    fontSize: 12,
    textAlign: "center",
    color: "#555"
  }

});