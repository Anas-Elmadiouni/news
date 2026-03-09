import { useThemeColors } from "@/hooks/useThemeColors";
import { NewsDataType } from "@/types";
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { SharedValue } from "react-native-reanimated";

type Props = {
  items: NewsDataType[];
  paginationIndex: number;
  scrollX: SharedValue<number>;
};

const pagination = ({ items, paginationIndex, scrollX }: Props) => {
  const colors = useThemeColors();

  return (
    <View style={styles.container}>
      {items.map((_, index) => {
        return (
          <Animated.View
            style={[
              styles.dot,
              {
                backgroundColor:
                  paginationIndex === index ? colors.tint : colors.darkGrey,
              }
            ]}
            key={index}
          />
        );
      })}
    </View>
  );
};

export default pagination;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    height: 8,
    width: 8,
    marginHorizontal: 2,
    borderRadius: 8,
  },
});
