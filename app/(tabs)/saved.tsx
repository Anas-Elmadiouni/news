import Loading from '@/components/Loading';
import { NewsItem } from '@/components/NewsList';
import { useLanguage } from '@/context/LanguageContext';
import { useThemeColors } from '@/hooks/useThemeColors';
import { NewsService } from '@/services/NewsService';
import { NewsDataType } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import { Link, Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Page = () => {
  const [bookmarkNews, setBookmarkNews] = useState<NewsDataType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const isFocused = useIsFocused();
  const colors = useThemeColors();
  const { t } = useLanguage();

  useEffect(() => {
    if (isFocused) {
      fetchBookmark();
    }
  }, [isFocused]);

  const fetchBookmark = async () => {
    setIsLoading(true);
    try {
      const token = await AsyncStorage.getItem("bookmark");
      if (token) {
        const res = JSON.parse(token);
        if (res.length > 0) {
          const articles = [];
          for (const item of res) {
            if (typeof item === 'string') {
              // Legacy ID format, attempt to retrieve
              const article = await NewsService.getArticleById(item);
              if (article) articles.push(article);
            } else {
              // New object format
              articles.push(item);
            }
          }
          setBookmarkNews(articles);
        } else {
          setBookmarkNews([]);
        }
      } else {
        setBookmarkNews([]);
      }
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: colors.cardBackground },
          headerTintColor: colors.black,
          title: t('saved.title'),
        }}
      />

      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {isLoading ? (
          <Loading size={"large"} />
        ) : (
          bookmarkNews.length > 0 ? (
            <FlatList
              data={bookmarkNews}
              keyExtractor={(item) => item.article_id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                return (
                  <Link href={{ pathname: '/news-details', params: { article: JSON.stringify(item) } }} asChild>
                    <TouchableOpacity>
                      <NewsItem item={item} />
                    </TouchableOpacity>
                  </Link>
                );
              }}
            />
          ) : (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
              <Text style={{ fontSize: 20, color: colors.darkGrey }}>{t('saved.noBookmark')}</Text>
            </View>
          )
        )
        }
      </View>
    </>
  )
}

export default Page

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
})