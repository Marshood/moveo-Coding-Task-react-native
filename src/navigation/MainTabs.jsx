import { StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import NotesListScreen from '../screens/NotesListScreen';
import CreateNoteScreen from '../screens/CreateNoteScreen';

const Tab = createBottomTabNavigator();

const TabIcon = ({ label, color }) => (
  <Text style={[styles.icon, { color }]}>{label}</Text>
);

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: 'grey',
        tabBarLabelStyle: styles.tabLabel,
      }}>
      <Tab.Screen
        name="Notes"
        component={NotesListScreen}
        options={{
          tabBarLabel: 'My Notes',
          tabBarIcon: ({ color }) => <TabIcon label="≡" color={color} />,
        }}
      />
      <Tab.Screen
        name="CreateNote"
        component={CreateNoteScreen}
        options={{
          tabBarLabel: 'New Note',
          tabBarIcon: ({ color }) => <TabIcon label="+" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: 'white',
    borderTopColor: 'lightgrey',
    borderTopWidth: 1,
    height: 64,
    paddingBottom: 8,
    paddingTop: 6,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  icon: {
    fontSize: 22,
    fontWeight: '700',
  },
});
