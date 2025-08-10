import { COLORS } from "@/src/constants/colors";
import { ChannelItem } from "@/src/data/channels";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface Props {
  channel: ChannelItem;
}

const ChannelItemBox = ({ channel }: Props) => {
  return (
    <View className="flex-row justify-between items-center">
      <View className="flex-row gap-4">
        <Image
          width={60}
          height={60}
          className="rounded-full h-14 w-14"
          source={{ uri: channel.image_url }}
        />
        <View>
          <Text className="text-white">{channel.name}</Text>
          <Text style={{ color: COLORS.dark.text2 }}>
            {channel.number_followers} followers
          </Text>
        </View>
      </View>
      <TouchableOpacity className="px-4 py-1 items-center justify-center rounded-full bg-green-800">
        <Text className="text-white">Follow</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ChannelItemBox;
