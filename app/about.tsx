import { useLanguage } from "@/context/LanguageContext";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AboutScreen() {
    const { t, isRTL } = useLanguage();
    const colors = useThemeColors();

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    title: t('settings.about'),
                    headerStyle: { backgroundColor: colors.cardBackground },
                    headerTintColor: colors.black,
                    headerLeft: () => (
                        <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
                            <Ionicons
                                name="arrow-back"
                                size={24}
                                color={colors.black}
                                style={{ transform: [{ rotate: isRTL ? '180deg' : '0deg' }] }}
                            />
                        </TouchableOpacity>
                    )
                }}
            />
            <ScrollView contentContainerStyle={styles.content}>
                <View style={[styles.card, { backgroundColor: colors.cardBackground }]}>
                    <Ionicons name="information-circle" size={80} color={colors.tint} style={styles.icon} />
                    <Text style={[styles.title, { color: colors.black }]}>{t('settings.about')}</Text>
                    <Text style={[styles.text, { color: colors.softText, textAlign: isRTL ? 'right' : 'left' }]}>
                        {t('settings.aboutContent')}
                    </Text>
                    <View style={styles.footer}>
                        <Text style={[styles.version, { color: colors.lightGrey }]}>Version 1.0.2</Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: 20,
    },
    card: {
        padding: 30,
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3,
    },
    icon: {
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    text: {
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 30,
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: '#eee',
        width: '100%',
        paddingTop: 20,
        alignItems: 'center',
    },
    version: {
        fontSize: 12,
    }
});
