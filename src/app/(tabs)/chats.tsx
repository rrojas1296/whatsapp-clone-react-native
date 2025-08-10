import CameraIcon from "@/src/components/shared/icons/CameraIcon";
import DotsIcon from "@/src/components/shared/icons/DotsIcon";
import SearchIcon from "@/src/components/shared/icons/SearchIcon";
import ChatItem from "@/src/components/shared/molecules/ChatItem";
import PopOver from "@/src/components/shared/molecules/PopOver";
import PopOverItem from "@/src/components/shared/molecules/PopOverItem";
import { COLORS } from "@/src/constants/colors";
import { chats, chatTypes } from "@/src/data/chats";
import { useState } from "react";
import {
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const options = [
  {
    text: "New Group",
    onPress: () => console.log("New Group Pressed"),
  },
  {
    text: "New community",
    onPress: () => console.log("New community Pressed"),
  },
  {
    text: "Broadcast lists",
    onPress: () => console.log("Broadcast lists Pressed"),
  },
  {
    text: "Linked devices",
    onPress: () => console.log("Linked devices Pressed"),
  },
  {
    text: "Starred",
    onPress: () => console.log("Starred Pressed"),
  },
  {
    text: "Read all",
    onPress: () => console.log("Read all Pressed"),
  },
  {
    text: "Settings",
    onPress: () => console.log("Settings Pressed"),
  },
];

const popoverWidth = 170;

const ChatsScreen = () => {
  const [types, setTypes] = useState(chatTypes);
  return (
    <SafeAreaView style={{ backgroundColor: COLORS.dark.bg1 }} edges={["top"]}>
      <StatusBar barStyle="light-content" />
      <View className="flex-row justify-between items-center p-4">
        <Text style={{ color: COLORS.dark.text1 }} className="text-2xl">
          WhatsApp
        </Text>
        <View className="flex-row gap-2">
          <TouchableOpacity className="h-10 w-10 rounded-full flex items-center justify-center">
            <CameraIcon color={COLORS.dark.text1} size={24} />
          </TouchableOpacity>
          <PopOver
            popoverWidth={popoverWidth}
            pressable={<DotsIcon color={COLORS.dark.text1} size={24} />}
          >
            <View
              style={{
                backgroundColor: COLORS.dark.bg2,
                width: popoverWidth,
              }}
              className="rounded-xl  overflow-hidden py-2"
            >
              {options.map((item, index) => (
                <PopOverItem key={index} {...item} />
              ))}
            </View>
          </PopOver>
        </View>
      </View>
      <ScrollView contentContainerClassName="gap-4">
        {/* SearchBar */}
        <View
          style={{ backgroundColor: COLORS.dark.bg2 }}
          className="rounded-full flex-row items-center gap-4 px-4 mx-4 h-14"
        >
          <SearchIcon size={28} color={COLORS.dark.text2} />
          <TextInput
            placeholder="Ask Meta AI or Search"
            placeholderTextColor={COLORS.dark.text2}
            className="text-lg flex-1 p-0"
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4"
          contentContainerClassName="gap-4"
        >
          {types.map((item) => {
            return (
              <TouchableOpacity
                key={item.label}
                className="rounded-full px-4 py-1 border border-gray-600 items-center justify-center"
                onPress={() =>
                  setTypes(
                    types.map((i) => ({
                      ...i,
                      active: i.label === item.label,
                    })),
                  )
                }
                style={{
                  backgroundColor: item.active
                    ? COLORS.dark.secondaGreen
                    : "transparent",
                }}
              >
                <Text
                  className="text-sm"
                  style={{ color: item.active ? "#fff" : COLORS.dark.text2 }}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        <View className="px-4 gap-4 flex-1">
          {chats
            .sort((a, b) => {
              return (
                new Date(b.date_last_message).getTime() -
                new Date(a.date_last_message).getTime()
              );
            })
            .map((chat) => {
              return <ChatItem key={chat.id} chat={chat} />;
            })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChatsScreen;
