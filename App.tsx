import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator, StackScreenProps } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Screens
import Home from './src/screens/HomeScreen';
import SixMonthCourses from './src/screens/SixMonthCoursesScreen';
import SixWeekCourses from './src/screens/SixWeekCoursesScreen';
import CourseDetails from './src/screens/CourseDetailsScreen';
import CalculateFees from './src/screens/CalculateFeesScreen';
import ContactDetails from './src/screens/ContactDetailsScreen';

// Components
import BottomTabBar from './src/components/BottomTabBar';

/* -------------------- TYPES -------------------- */
export type Course = {
  id: number;
  name: string;
  type: string;
  fee: number;
  purpose: string;
  content: string[];
  duration: string;
  imageUrl: string;
};

// Tab param list
type RootTabParamList = {
  Home: undefined;
  SixMonthCourses: undefined;
  SixWeekCourses: undefined;
  CalculateFees: undefined;
  Contact: undefined;
};

// Stack param lists
type CourseStackParamList = {
  CourseList: undefined;
  CourseDetails: { course: Course };
};

type ShortCourseStackParamList = {
  ShortCourseList: undefined;
  CourseDetails: { course: Course };
};

/* -------------------- NAVIGATORS -------------------- */
const Tab = createBottomTabNavigator<RootTabParamList>();
const CourseStackNav = createStackNavigator<CourseStackParamList>();
const ShortCourseStackNav = createStackNavigator<ShortCourseStackParamList>();

// Stack for Six-Month Courses
const CourseStack: React.FC = () => {
  return (
    <CourseStackNav.Navigator screenOptions={{ headerShown: false }}>
      <CourseStackNav.Screen
        name="CourseList"
        component={SixMonthCourses as React.ComponentType<any>}
      />
      <CourseStackNav.Screen
        name="CourseDetails"
        component={CourseDetails as React.ComponentType<any>}
      />
    </CourseStackNav.Navigator>
  );
};

// Stack for Six-Week Courses
const ShortCourseStack: React.FC = () => {
  return (
    <ShortCourseStackNav.Navigator screenOptions={{ headerShown: false }}>
      <ShortCourseStackNav.Screen
        name="ShortCourseList"
        component={SixWeekCourses as React.ComponentType<any>}
      />
      <ShortCourseStackNav.Screen
        name="CourseDetails"
        component={CourseDetails as React.ComponentType<any>}
      />
    </ShortCourseStackNav.Navigator>
  );
};

/* -------------------- APP -------------------- */
const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          tabBar={(props) => <BottomTabBar {...props} />}
          screenOptions={{
            headerShown: false,
            tabBarHideOnKeyboard: true,
          }}
        >
          <Tab.Screen name="Home" component={Home} />
          <Tab.Screen
            name="SixMonthCourses"
            component={CourseStack}
            options={{ title: '6-Month Courses' }}
          />
          <Tab.Screen
            name="SixWeekCourses"
            component={ShortCourseStack}
            options={{ title: '6-Week Courses' }}
          />
          <Tab.Screen
            name="CalculateFees"
            component={CalculateFees}
            options={{ title: 'Calculate Fees' }}
          />
          <Tab.Screen
            name="Contact"
            component={ContactDetails}
            options={{ title: 'Contact Us' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;