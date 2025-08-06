import { Tabs } from "expo-router";
import React from "react";

const Layout = () => {
  return (
    <Tabs>
      <Tabs.Screen name="chats" options={{ title: "Chats" }} />
    </Tabs>
  );
};

export default Layout;
