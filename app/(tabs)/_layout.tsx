import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import AppLayout from '../../src/componennts/AppLayout';

import AssignmentListScreen from '../../src/view/AsignmentListScreen';
import CustomSplash from '../../src/view/CustomSplas';
import HomeScreen from '../../src/view/HomeScreen';
import TaskDetailsScreen from '../../src/view/TaskDetailScreen';

const rootReducer = (state = {}, action: any) => state;

const Stack = createStackNavigator();
const store = createStore(rootReducer);


export default function App() {
  return (
    <Provider store={store}>
      <AppLayout>
        <Stack.Navigator id={undefined}>
          <Stack.Screen name="CustomSplash" component={CustomSplash} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AssignmentList" component={AssignmentListScreen} options={{ headerShown: false }} />
          <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} options={{ headerShown: false }} />
          
        </Stack.Navigator>
      </AppLayout>
    </Provider>
  );
}