import { Text, TouchableOpacity } from "react-native";

interface Props {
  text: string;
  onPress: () => void;
}

const PopOverItem = ({ text, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} className="py-2 px-4 overflow-hidden">
      <Text className="text-white">{text}</Text>
    </TouchableOpacity>
  );
};

export default PopOverItem;
