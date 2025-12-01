import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "loggedUser";

export const UserStorage = {
    saveUser: async (user: any) => {
        try {
            await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
        } catch (err) {
            console.log("Error saving user:", err);
        }
    },

    getUser: async () => {
        try {
            const data = await AsyncStorage.getItem(USER_KEY);
            return data ? JSON.parse(data) : null;
        } catch (err) {
            console.log("Error loading user:", err);
            return null;
        }
    },

    clearUser: async () => {
        try {
            await AsyncStorage.removeItem(USER_KEY);
        } catch (err) {
            console.log("Error clearing user:", err);
        }
    },
};
