import { COLORS } from "@/src/constants/colors";
import { Chat } from "@/src/data/chats";
import { Image, Text, TouchableOpacity, View } from "react-native";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

interface Props {
  chat: Chat;
  messageLength?: number;
}
dayjs.extend(relativeTime);

const ChatItem = ({ chat, messageLength = 40 }: Props) => {
  const date = dayjs(chat.date_last_message).fromNow();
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
          <Text className="text-sm" style={{ color: COLORS.dark.text2 }}>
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
};

export default ChatItem;
