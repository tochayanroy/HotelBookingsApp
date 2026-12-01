import {Tabs} from "expo-router";
import {Ionicons} from "@expo/vector-icons";

export default function UserLayout() {
  return (
    <Tabs
      screenOptions={{headerShown: false}}
    >
      <Tabs.Screen 
      name="HomeScreen"
      options={{
        title: "Home",
        tabBarIcon: ({color, size}) => (
          <Ionicons name="home" color={color} size={size} />
        ),
      }}
      />
      <Tabs.Screen 
      name="HotelScreen"
      options={{
        title: "Hotels",
        tabBarIcon: ({color, size}) => (
          <Ionicons name="bed-outline" color={color} size={size} />
        ),
      }}
      />
      <Tabs.Screen 
      name="HotelsListScreen"
      options={{
        title: "Hotels List",
        tabBarIcon: ({color, size}) => (
          <Ionicons name="list" color={color} size={size} />
        ),
      }}
      />
    </Tabs>
  )
}