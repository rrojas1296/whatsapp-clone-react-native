import AddIcon from "@/src/components/shared/icons/AddIcon";
import DotsIcon from "@/src/components/shared/icons/DotsIcon";
import SearchIcon from "@/src/components/shared/icons/SearchIcon";
import ChannelItemBox from "@/src/components/shared/molecules/ChannelItem";
import StatusCard from "@/src/components/shared/molecules/StatusCard";
import { COLORS } from "@/src/constants/colors";
import { channels } from "@/src/data/channels";
import { statuses } from "@/src/data/statuses";
import {
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const user_image_url =
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const StatusScreen = () => {
  return (
    <SafeAreaView
      style={{
        backgroundColor: COLORS.dark.bg1,
      }}
      className="flex-1"
    >
      <StatusBar barStyle="light-content" />
      <View className="flex-row justify-between items-center p-4">
        <Text style={{ color: COLORS.dark.text1 }} className="text-2xl">
          Updates
        </Text>
        <View className="flex-row gap-2">
          <TouchableOpacity className="h-10 w-10 rounded-full flex items-center justify-center">
            <SearchIcon color={COLORS.dark.text1} size={24} />
          </TouchableOpacity>
          <TouchableOpacity className="h-10 w-10 rounded-full flex items-center justify-center">
            <DotsIcon color={COLORS.dark.text1} size={24} />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2"
          className="px-4"
        >
          <TouchableOpacity
            style={{ backgroundColor: COLORS.dark.bg2 }}
            className="rounded-2xl border border-gray-800 items-center justify-end pb-2 w-[80px] h-40 relative"
          >
            <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <Image
                source={{
                  uri: user_image_url,
                }}
                style={{}}
                className="w-14 overflow-hidden h-14 rounded-full"
                width={50}
                height={50}
              />
              <View
                className="absolute bottom-0 right-0 items-center justify-center rounded-full border border-black"
                style={{
                  backgroundColor: COLORS.dark.greenActive,
                }}
              >
                <AddIcon color="#000" size={16} />
              </View>
            </View>
            <Text className="text-white text-sm ">Add status</Text>
          </TouchableOpacity>
          {statuses.map((status, index) => {
            return (
              <StatusCard
                key={index}
                image_url={status.image_url}
                text={status.user_name}
              />
            );
          })}
        </ScrollView>
        <View className="flex-row px-4 py-6 items-center justify-between">
          <Text
            className="text-2xl font-semibold"
            style={{ color: COLORS.dark.text1 }}
          >
            Channels
          </Text>
          <TouchableOpacity
            className="px-4 py-1 rounded-full"
            style={{ backgroundColor: COLORS.dark.bg2 }}
          >
            <Text className="" style={{ color: COLORS.dark.text1 }}>
              Explore
            </Text>
          </TouchableOpacity>
        </View>
        <View className="px-4 gap-4">
          {channels.map((channel) => (
            <ChannelItemBox key={channel.id} channel={channel} />
          ))}
          <TouchableOpacity className="border border-gray-700 self-start rounded-full px-6 py-3">
            <Text style={{ color: COLORS.dark.greenActive }}>Explore more</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default StatusScreen;
