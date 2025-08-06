import CameraIcon from "@/src/components/shared/icons/CameraIcon";
import DotsIcon from "@/src/components/shared/icons/DotsIcon";
import SearchIcon from "@/src/components/shared/icons/SearchIcon";
import { COLORS } from "@/src/constants/colors";
import { chats, chatTypes } from "@/src/data/chats";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

dayjs.extend(relativeTime);

const ChatsScreen = () => {
  const [types, setTypes] = useState(chatTypes);
  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: COLORS.dark.bg1 }}
      edges={["top"]}
    >
      <StatusBar barStyle="light-content" />
      <View className="flex-row justify-between items-center p-4">
        <Text style={{ color: COLORS.dark.text1 }} className="text-2xl">
          WhatsApp
        </Text>
        <View className="flex-row gap-2">
          <TouchableOpacity className="h-10 w-10 rounded-full flex items-center justify-center">
            <CameraIcon color={COLORS.dark.text1} size={24} />
          </TouchableOpacity>
          <TouchableOpacity className="h-10 w-10 rounded-full flex items-center justify-center">
            <DotsIcon color={COLORS.dark.text1} size={24} />
          </TouchableOpacity>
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
                className="rounded-full px-4 h-10 border border-gray-600 items-center justify-center"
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
          {chats.map((chat) => {
            const date = dayjs(chat.date_last_message).fromNow();
            const messageLength = 40;
            return (
              <TouchableOpacity
                key={chat.id}
                onLongPress={() => console.log("Long Press")}
                className="flex-row items-end gap-4"
              >
                <View
                  className="rounded-full"
                  style={{
                    borderColor: chat.hasStatus ? COLORS.dark.greenActive : "",
                    borderWidth: chat.hasStatus ? 2 : 0,
                    padding: chat.hasStatus ? 2 : 0,
                  }}
                >
                  <Image
                    source={{ uri: chat.photo_url }}
                    width={30}
                    height={30}
                    className="rounded-full w-14 h-14"
                  />
                </View>
                <View className="flex-1 mb-1">
                  <View className="flex-row justify-between items-center w-full">
                    <Text
                      className="font-semibold text-md"
                      style={{ color: COLORS.dark.text1 }}
                    >
                      {chat.name_user}
                    </Text>
                    <Text
                      className="text-sm"
                      style={{ color: COLORS.dark.text2 }}
                    >
                      {date}
                    </Text>
                  </View>
                  <Text style={{ color: COLORS.dark.text2 }}>
                    {chat.last_message.length < messageLength
                      ? chat.last_message
                      : chat.last_message.slice(0, messageLength) + " ..."}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChatsScreen;
