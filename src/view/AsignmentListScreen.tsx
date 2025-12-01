import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import LottieView from "lottie-react-native";
import React from "react";

import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import AppLayout from "../componennts/AppLayout";
import { Task } from "../models/TaskModel";
import useAssignmentListViewModel from "../viewModel/AsignmentListViewModel";

export default function AssignmentListScreen() {
  const {
    selectedTab,
    tasks,
    changeTab,
    goDetails,
    getCurrentLocation,
    loading,
    logout,
  } = useAssignmentListViewModel();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: "#f2f2f2",
    },
    header: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 16,
      color: "#333",
      textAlign: "center",
      marginTop: 30,
    },

    toggleContainer: {
      flexDirection: "row",
      marginBottom: 16,
      backgroundColor: "#e4e4e4ff",
      borderRadius: 30,
      padding: 4,
      elevation: 3,
    },
    toggleButton: {
      flex: 1,
      paddingVertical: 10,
      alignItems: "center",
      borderRadius: 30,
    },
    toggleButtonActive: {
      backgroundColor: "#007AFF",
      elevation: 4,
    },
    toggleText: {
      fontSize: 14,
      fontWeight: "bold",
      color: "#333",
    },
    toggleTextActive: {
      color: "#fff",
    },

    taskCard: {
      flexDirection: "row",
      padding: 16,
      borderRadius: 10,
      marginBottom: 12,
      shadowColor: "#666666ff",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.25,
      shadowRadius: 40,
      elevation: 8,
      borderTopWidth: 1,
      borderTopColor: "rgba(255,255,255,0.7)",
      borderBottomWidth: 2,
      borderBottomColor: "rgba(0,0,0,0.15)",
      paddingVertical: 18,
    },
    assignedCard: { backgroundColor: "#d9dcdcff" },
    completedCard: { backgroundColor: "#d9dcdcff" },

    taskTitle: {
      fontSize: 12,
      fontWeight: "500",
      marginBottom: 6,
      color: "#000",
    },

    fab: {
      position: "absolute",
      top: 25,
      right: 15,
      width: 50,
      height: 50,
      backgroundColor: "#007AFF",
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 10, height: 6 },
      shadowOpacity: 0.5,
      shadowRadius: 24,
      elevation: 12,
    },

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

    emptyContainer: {
      marginTop: 40,
      alignItems: "center",
      justifyContent: "center",
    },
    emptyText: {
      fontSize: 12,
      fontWeight: "600",
      color: "#eae9e9ff",
      textAlign: "center",
      marginTop: 10,
      width: "80%",
    },
  });

  const renderItem = ({ item, index }: { item: Task; index: number }) => (
    <TouchableOpacity
      style={[
        styles.taskCard,
        selectedTab === "Assign" ? styles.assignedCard : styles.completedCard,
      ]}
      onPress={() => goDetails(index)}
    >
      <View>
        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          <Text style={{ fontSize: 14, fontWeight: "900", marginRight: 10 }}>
            Task Details:
          </Text>
          <Text style={styles.taskTitle}>{item.name}</Text>
        </View>

        <View style={{ flexDirection: "row", marginTop: 4 }}>
          <Text style={{ fontSize: 14, fontWeight: "900", marginRight: 10 }}>
            Created at:
          </Text>
          <Text style={styles.taskTitle}>{item.details}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <AppLayout showNavigationBar={false}>
      <StatusBar hidden={true} />
      <LinearGradient
            colors={["#00ffb2", "#52a28a", "#576a65"]}
            style={styles.container}
          >
      {/* <View style={styles.container}> */}
        <Text style={styles.header}>Assignment List</Text>

        {/* Tab Switcher */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            onPress={() => changeTab("Assign")}
            style={[
              styles.toggleButton,
              selectedTab === "Assign" && styles.toggleButtonActive,
            ]}
          >
            <Text style={[styles.toggleText, selectedTab === "Assign" && styles.toggleTextActive]}>
              Assigned Tasks
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => changeTab("Complete")}
            style={[
              styles.toggleButton,
              selectedTab === "Complete" && styles.toggleButtonActive,
            ]}
          >
            <Text style={[styles.toggleText, selectedTab === "Complete" && styles.toggleTextActive]}>
              Completed Tasks
            </Text>
          </TouchableOpacity>
        </View>

        {/* Loader / Content / Empty UI */}
        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 30 }} />
        ) : tasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <LottieView
              source={require("../../assets/images/animations/No-Data.json")}
              autoPlay
              loop
              style={{ width: 250, height: 250 }}
            />
            <Text style={styles.emptyText}>
              {selectedTab === "Assign"
                ? "Admin did not assign any task to you"
                : "You did not complete any task"}
            </Text>
          </View>
        ) : (
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}

        {/* Floating Button */}
        <TouchableOpacity style={styles.fab} onPress={getCurrentLocation}>
          <Ionicons name="location-sharp" size={28} color="#fff" />
        </TouchableOpacity>

         {/* 🔥 Logout Button */}
        <TouchableOpacity style={styles.logoutFab} onPress={logout}>
          <Ionicons name="log-out-outline" size={28} color="#fff" />
        </TouchableOpacity>
      {/* </View> */}
      </LinearGradient>
    </AppLayout>
  );
}
