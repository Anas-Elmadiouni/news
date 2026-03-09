import { useLanguage } from "@/context/LanguageContext";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

type Props = {
  withHorizontalPadding: boolean;
  setSearchQuery: Function;
  onSubmit?: (query: string) => void;
};

const SearchBar = ({ withHorizontalPadding, setSearchQuery, onSubmit }: Props) => {
  const colors = useThemeColors();
  const { t } = useLanguage();
  const [val, setVal] = useState("");

  return (
    <View
      style={[
        styles.container,
        withHorizontalPadding && { paddingHorizontal: 20 },
      ]}
    >
      <View style={[styles.searchBar, { backgroundColor: colors.searchBarBackground }]}>
        <Ionicons name="search-outline" size={20} color={colors.darkGrey} />
        <TextInput
          placeholder={t('search.placeholder')}
          placeholderTextColor={colors.lightGrey}
          style={[styles.searchTxt, { color: colors.black }]}
          autoCapitalize="none"
          value={val}
          onChangeText={(query) => {
            setVal(query);
            setSearchQuery(query);
          }}
          onSubmitEditing={() => onSubmit && onSubmit(val)}
          returnKeyType="search"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  searchBar: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    flexDirection: "row",
    gap: 10,
    alignItems: 'center',
  },
  searchTxt: {
    fontSize: 14,
    flex: 1,
  },
});
export default SearchBar;
