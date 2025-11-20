import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>

      {/* LOGO SUPERIOR */}
      <Image
        source={{
          uri: "https://uvirtual-cloud.uce.edu.ec/pluginfile.php/1/theme_lambda/logo/1749137089/sellos-uce.png",
        }}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* TÍTULO */}
      <Text style={styles.title}>DISPOSITIVOS MÓVILES</Text>

      {/* ESPACIO */}
      <View style={{ flex: 1 }} />

      {/* BOTONES INFERIORES */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navText}>≡</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navText}>○</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navText}>‹</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#182848",
    alignItems: "center",
    paddingTop: 50,
  },

  logo: {
    width: 180,
    height: 180,
  },

  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 20,
  },

  navBar: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    paddingHorizontal: 25,
    paddingVertical: 12,
    marginBottom: 40,
  },

  navButton: {
    marginHorizontal: 25,
  },

  navText: {
    fontSize: 28,
    color: "white",
    fontWeight: "bold",
  },
});

