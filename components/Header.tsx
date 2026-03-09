import { useThemeColors } from "@/hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type Props = {};

const Header = (props: Props) => {
  const colors = useThemeColors();

  return (
    <View style={styles.container}>
      <View style={styles.spacer} />
      <TouchableOpacity onPress={() => { }}>
        <Ionicons name="notifications-outline" size={24} color={colors.black} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  spacer: {
    flex: 1,
  },
});

export default Header;
