import { ImageBackground, Text, TouchableOpacity, View } from "react-native";

interface Props {
  image_url: string;
  text: string;
}

const StatusCard = ({ image_url, text }: Props) => {
  return (
    <TouchableOpacity className="h-40 w-[80px]">
      <ImageBackground
        source={{ uri: image_url }}
        className="rounded-2xl relative w-full h-full justify-end  overflow-hidden"
        width={100}
        height={100}
        resizeMode="cover"
      >
        <View className="bg-black/20 absolute top-0 left-0 w-full h-full" />
        <Text className="text-white text-sm absolute bottom-2 left-2 w-[70px]">
          {text}
        </Text>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default StatusCard;
