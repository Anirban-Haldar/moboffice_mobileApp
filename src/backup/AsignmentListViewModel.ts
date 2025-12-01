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
};

type AssignmentListScreenNavigationProp = StackNavigationProp<RootStackParamList, "AssignmentList">;

const useAssignmentListViewModel = () => {
    const navigation = useNavigation<AssignmentListScreenNavigationProp>();

    const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedTab, setSelectedTab] = useState<"Assign" | "Complete">("Assign");
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);

    // ✅ Load user ONCE when screen opens
    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        const data = await UserStorage.getUser();
        setUser(data);

        if (data) {
            fetchTasks(data.empid, data.orgid, "Assign"); // ✅ Default first tab
        }
    };

    // ✅ Fetch job list dynamically
    const fetchTasks = async (
        empid: string,
        orgid: string,
        tab: "Assign" | "Complete"
    ) => {
        try {
            setLoading(true);
            const cleanOrgId = orgid.substring(1);
            const response = await ApiService.post("jobs/myjobs", {
                empid,
                orgid: cleanOrgId,
            });

            if (response.success) {
                const allJobs = response.jobs;
console.log("Fetched jobs:", allJobs);
                // ✅ Clean status for safe filtering
                const assigned = allJobs.filter(
                    (job: any) => job.jsts?.trim().toLowerCase() === "assign"
                );

                const completed = allJobs.filter(
                    (job: any) => job.jsts?.trim().toLowerCase() === "complete"
                );

                // ✅ Convert to Task Model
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

                 // ✅ Set based on tab
                setTasks(tab === "Assign" ? formattedAssigned : formattedCompleted);
            }
        } catch (err) {
            console.log("Task fetch error:", err);
        } finally {
            setLoading(false);
        }
    };

    // ✅ Handle tab switching
    const changeTab = (tab: "Assign" | "Complete") => {
        setSelectedTab(tab);

        if (user) {
            fetchTasks(user.empid, user.orgid, tab);
        }
    };

    // ✅ Go to task details
    const goDetails = (index: number) => {
        navigation.navigate("TaskDetails", { task: tasks[index], index });
    };


    const getCurrentLocation = async () => {
  try {
    console.log("📍 Getting real-time location...");

    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("❌ Location permission denied");
      return;
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    // ✅ Create exact local timestamp
    const timestamp = new Date().toLocaleString("en-IN", {
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      hour12: true,             // show AM/PM
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    console.log("✅ Real-time Location:");
    console.log(" Latitude :", location.coords.latitude);
    console.log(" Longitude:", location.coords.longitude);
    console.log(" Timestamp:", timestamp); // ✅ Exact Local Time

    // API Body
    const body = {
      empid: user?.empid,
      orgid: user?.orgid.substring(1),
      latlng: `${location.coords.latitude},${location.coords.longitude}`,
      dttm: timestamp,
    };

    console.log("API Body:", body);

    // API URL
    const url = "location/update";
    console.log("Hitting URL for Location:", url);

    // API Call
    const response = await ApiService.post(url, body);
    console.log("Location update response:", response);

  } catch (err) {
    console.log("❌ Location error:", err);
  }
};



    return {
        tasks,
        selectedTab,
        changeTab,
        goDetails,
        loading,
        getCurrentLocation,
    };
};

export default useAssignmentListViewModel;
