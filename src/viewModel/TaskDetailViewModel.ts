import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { Task } from "../models/TaskModel";
import ApiService from "../service/ApiGetwayservice";
import { UserStorage } from "../storage/UserStorage";


type RootStackParamList = {
  TaskDetails: { task: Task; index: number };
  AssignmentList: undefined;
  Home: undefined;
};

type TaskDetailsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "TaskDetails"
>;

const useTaskDetailsViewModel = (task: Task) => {
  const navigation = useNavigation<TaskDetailsScreenNavigationProp>();
  const [taskData, setTaskData] = useState<Task | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraPermission, setCameraPermission] = useState<boolean>(false);
const [loading, setLoading] = useState(false);
  const isCompleted = task?.status === "Complete";

  useEffect(() => {
    setTaskData(task);
    requestCameraPermission();
  }, [task]);

  // ---------------- Camera Permission ----------------
  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Camera permission is required!");
      setCameraPermission(false);
      return false;
    }
    setCameraPermission(true);
    return true;
  };

  // ---------------- Capture Image ----------------
  const captureImage = async () => {
    if (!cameraPermission) {
      const granted = await requestCameraPermission();
      if (!granted) return;
    }

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: false,
        quality: 0.6,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setCapturedImage(result.assets[0].base64 ?? null);
      }
    } catch (error) {
      console.log("Error capturing image:", error);
    }
  };

  // ---------------- Save Task ----------------
  const onSave = async () => {
    if (!capturedImage) {
      Alert.alert("Please capture an image first!");
      return;
    }

    // Get location
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Location permission required!");
      return;
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    const langlong = `${location.coords.latitude},${location.coords.longitude}`;

    const apiBody = {
      jobid: taskData?.id,
      jsts: "Complete",
      pics: capturedImage, // base64 string for BLOB
      link: langlong,
    };

    console.log("Saving task:", apiBody);
    const url = `jobs/update`;

    setLoading(true);
    const response = await ApiService.post(url, apiBody);

    if (response.success) {
      Alert.alert("Success", "Task updated successfully!", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
      setLoading(false);
      navigation.replace("AssignmentList");
    } else {
        setLoading(false);
      Alert.alert("Error", "Failed to update task. Please try again.");
    }
    // ✅ Call your API here to save
  };

  const onBack = () => navigation.goBack();

  const logout = async () => {
    await UserStorage.clearUser();
    navigation.navigate("Home");
  }

  return {
    taskData,
    isCompleted,
    capturedImage,
    captureImage,
    onSave,
    onBack,
    cameraPermission,
    requestCameraPermission,
    logout,
  };
};

export { useTaskDetailsViewModel };

