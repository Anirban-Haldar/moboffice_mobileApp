import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { Task } from "../models/TaskModel";
import ApiService from "../service/ApiGetwayservice";
import { UserStorage } from "../storage/UserStorage";

type User = {
  empid: string;
  empname: string;
  empphone: string;
  orgid: string;
};

type RootStackParamList = {
  AssignmentList: undefined;
  TaskDetails: { task: Task; index: number };
  Home: undefined;
};

type AssignmentListScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "AssignmentList"
>;

const useAssignmentListViewModel = () => {
  const navigation = useNavigation<AssignmentListScreenNavigationProp>();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTab, setSelectedTab] = useState<"Assign" | "Complete">("Assign");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  // Load user once
  useEffect(() => {
    loadUser();
  }, []);

  // Re-fetch tasks when tab changed and user exists
  useEffect(() => {
    if (user) {
      fetchTasks(user.empid, user.orgid, selectedTab);
    }
  }, [selectedTab]);

  const loadUser = async () => {
    const data = await UserStorage.getUser();
    console.log("Loaded user:", data);
    setUser(data);
  };

  const fetchTasks = async (
    empid: string,
    orgid: string,
    tab: "Assign" | "Complete"
  ) => {
    try {
      setLoading(true);

      const cleanOrgId = orgid?.length > 1 ? orgid.substring(1) : orgid;
      const response = await ApiService.post("jobs/myjobs", {
        empid,
        orgid: cleanOrgId,
      });
console.log("API response for tasks:", response);
      if (response.success) {
        const allJobs = response.jobs;

        const assigned = allJobs.filter(
          (job: any) => job.jsts?.trim().toLowerCase() === "assign"
        );

        const completed = allJobs.filter(
          (job: any) => job.jsts?.trim().toLowerCase() === "complete"
        );

        const formattedAssigned: Task[] = assigned.map((j: any) => ({
          id: j.jobid.toString(),
          name: decodeURIComponent(j.schedules.replace(/\+/g, " ")),
          details: j.dttm,
          status: "Assign",
          pics: j.pics || null,
        }));

        const formattedCompleted: Task[] = completed.map((j: any) => ({
          id: j.jobid.toString(),
          name: decodeURIComponent(j.schedules.replace(/\+/g, " ")),
          details: j.dttm,
          status: "Complete",
          pics: j.pics || null,
        }));

        setTasks(tab === "Assign" ? formattedAssigned : formattedCompleted);
      }
    } catch (err) {
      console.log("Task fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const changeTab = (tab: "Assign" | "Complete") => {
    setSelectedTab(tab);
  };

  const goDetails = (index: number) => {
    navigation.navigate("TaskDetails", { task: tasks[index], index });
  };

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Location denied");
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const timestamp = new Date().toLocaleString("en-IN", {
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        hour12: true,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      const body = {
        empid: user?.empid,
        orgid: user?.orgid?.substring(1),
        latlng: `${location.coords.latitude},${location.coords.longitude}`,
        dttm: timestamp,
      };

      // await ApiService.post("location/update", body);
       await ApiService.post("location/insert", body);
    } catch (err) {
      console.log("Location error:", err);
    }
  };

  const logout = async () => {
    await UserStorage.clearUser();
    navigation.navigate("Home");
  };

  return {
    tasks,
    selectedTab,
    changeTab,
    goDetails,
    loading,
    getCurrentLocation,
    logout
  };
};

export default useAssignmentListViewModel;
