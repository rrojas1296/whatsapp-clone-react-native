import CallsIcon from "@/src/components/shared/icons/CallsIcon";
import ChatsIcon from "@/src/components/shared/icons/ChatsIcon";
import CommunityIcon from "@/src/components/shared/icons/CommunityIcon";
import UpdatesIcon from "@/src/components/shared/icons/UpadtesIcon";
import { COLORS } from "@/src/constants/colors";
import { Tabs } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const Layout = () => {
  return (
    <Tabs
      safeAreaInsets={{
        top: 0,
      }}
      screenOptions={{
        headerShown: false,
        animation: "none",
        tabBarStyle: {
          backgroundColor: COLORS.dark.bg1,
          height: 80,
          borderTopWidth: 0,
        },
        tabBarButton: ({ children, onPress }) => (
          <TouchableOpacity
            onPress={onPress}
            className="flex items-center justify-center"
          >
            {children}
          </TouchableOpacity>
        ),
      }}
    >
      <Tabs.Screen
        name="chats"
        options={{
          title: "Chats",
          tabBarLabel: () => <Text className="text-white">Chats</Text>,
          tabBarIcon: ({ focused }) => (
            <ChatsIcon
              size={22}
              color={focused ? COLORS.dark.greenActive : "#fff"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="updates"
        options={{
          title: "Updates",
          tabBarLabel: () => <Text className="text-white">Updates</Text>,
          tabBarIcon: ({ focused }) => (
            <UpdatesIcon
              size={22}
              color={focused ? COLORS.dark.greenActive : "#fff"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: "Community",
          tabBarLabel: () => <Text className="text-white">Community</Text>,
          tabBarIcon: ({ focused }) => (
            <CommunityIcon
              size={22}
              color={focused ? COLORS.dark.greenActive : "#fff"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="calls"
        options={{
          title: "Calls",
          tabBarLabel: () => <Text className="text-white">Calls</Text>,
          tabBarIcon: ({ focused }) => (
            <CallsIcon
              size={22}
              color={focused ? COLORS.dark.greenActive : "#fff"}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default Layout;
