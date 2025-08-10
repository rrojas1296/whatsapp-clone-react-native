import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Modal,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  useAnimatedValue,
  View,
} from "react-native";

interface Props {
  pressable: React.ReactNode;
  children?: React.ReactNode;
  popoverWidth?: number;
  popoverHeight?: number;
}

const PopOver = ({
  pressable,
  children,
  popoverWidth = 200,
  popoverHeight = 250,
}: Props) => {
  const buttonRef = useRef<View>(null);
  const popOverRef = useRef<View>(null);
  const [popoverVisible, setPopoverVisible] = useState(false);
  const [placement, setPlacement] = useState<"top" | "bottom">("bottom");
  const [buttonDim, setButtonDim] = useState({
    width: 0,
    height: 0,
    px: 0,
    py: 0,
  });
  const [leftPos, setLeftPos] = useState(0);

  const fadeAnim = useAnimatedValue(0);
  const slideAnim = useAnimatedValue(-10);

  const showPopover = () => {
    buttonRef.current?.measureInWindow((px, py, width, height) => {
      setPopoverVisible(true);
      setButtonDim({
        width,
        height,
        px,
        py,
      });
      const screen = Dimensions.get("window");
      const spaceBelow = screen.height - (py + height);
      const spaceAbove = py;

      // Decide vertical placement
      const shouldShowAbove = spaceBelow < 150 && spaceAbove > spaceBelow;
      setPlacement(shouldShowAbove ? "top" : "bottom");

      // Horizontal position: adjust if popover overflows

      let left = px;
      if (px + popoverWidth > screen.width) {
        left = screen.width - (popoverWidth + screen.width * 0.02); // 8px padding from right edge
      }

      setLeftPos(left);

      // Animation
      fadeAnim.setValue(0);
      slideAnim.setValue(shouldShowAbove ? 10 : -20);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          friction: 10,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const hidePopover = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => setPopoverVisible(false));
  };
  useEffect(() => {}, []);
  return (
    <View>
      <TouchableOpacity
        ref={buttonRef}
        className="h-10 w-10 rounded-full flex items-center justify-center "
        onPress={showPopover}
      >
        {pressable}
      </TouchableOpacity>
      <Modal transparent visible={popoverVisible} onRequestClose={hidePopover}>
        <Pressable style={styles.overlay} onPress={hidePopover} />
        <Animated.View
          ref={popOverRef}
          style={[
            styles.popover,
            {
              top:
                placement === "bottom"
                  ? buttonDim.py + buttonDim.height + 10
                  : buttonDim.py - popoverHeight,
              left: leftPos,
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {children}
        </Animated.View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 6,
  },
  overlay: {
    flex: 1,
  },
  popover: {
    position: "absolute",
    borderRadius: 6,
  },
});

export default PopOver;
