import Loading from '@/components/Loading';
import { useThemeColors } from '@/hooks/useThemeColors';
import { NewsService } from '@/services/NewsService';
import { NewsDataType } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import Moment from 'moment';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const NewsDetails = () => {
  const [article, setArticle] = useState<NewsDataType | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookmark, setBookmark] = useState(false);
  const colors = useThemeColors();

  const { id } = useLocalSearchParams<{ id: string }>();

  useEffect(() => {
    getNews();
  }, [id]);

  useEffect(() => {
    if (!loading && article) {
      checkBookmark(article.article_id);
    }
  }, [loading, article]);

  const getNews = async () => {
    if (!id) return;
    try {
      const data = await NewsService.getArticleById(id);
      setArticle(data);
    } catch (error) {
      console.error("Error loading article details:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveBookmark = async (newsId: string) => {
    try {
      const token = await AsyncStorage.getItem("bookmark");
      const res = token ? JSON.parse(token) : [];

      const exists = res.some((item: any) => typeof item === 'string' ? item === newsId : item.article_id === newsId);

      if (!exists && article) {
        res.push(article);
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

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.headerIcon}>
              <Ionicons name="arrow-back" size={22} color={colors.black} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity
              style={styles.headerIcon}
              onPress={() =>
                article && (bookmark
                  ? removeBookmark(article.article_id)
                  : saveBookmark(article.article_id))
              }
            >
              <Ionicons
                name={bookmark ? "heart" : "bookmark-outline"}
                size={22}
                color={bookmark ? "red" : colors.black}
              />
            </TouchableOpacity>
          ),
          title: "",
          headerStyle: { backgroundColor: colors.cardBackground },
          headerTintColor: colors.black,
        }}
      />

      {loading ? (
        <Loading size={"large"} />
      ) : article ? (
        <ScrollView contentContainerStyle={styles.contentContainer} style={[styles.container, { backgroundColor: colors.background }]}>
          <Text style={[styles.title, { color: colors.black }]}>{article.title}</Text>

          <View style={styles.newsInfoWrapper}>
            <Text style={[styles.newsInfo, { color: colors.darkGrey }]}>
              {Moment(article.pubDate).format('MMMM DD, hh:mm a')}
            </Text>
            <Text style={[styles.newsInfo, { color: colors.darkGrey }]}>{article.source_name}</Text>
          </View>

          <Image source={{ uri: article.image_url }} style={styles.newsImg} />

          <Text style={[styles.newsContent, { color: colors.softText }]}>
            {article.content || article.description}
          </Text>
        </ScrollView>
      ) : (
        <View style={[styles.container, { backgroundColor: colors.background, padding: 20 }]}>
          <Text style={{ color: colors.black }}>Article non trouvé...</Text>
        </View>
      )}
    </>
  );
};

export default NewsDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  newsImg: {
    width: "100%",
    height: 300,
    marginBottom: 20,
    borderRadius: 10,
  },
  newsInfoWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  newsInfo: {
    fontSize: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 10,
    letterSpacing: 0.6,
  },
  newsContent: {
    fontSize: 14,
    letterSpacing: 0.8,
    lineHeight: 22,
  },
  headerIcon: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
});
