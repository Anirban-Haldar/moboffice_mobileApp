import React from 'react';
import { Provider } from 'react-redux';
import AppLayout from './componennts/AppLayout';
import store from './componennts/store';
import AppNavigator from './navigation/AppNavigator';

import * as SplashScreen from "expo-splash-screen";


const App = () => {
  SplashScreen.preventAutoHideAsync().catch(() => {});
  <Provider store={store}>
    <AppLayout>
      <AppNavigator />
    </AppLayout>
  </Provider>
};

export default App;