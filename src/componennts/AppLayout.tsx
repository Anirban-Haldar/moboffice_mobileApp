import React, { ReactNode } from "react";
import { View } from "react-native";


const AppLayout = ({ children, showNavigationBar = false }: { children: ReactNode, showNavigationBar?: boolean }) => {
  // useEffect(() => {
  //   NavigationBar.setVisibilityAsync("hidden");          // hide bottom bar
  //   NavigationBar.setBehaviorAsync("overlay-swipe");    // show on swipe
  // }, []);

  return (
    <View style={{ flex: 1, overflow: 'hidden' }}>
        {children}
    </View>
  )
};

export default AppLayout;