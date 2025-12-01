import * as Location from "expo-location";
import { Alert } from "react-native";

class LocationService {
  /**
   * Check or request location permission
   * Returns true if granted, false otherwise
   */
  async checkLocationPermission(): Promise<boolean> {
    try {
      // Step 1: Check existing permission
      const { status: existingStatus } = await Location.getForegroundPermissionsAsync();

      if (existingStatus === "granted") {
        return true;
      }

      // Step 2: Request permission if not granted
      const { status: newStatus } = await Location.requestForegroundPermissionsAsync();

      if (newStatus === "granted") {
        return true;
      } else if (newStatus === "denied") {
        Alert.alert(
          "Permission Required",
          "Location permission is required to continue."
        );
        return false;
      } else if (newStatus === "undetermined") {
        return false;
      }

      return false;
    } catch (error) {
      console.error("Location permission error:", error);
      return false;
    }
  }
}

export default new LocationService();
