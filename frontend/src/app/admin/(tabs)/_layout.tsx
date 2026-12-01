import {Tabs} from "expo-router";
import {Ionicons} from "@expo/vector-icons";

export default function UserLayout() {
  return (
    <Tabs
      screenOptions={{headerShown: false}}
    >
      <Tabs.Screen 
      name="AdminDashboard"
      options={{
        title: "Admin Dashboard",
        tabBarIcon: ({color, size}) => (
          <Ionicons name="analytics" color={color} size={size} />
        ),
      }}
      />
      <Tabs.Screen 
      name="AddRoomScreen"
      options={{
        title: "Add Room",
        tabBarIcon: ({color, size}) => (
          <Ionicons name="" color={color} size={size} />
        ),
      }}
      />
      <Tabs.Screen 
      name="AddHotelScreen"
      options={{
        title: "Add Hotel",
        tabBarIcon: ({color, size}) => (
          <Ionicons name="" color={color} size={size} />
        ),
      }}
      />
    </Tabs>
  )
}