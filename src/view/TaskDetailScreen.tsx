import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AppLayout from "../componennts/AppLayout";
import { useTaskDetailsViewModel } from "../viewModel/TaskDetailViewModel";

const TaskDetailsScreen = ({ route }: any) => {
  const { task } = route.params;

  const {
    taskData,
    isCompleted,
    capturedImage,
    captureImage,
    onSave,
    onBack,
    logout,
  } = useTaskDetailsViewModel(task);

  if (!taskData) return null;

  const previewBase64 =
    capturedImage ??
    (taskData.pics ? `data:image/jpeg;base64,${taskData.pics}` : null);

  return (
    <AppLayout showNavigationBar={false}>
      <LinearGradient
            colors={["#00ffb2", "#52a28a", "#576a65"]}
            style={styles.container}
          >
      {/* <View style={styles.container}> */}
        <Text style={styles.title}>{task.name}</Text>
        <Text style={styles.details}>Created on : {task.details}</Text>

        {/* Image Section */}
        <View style={styles.imageSection}>
          {capturedImage ? (
            <Image
              source={{ uri: `data:image/jpeg;base64,${capturedImage}` }}
              style={styles.imagePreview}
            />
          ) : 
          taskData.pics ? (
            <Image
              // source={{ uri: `data:image/jpeg;base64,${taskData.pics}` }}
              source= {{ uri: `${previewBase64}` }}
              style={styles.imagePreview}
              //  <Image source={{ uri: previewBase64 }} style={styles.imagePreview} />
            />
          ) : (
            <Text style={styles.noImage}>No Image Available</Text>
          )}
        </View>

        {/* Capture Button */}
        {!isCompleted && (
          <TouchableOpacity style={styles.captureBtn} onPress={captureImage}>
            <Text style={styles.captureText}>Open Camera</Text>
          </TouchableOpacity>
        )}

        {/* Footer Buttons */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          {!isCompleted && (
            <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          )}

           {/* 🔥 Logout Button */}
        <TouchableOpacity style={styles.logoutFab} onPress={logout}>
          <Ionicons name="log-out-outline" size={28} color="#fff" />
        </TouchableOpacity>

        </View>
      {/* </View> */}
      </LinearGradient>
    </AppLayout>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 16, textAlign: "center", marginTop: 30 },
  details: { fontSize: 14, color: "#000000", lineHeight: 26 },
  imageSection: { marginVertical: 20, alignItems: "center" },
  imagePreview: { width: 300, height: 220, borderRadius: 12 },
  noImage: { fontSize: 14, color: "#eae9e9ff", marginTop: 10, textAlign: "center" },
  captureBtn: {
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  captureText: { color: "#fff", fontSize: 14, fontWeight: "bold" },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    bottom: 50,
    position: "absolute",
    left: 20,
    right: 20,
  },
  saveBtn: { flex: 1, backgroundColor: "#007AFF", padding: 14, borderRadius: 10, marginLeft: 10, alignItems: "center" },
  saveText: { color: "#fff", fontSize: 14, fontWeight: "bold" },
  backBtn: { flex: 1, backgroundColor: "#1d1d1dff", padding: 14, borderRadius: 10, marginRight: 10, alignItems: "center" },
  backText: { color: "#fff", fontSize: 14, fontWeight: "bold" },

  // 🔥 NEW Logout FAB (Left)
    logoutFab: {
      position: "absolute",
      top: 25,
      left: 15,
      width: 50,
      height: 50,
      backgroundColor: "#ff3b30", // Apple red
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 10, height: 6 },
      shadowOpacity: 0.5,
      shadowRadius: 24,
      elevation: 12,
    },

});

export default TaskDetailsScreen;
