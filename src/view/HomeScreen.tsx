import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import useHomeViewModel from "../viewModel/HomeViewModel";

export default function HomeScreen() {
  const {
    showPermissionModal,
    showLoginModal,
    phone,
    phoneError,
    passcodeError,
    loading,
    passcode,
    setPhone,
    setPasscode,
    handleLogin,
    requestPermission, // ✅ Added
    onTest,
  } = useHomeViewModel();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    mainText: {
      fontSize: 18,
    },
    modalContainer: {
      flex: 1,
      justifyContent: "center",
      backgroundColor: "rgba(0,0,0,0.5)",
      padding: 20,
    },
    modalBox: {
      backgroundColor: "#fff",
      padding: 20,
      borderRadius: 12,
    },
    logo: {
      width: 50,
      height: 50,
      resizeMode: "contain",
      justifyContent: "center",
      alignSelf: "center",
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 20,
      textAlign: "center",
    },
    modalMsg: {
      fontSize: 16,
      marginBottom: 20,
      textAlign: "center",
    },
    input: {
      borderWidth: 1,
      borderColor: "#ccc",
      borderRadius: 8,
      padding: 10,
      marginBottom: 12,
    },
    button: {
      backgroundColor: "#007AFF",
      paddingVertical: 12,
      borderRadius: 8,
      marginTop: 10,
    },
    buttonText: {
      color: "#fff",
      textAlign: "center",
      fontSize: 16,
    },
    error: {
      color: "red",
      fontSize: 13,
      marginBottom: 6,
    },

    footer: {},
    footerText: {
      fontSize: 10,
      color: "#333",
      fontWeight: 700,
    },
    parentLogo: {
      width: 25,
      height: 25,
      resizeMode: "contain",
      justifyContent: "center",
      alignSelf: "center",
      marginTop: 15,
    },
  });

  return (
    <LinearGradient
      colors={["#00ffb2", "#52a28a", "#576a65"]}
      style={styles.container}
    >
      {/* <View style={styles.container}> */}

      {/* ✅ Permission Modal */}
      <Modal visible={showPermissionModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Permission Needed</Text>
            <Text style={styles.modalMsg}>
              This app needs your location permission to continue. Admin may
              track your location.
            </Text>

            <TouchableOpacity style={styles.button} onPress={requestPermission}>
              <Text style={styles.buttonText}>Allow Location</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ✅ Login Modal */}
      <Modal visible={showLoginModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <View
              style={{
                alignItems: "center",
                marginBottom: 20,
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <Image
                source={require("../../assets/images/icon.png")}
                style={styles.logo}
              />
              <Text
                style={[styles.modalTitle, { marginTop: 15 }]}
                onPress={onTest}
              >
                MobOffice
              </Text>
            </View>

            <TextInput
              placeholder="Phone Number"
              style={styles.input}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
            <Text style={styles.error}>{phoneError}</Text>

            <TextInput
              placeholder="Passcode"
              style={styles.input}
              keyboardType="numeric"
              value={passcode}
              onChangeText={setPasscode}
            />
            <Text style={styles.error}>{passcodeError}</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? "Logging in..." : "Login"}
              </Text>
            </TouchableOpacity>

            <View
              style={{
                // alignItems: "center",
                // marginBottom: 20,
                flexDirection: "row",
                justifyContent: "center",
                // borderWidth: 1,
              }}
            >
              <Text
                style={[styles.footerText, { marginTop: 15 }]}
                onPress={onTest}
              >
                Presented by
              </Text>
              <Text
                style={[
                  styles.footerText,
                  {
                    marginTop: 15,
                    marginLeft: 5,
                    fontWeight: 900,
                    fontSize: 12,
                  },
                ]}
                onPress={onTest}
              >
                INDISOL
              </Text>
              <Image
                source={require("../../assets/images/indisol.jpg")}
                style={styles.parentLogo}
              />
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <Text style={[styles.footerText, { marginTop: 10 }]}>
                V 1.25.0
              </Text>
            </View>
          </View>
        </View>
      </Modal>
      {/* </View> */}
    </LinearGradient>
  );
}
