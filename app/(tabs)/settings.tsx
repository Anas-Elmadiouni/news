import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Link, Stack } from "expo-router";
import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";

type Props = {};

const Page = (props: Props) => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const colors = useThemeColors();
  const { t, language, setLanguage } = useLanguage();
  const [showLangPicker, setShowLangPicker] = useState(false);

  const languages = [
    { code: 'en' as const, label: 'English', flag: '🇬🇧' },
    { code: 'fr' as const, label: 'Français', flag: '🇫🇷' },
    { code: 'ar' as const, label: 'العربية', flag: '🇸🇦' },
  ];

  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: colors.cardBackground },
          headerTintColor: colors.black,
          title: t('settings.title'),
        }}
      />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Language Selector */}
        <TouchableOpacity
          style={[
            styles.itemBtn,
            {
              backgroundColor: colors.cardBackground,
              borderBottomColor: colors.borderColor,
            },
          ]}
          onPress={() => setShowLangPicker(true)}
        >
          <View style={styles.itemRow}>
            <Ionicons name="language-outline" size={20} color={colors.darkGrey} />
            <Text style={[styles.itemText, { color: colors.black }]}>{t('settings.language')}</Text>
          </View>
          <View style={styles.langRight}>
            <Text style={[styles.langValue, { color: colors.darkGrey }]}>
              {currentLang.flag} {currentLang.label}
            </Text>
            <MaterialIcons
              name="arrow-forward-ios"
              size={16}
              color={colors.lightGrey}
            />
          </View>
        </TouchableOpacity>

        {/* Dark Mode */}
        <View
          style={[
            styles.itemBtn,
            {
              backgroundColor: colors.cardBackground,
              borderBottomColor: colors.borderColor,
            },
          ]}
        >
          <View style={styles.itemRow}>
            <MaterialIcons
              name={isDarkMode ? "dark-mode" : "light-mode"}
              size={20}
              color={isDarkMode ? "#FFC107" : colors.darkGrey}
            />
            <Text style={[styles.itemText, { color: colors.black }]}>
              {t('settings.darkMode')}
            </Text>
          </View>
          <Switch
            trackColor={{ false: "#767577", true: "#FF6B6B" }}
            thumbColor={isDarkMode ? "#FFC107" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleDarkMode}
            value={isDarkMode}
            style={{
              transform: [{ scale: 0.7 }],
              marginBottom: -15,
              marginRight: -8,
            }}
          />
        </View>

        {/* About */}
        <Link href="/about" asChild>
          <TouchableOpacity
            style={[
              styles.itemBtn,
              {
                backgroundColor: colors.cardBackground,
                borderBottomColor: colors.borderColor,
              },
            ]}
          >
            <View style={styles.itemRow}>
              <MaterialIcons name="info-outline" size={20} color={colors.darkGrey} />
              <Text style={[styles.itemText, { color: colors.black }]}>{t('settings.about')}</Text>
            </View>
            <MaterialIcons
              name={language === 'ar' ? "arrow-back-ios" : "arrow-forward-ios"}
              size={16}
              color={colors.lightGrey}
              style={{ transform: [{ rotate: language === 'ar' ? '180deg' : '0deg' }] }}
            />
          </TouchableOpacity>
        </Link>


      </View>

      {/* Language Picker Modal */}
      <Modal
        visible={showLangPicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLangPicker(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowLangPicker(false)}
        >
          <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.modalTitle, { color: colors.black }]}>
              {t('settings.language')}
            </Text>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.langOption,
                  {
                    backgroundColor:
                      language === lang.code ? colors.tint : colors.searchBarBackground,
                  },
                ]}
                onPress={() => {
                  setLanguage(lang.code);
                  setShowLangPicker(false);
                }}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.langOptionText,
                    {
                      color: language === lang.code ? '#fff' : colors.black,
                    },
                  ]}
                >
                  {lang.flag}  {lang.label}
                </Text>
                {language === lang.code && (
                  <Ionicons name="checkmark-circle" size={22} color="#fff" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  itemBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderRadius: 0,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  itemText: {
    fontSize: 15,
    fontWeight: "500",
  },
  langRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  langValue: {
    fontSize: 14,
    fontWeight: '400',
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  modalContent: {
    width: '100%',
    borderRadius: 20,
    padding: 22,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },
  langOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 14,
  },
  langOptionText: {
    fontSize: 18,
    fontWeight: '600',
  },
});
