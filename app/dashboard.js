import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput
} from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';

export default function Dashboard() {

  const apps = [
    { name: "Instagram", icon: <Ionicons name="logo-instagram" size={22} color="#E1306C" /> },
    { name: "YouTube", icon: <Ionicons name="logo-youtube" size={22} color="red" /> },
    { name: "WhatsApp", icon: <FontAwesome5 name="whatsapp" size={20} color="green" /> },
    { name: "Snapchat", icon: <FontAwesome5 name="snapchat" size={20} color="#FFFC00" /> },

    { name: "Spotify", icon: <FontAwesome5 name="spotify" size={22} color="#1DB954" /> },
    { name: "Facebook", icon: <FontAwesome5 name="facebook" size={22} color="#1877F2" /> },
    { name: "Telegram", icon: <FontAwesome5 name="telegram" size={22} color="#0088cc" /> },

    { name: "Netflix", icon: <Text style={{ fontSize: 18 }}>🎬</Text> },
    { name: "Hotstar", icon: <Text style={{ fontSize: 18 }}>📺</Text> }
  ];

  const [timeInput, setTimeInput] = useState({});
  const [remaining, setRemaining] = useState({});
  const [running, setRunning] = useState({});
  const [locked, setLocked] = useState({});
  const [message, setMessage] = useState(""); // ✅ NEW

  // ⏱ TIMER
  useEffect(() => {
    const interval = setInterval(() => {

      setRemaining(prev => {
        let updated = { ...prev };

        apps.forEach(appObj => {
          const app = appObj.name;

          if (running[app] && updated[app] > 0) {
            updated[app] -= 1;

            // ⛔ BLOCK
            if (updated[app] === 0) {
              setRunning(p => ({ ...p, [app]: false }));
              setLocked(p => ({ ...p, [app]: true }));

              // ✅ SHOW MESSAGE ON SCREEN
              setMessage(`${app} locked till 6 AM ⛔`);
            }
          }
        });

        return updated;
      });

    }, 60000);

    return () => clearInterval(interval);
  }, [running]);

  // ▶ OPEN
  const openApp = (app) => {

    if (locked[app]) {
      setMessage(`${app} is blocked till 6 AM 🔒`);
      return;
    }

    let time = parseInt(timeInput[app]);

    if (!remaining[app]) {
      if (!time) {
        setMessage("Enter time first");
        return;
      }
      setRemaining(p => ({ ...p, [app]: time }));
    }

    setRunning(p => ({ ...p, [app]: true }));

    // ✅ MESSAGE
    setMessage(`${app} opened successfully 🚀`);
  };

  // ⏸ CLOSE
  const closeApp = (app) => {

    setRunning(p => ({ ...p, [app]: false }));

    let remain = remaining[app] || 0;

    // ✅ MESSAGE
    setMessage(
      `You are closing ${app}\nRemaining time: ${remain} min ⏱`
    );
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>Smart Detox</Text>
      </View>

      {/* 🔥 MESSAGE BOX */}
      {message !== "" && (
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>{message}</Text>
        </View>
      )}

      {/* SECTION */}
      <Text style={styles.sectionTitle}>Set App Time Limits</Text>

      <View style={styles.grid}>
        {apps.map(appObj => {
          const app = appObj.name;

          return (
            <View key={app} style={styles.card}>

              <View style={styles.iconRow}>
                {appObj.icon}
                <Text style={styles.app}>{app}</Text>
              </View>

              <TextInput
                placeholder="Time (min)"
                placeholderTextColor="#aaa"
                keyboardType="numeric"
                style={styles.input}
                onChangeText={(val) =>
                  setTimeInput({ ...timeInput, [app]: val })
                }
              />

              <View style={styles.btnRow}>

                <TouchableOpacity
                  style={styles.openBtn}
                  onPress={() => openApp(app)}
                >
                  <Text style={styles.btnText}>OPEN</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={() => closeApp(app)}
                >
                  <Text style={styles.btnText}>CLOSE</Text>
                </TouchableOpacity>

              </View>

              <Text style={styles.status}>
                Remaining: {remaining[app] || 0} min
              </Text>

              {locked[app] && (
                <Text style={styles.lock}>
                  🔒 {app} locked till 6 AM
                </Text>
              )}

            </View>
          );
        })}
      </View>

    </ScrollView>
  );
}


// 🎨 STYLES
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0a0f2c",
    padding: 15
  },

  header: {
    marginBottom: 10
  },

  logo: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold"
  },

  // ✅ MESSAGE STYLE
  messageBox: {
    backgroundColor: "#1b1f4a",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15
  },

  messageText: {
    color: "#fff",
    fontSize: 13
  },

  sectionTitle: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 10
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },

  card: {
    width: "48%",
    backgroundColor: "#151a3a",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12
  },

  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8
  },

  app: {
    color: "#fff",
    marginLeft: 8
  },

  input: {
    backgroundColor: "#0f1433",
    color: "#fff",
    padding: 6,
    borderRadius: 8,
    marginBottom: 8
  },

  btnRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  openBtn: {
    backgroundColor: "#6a11cb",
    padding: 6,
    borderRadius: 6,
    width: "48%",
    alignItems: "center"
  },

  closeBtn: {
    backgroundColor: "#ff4d6d",
    padding: 6,
    borderRadius: 6,
    width: "48%",
    alignItems: "center"
  },

  btnText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold"
  },

  status: {
    marginTop: 5,
    color: "#aaa",
    fontSize: 12
  },

  lock: {
    color: "#ff4d6d",
    fontSize: 12,
    marginTop: 4,
    fontWeight: "bold"
  }

});