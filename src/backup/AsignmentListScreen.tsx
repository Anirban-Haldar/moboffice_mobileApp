import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppLayout from "../componennts/AppLayout";
import { Task } from "../models/TaskModel";
import useAssignmentListViewModel from "../viewModel/AsignmentListViewModel";


export default function AssignmentListScreen() {
    const {selectedTab, tasks, changeTab, goDetails, getCurrentLocation, loading } = useAssignmentListViewModel();


    const styles = StyleSheet.create({
        container: {
            flex: 1,
            padding: 16,
            backgroundColor: "#f2f2f2",
        },
        header: {
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 16,
            color: "#333",
            textAlign: "center",
            marginTop: 30,
        },

        // ✅ Toggle Button Styles
        toggleContainer: {
            flexDirection: "row",
            marginBottom: 16,
            backgroundColor: "#b6b6b6ff",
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
            fontSize: 16,
            fontWeight: "bold",
            color: "#333",
        },
        toggleTextActive: {
            color: "#fff",
            fontWeight: "bold",
        },

        // ✅ Task Cards
        taskCard: {
            flexDirection: "row",
            padding: 16,
            borderRadius: 10,
            marginBottom: 12,
        
            // ✅ Shadow for iOS
            shadowColor: "#666666ff",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.25,
            shadowRadius: 40,
            // ✅ Shadow for Android
            elevation: 8,

            // ✅ 3D illusion: light top border, dark bottom border
            borderTopWidth: 1,
            borderTopColor: "rgba(255, 255, 255, 0.7)",  // highlight

            borderBottomWidth: 2,
            borderBottomColor: "rgba(0, 0, 0, 0.15)",  // depth shadow

            // ✅ Slight inner padding to look raised
            paddingVertical: 18,
        },
        assignedCard: {
            backgroundColor: "#77bbff", // Light Blue
        },
        completedCard: {
            backgroundColor: "#00dead", // Light Green
        },
        taskTitle: {
            fontSize: 15,
            fontWeight: 500,
            marginBottom: 6,
            color: "#000",
            textAlign: "left",
            
        },
        iconContainer: {
            shadowColor: "#fd0404",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.6,
            shadowRadius: 12,
            elevation: 12,
            borderRadius: 40,
        },
        taskDetails: {
            fontSize: 14,
            color: "#555",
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

            // ✅ Shadow (3D effect)
            shadowColor: "#000",
            shadowOffset: { width: 10, height: 6 },
            shadowOpacity: 0.5,
            shadowRadius: 24,
            elevation: 12,
        },
    });


    const renderItem = ({ item, index }: { item: Task, index: number }) => (
        <TouchableOpacity style={[ styles.taskCard,
            selectedTab === "Assign" ? styles.assignedCard : styles.completedCard,
            ]} onPress={() => goDetails(index)}>

            <View>
                <View style={{ flexDirection: "row", alignItems: "flex-start",  flexShrink: 1,flexWrap: "wrap", }}>
                    <Text style={{fontSize: 17, fontWeight: 900, marginRight: 10}}>Task Details:</Text>
                    <Text style={styles.taskTitle}>{item.name}</Text>
                </View>

                <View style={{ flexDirection: "row", alignItems: "flex-start", marginTop: 4}}>
                    <Text style={{fontSize: 17, fontWeight: 900, marginRight: 10}}>Created at:</Text>
                    <Text style={styles.taskTitle}>{item.details}</Text>
                </View>
                
                {/* <Text style={styles.taskDetails}>{item.details}</Text> */}
            </View>
            <View style={{marginTop: 5, marginLeft: 'auto'}}>
                {/* {selectedTab === "assigned" && (
                    <Ionicons name="checkmark-circle" size={35} color="#28A745" />
                )} */}
                {/* {selectedTab === "Complete" && (
                    <View style={styles.iconContainer} >
                        <Ionicons name="checkmark-circle" size={35} color="#fff" />
                    </View>
                )} */}
            </View>
        </TouchableOpacity>
    );

    return (
        <AppLayout showNavigationBar={false}>
            <StatusBar hidden={true} />
            <View style={styles.container}>
                <Text style={styles.header}>Assignment List</Text>

                {/* ✅ Toggle Buttons */}
                <View style={styles.toggleContainer}>
                    <TouchableOpacity onPress={() => changeTab("Assign")} style={[ styles.toggleButton, selectedTab === "Assign" && styles.toggleButtonActive, ]}>
                        <Text style={[ styles.toggleText, selectedTab === "Assign" && styles.toggleTextActive,]}> Assigned Tasks</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => changeTab("Complete")} style={[ styles.toggleButton, selectedTab === "Complete" && styles.toggleButtonActive,]}>
                        <Text style={[ styles.toggleText, selectedTab === "Complete" && styles.toggleTextActive, ]}> Completed Tasks</Text>
                    </TouchableOpacity>
                </View>

                {/* ✅ Filtered List */}
                <FlatList<Task>
                    data={tasks}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />



                {/* ✅ Floating Action Button */}
                <TouchableOpacity style={styles.fab} onPress={() => getCurrentLocation()}>
                    <Ionicons name="location-sharp" size={28} color="#fff" />
                </TouchableOpacity>
            </View>
        </AppLayout>
        
    );
}