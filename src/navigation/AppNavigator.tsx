import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import CustomSplash from "../view/CustomSplas";

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="CustomSplash" component={CustomSplash} options={{ headerShown: false}}/>
        {/* <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false}}/> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
