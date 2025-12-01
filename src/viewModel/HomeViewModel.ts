import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import ApiService from "../service/ApiGetwayservice";
import LocationService from "../service/LocationService";
import { UserStorage } from "../storage/UserStorage";

type RootStackParamList = {
  Home: undefined;
  AssignmentList: undefined;
  CustomSplash: undefined;
};

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, "Home">;

const useHomeViewModel = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  // ---------------- State ----------------
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [phone, setPhone] = useState("");
  const [passcode, setPasscode] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passcodeError, setPasscodeError] = useState("");

  // ---------------- Lifecycle ----------------
  useEffect(() => {
    checkLocationOnStart();
  }, []);

  const checkLocationOnStart = async () => {
    const granted = await LocationService.checkLocationPermission();
    if (granted) {
      setShowLoginModal(true);
      setShowPermissionModal(false);
    } else {
      setShowLoginModal(false);
      setShowPermissionModal(true);
    }
  };

  const requestPermission = async () => {
    const granted = await LocationService.checkLocationPermission();
    if (granted) {
      setShowLoginModal(true);
      setShowPermissionModal(false);
    }
  };

  // ---------------- Validation ----------------
  const validatePhoneNumber = () => {
    const regex = /^[6-9]\d{9}$/;
    if (phone.trim() === "") {
      setPhoneError("Phone number is required.");
      return false;
    }
    if (!regex.test(phone)) {
      setPhoneError("Enter a valid 10-digit mobile number.");
      return false;
    }
    setPhoneError("");
    return true;
  };

  const validatePasscode = () => {
    if (passcode.trim().length < 4) {
      setPasscodeError("Passcode must be at least 4 characters long.");
      return false;
    }
    setPasscodeError("");
    return true;
  };

  // ---------------- Login ----------------
  const handleLogin = async () => {
    if (!validatePhoneNumber() || !validatePasscode()) return;

    try {
      setLoading(true);
      const body = { empphone: phone, orgid: passcode };
      const url = `auth/login`;

      const response = await ApiService.post(url, body);

      if (response.success === false) {
        Alert.alert("Login Failed", response.message || "Invalid credentials");
      } else if (response.success === true) {
        const userData = {
          empid: response.data.empid,
          empname: response.data.empname,
          empphone: response.data.empphone,
          orgid: response.data.orgid,
        };
        await UserStorage.saveUser(userData);
        navigation.navigate("AssignmentList");
      }
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert("Login Failed", "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const onTest = () => {
    console.log("Test", "This is a test alert from onTest function.");
    navigation.navigate("CustomSplash");
  };

  return {
    showLoginModal,
    showPermissionModal,
    phone,
    passcode,
    phoneError,
    passcodeError,
    setPhone,
    setPasscode,
    loading,
    handleLogin,
    requestPermission,
    onTest,
  };
};

export default useHomeViewModel;
