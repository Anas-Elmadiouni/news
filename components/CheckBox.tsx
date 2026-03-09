import { useThemeColors } from "@/hooks/useThemeColors";
import AntDesign from '@expo/vector-icons/AntDesign';
import React from "react";
import { StyleSheet } from "react-native";
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

type Props = {
  label: string;
  checked: boolean;
  onPress: () => void;
};

const checkBox = ({ label, checked, onPress }: Props) => {
  const colors = useThemeColors();

  const rnAnimatedContainerStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: withTiming(
        checked ? "rgba(239, 142, 82, 0.1)" : "transparent",
        { duration: 150 }
      ),
      borderColor: withTiming(checked ? colors.tint : colors.black, {
        duration: 150,
      }),
      paddingLeft: 16,
      paddingRight: checked ? 10 : 16,
    };
  }, [checked, colors]);

  const rnAnimatedTextStyle = useAnimatedStyle(() => {
    return {
      color: withTiming(checked ? colors.tint : colors.black, {
        duration: 150,
      }),
    };
  }, [checked, colors]);

  return (
    <Animated.View style={[styles.container, { borderColor: colors.black }, rnAnimatedContainerStyle]}
      onTouchEnd={onPress}
      layout={LinearTransition.springify().mass(0.8)}>
      <Animated.Text style={[styles.label, { color: colors.tint }, rnAnimatedTextStyle]}>
        {label}
      </Animated.Text>
      {checked && (
        <Animated.View style={styles.iconWrapper}
          entering={FadeIn.duration(350)}
          exiting={FadeOut}
        >
          <AntDesign name="check-circle" size={14} color={colors.tint} />
        </Animated.View>
      )}
    </Animated.View>
  );
};

export default checkBox;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 32,
  },
  label: {
    fontSize: 14,
  },
  iconWrapper: {
    marginLeft: 8,
    height: 14,
    width: 14,
  },
});
