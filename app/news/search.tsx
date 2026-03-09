import Loading from "@/components/Loading";
import { NewsItem } from "@/components/NewsList";
import { useLanguage } from "@/context/LanguageContext";
import { useThemeColors } from "@/hooks/useThemeColors";
import { NewsDataType } from "@/types";
import { Ionicons } from "@expo/vector-icons";

import { Link, Stack, router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

type Props = {};

const search = (props: Props) => {
  const { query, category, country } = useLocalSearchParams<{
    query: string;
    category: string;
    country: string;
  }>();

  const [news, setNews] = useState<NewsDataType[]>([]);
  const [loading, setLoading] = useState(true);
  const colors = useThemeColors();
  const { language, t } = useLanguage();

  useEffect(() => {
    getNews();
  }, [language]); // Refresh when language changes

  const getNews = async () => {
    setLoading(true);
    try {
      const gnewsApiKey = process.env.EXPO_PUBLIC_GNEWS_API_KEY;
      if (!gnewsApiKey) {
        throw new Error("Missing GNews API Key");
      }

      let url = "";

      // GNews /search requires 'q'. Use language from context.
      if (query && query.trim() !== "") {
        const queryTerm = encodeURIComponent(query.trim());
        let catParam = category ? `&category=${category}` : '&category=general';
        let countryParam = country ? `&country=${country}` : '';

        url = `https://gnews.io/api/v4/search?q=${queryTerm}&lang=${language}&max=10${countryParam}${catParam}&apikey=${gnewsApiKey}`;
      } else {
        let catParam = category ? `&category=${category}` : '&category=general';
        let countryParam = country ? `&country=${country}` : '';
        url = `https://gnews.io/api/v4/top-headlines?lang=${language}&max=10${countryParam}${catParam}&apikey=${gnewsApiKey}`;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();

      if (data && data.articles) {
        const mappedArticles = data.articles.map((item: any) => ({
          article_id: item.url,
          title: item.title,
          description: item.description,
          content: item.content,
          link: item.url,
          image_url: item.image,
          source_name: item.source?.name,
          pubDate: item.publishedAt,
          category: category || 'search'
        }));
        setNews(mappedArticles);
      }
      setLoading(false);
    } catch (error: any) {
      console.log("Error Message", error.message);
      setLoading(false);
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <TouchableOpacity
              style={styles.headerIcon}
              onPress={() => {
                router.back();
              }}
            >
              <Ionicons name="arrow-back" size={22} color={colors.black} />
            </TouchableOpacity>
          ),
          title: t('search.title'),
          headerStyle: { backgroundColor: colors.cardBackground },
          headerTintColor: colors.black,
        }}
      />

      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {loading ? (
          <Loading size={"large"} />
        ) : (
          <FlatList
            data={news}
            keyExtractor={(_, index) => `list_item_${index}`}
            showsHorizontalScrollIndicator={false}
            renderItem={({ index, item }) => {
              return (
                <Link href={{ pathname: '/news-details', params: { article: JSON.stringify(item) } }} asChild key={index}>
                  <TouchableOpacity>
                    <NewsItem item={item} />
                  </TouchableOpacity>
                </Link>
              );
            }}
          />
        )}
      </View>
    </>
  );
};

export default search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerIcon: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
});
