import { useLanguage } from "@/context/LanguageContext";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack, useLocalSearchParams } from "expo-router";
import * as WebBrowser from 'expo-web-browser';
import moment from "moment";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function NewsDetails() {
    const { article } = useLocalSearchParams();
    const colors = useThemeColors();
    const { t, language } = useLanguage();
    const [bookmark, setBookmark] = useState(false);

    const isRTL = language === 'ar';

    // S'assurer que les données existent bien
    if (!article) return <Text>{t('newsDetails.notFound')}</Text>;

    const parsedArticle = JSON.parse(article as string);

    // Ouvrir le lien original dans le navigateur web intégré
    const openOriginalNews = async () => {
        if (parsedArticle.link) {
            await WebBrowser.openBrowserAsync(parsedArticle.link);
        }
    };

    useEffect(() => {
        if (parsedArticle && parsedArticle.article_id) {
            checkBookmark(parsedArticle.article_id);
        }
    }, [parsedArticle?.article_id]);

    const checkBookmark = async (newsId: string) => {
        try {
            const token = await AsyncStorage.getItem("bookmark");
            if (!token) {
                setBookmark(false);
                return;
            }
            const res = JSON.parse(token);
            const isBookmarked = res.some((item: any) => typeof item === 'string' ? item === newsId : item.article_id === newsId);
            setBookmark(isBookmarked);
        } catch (error) {
            console.error("Error checking bookmark:", error);
        }
    };

    const saveBookmark = async (newsId: string) => {
        try {
            const token = await AsyncStorage.getItem("bookmark");
            const res = token ? JSON.parse(token) : [];

            const exists = res.some((item: any) => typeof item === 'string' ? item === newsId : item.article_id === newsId);

            if (!exists) {
                res.push(parsedArticle);
                await AsyncStorage.setItem("bookmark", JSON.stringify(res));
                setBookmark(true);
            }
        } catch (error) {
            console.error("Error saving bookmark:", error);
        }
    };

    const removeBookmark = async (newsId: string) => {
        try {
            const token = await AsyncStorage.getItem("bookmark");
            const res = token ? JSON.parse(token) : [];

            const updated = res.filter((item: any) => typeof item === 'string' ? item !== newsId : item.article_id !== newsId);
            await AsyncStorage.setItem("bookmark", JSON.stringify(updated));
            setBookmark(false);
        } catch (error) {
            console.error("Error removing bookmark:", error);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Stack.Screen options={{ headerShown: false }} />
            {/* Header / Bouton Retour */}
            <View style={[styles.header, {
                backgroundColor: colors.cardBackground,
                borderBottomColor: colors.borderColor,
                flexDirection: isRTL ? 'row-reverse' : 'row'
            }]}>
                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, { transform: [{ rotate: isRTL ? '180deg' : '0deg' }] }]}>
                    <Ionicons name="arrow-back" size={24} color={colors.black} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.black, textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={1}>{t('newsDetails.title')}</Text>

                <TouchableOpacity
                    style={styles.headerIcon}
                    onPress={() =>
                        bookmark ? removeBookmark(parsedArticle.article_id) : saveBookmark(parsedArticle.article_id)
                    }
                >
                    <Ionicons
                        name={bookmark ? "heart" : "bookmark-outline"}
                        size={24}
                        color={bookmark ? "red" : colors.black}
                    />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Image */}
                {parsedArticle.image_url ? (
                    <Image source={{ uri: parsedArticle.image_url }} style={styles.image} />
                ) : null}

                {/* Contenu Texte */}
                <View style={[styles.contentContainer, { backgroundColor: colors.cardBackground, alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
                    {/* Source & Date */}
                    <View style={[styles.metaData, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                        <Text style={styles.source}>{parsedArticle.source_name || t('newsDetails.media')}</Text>
                        <Text style={[styles.date, { color: colors.darkGrey }]}>{moment(parsedArticle.pubDate).format('DD MMM. YYYY, HH:mm')}</Text>
                    </View>

                    {/* Titre */}
                    <Text style={[styles.title, { color: colors.black, textAlign: isRTL ? 'right' : 'left' }]}>
                        {parsedArticle.title}
                    </Text>

                    {/* Description Courte */}
                    {parsedArticle.description ? (
                        <Text style={[styles.description, { color: colors.softText, textAlign: isRTL ? 'right' : 'left' }]}>
                            {parsedArticle.description}
                        </Text>
                    ) : null}

                    {/* Contenu détaillé (souvent très court ou coupé sur les API gratuites, d'où le bouton externe) */}
                    {parsedArticle.content ? (
                        <Text style={[styles.content, { color: colors.softText, textAlign: isRTL ? 'right' : 'left' }]}>
                            {parsedArticle.content.replace(/\[\+\d+ chars\]/g, '') /* Retire le suffixe limitant des API si présent */}
                        </Text>
                    ) : null}

                    {/* Bouton Voir Plus */}
                    <TouchableOpacity style={[styles.readMoreButton, { flexDirection: isRTL ? 'row-reverse' : 'row' }]} onPress={openOriginalNews} activeOpacity={0.8}>
                        <Text style={styles.readMoreText}>{t('newsDetails.readMore')}</Text>
                        <Ionicons name="open-outline" size={18} color="#fff" style={{ transform: [{ scaleX: isRTL ? -1 : 1 }] }} />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingTop: 50, // Pour la Safe Area environ
        paddingBottom: 15,
        borderBottomWidth: 1,
    },
    backButton: {
        padding: 5,
        marginRight: 10,
    },
    headerIcon: {
        width: 36,
        height: 36,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    image: {
        width: '100%',
        height: 250,
        backgroundColor: '#ddd',
    },
    contentContainer: {
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: -20, // Chevauche un peu l'image pour un bel effet de design
    },
    metaData: {
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    source: {
        backgroundColor: '#ffebeb',
        color: '#FF4C4C',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15,
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    date: {
        fontSize: 12,
    },
    title: {
        fontSize: 22,
        fontWeight: '900',
        marginBottom: 15,
        lineHeight: 30,
    },
    description: {
        fontSize: 16,
        marginBottom: 20,
        lineHeight: 24,
        fontWeight: '500',
    },
    content: {
        fontSize: 15,
        lineHeight: 24,
        marginBottom: 30,
    },
    readMoreButton: {
        width: '100%',
        backgroundColor: '#FF4C4C',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 10,
    },
    readMoreText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
