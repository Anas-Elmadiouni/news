import BreakingNews from "@/components/BreakingNews";
import Categories from "@/components/Categories";
import Header from "@/components/Header";
import Loading from "@/components/Loading";
import NewsListPaginated from "@/components/NewsListPaginated";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useThemeColors } from "@/hooks/useThemeColors";
import { NewsService } from "@/services/NewsService";
import { NewsDataType } from "@/types";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {};

const Page = (props: Props) => {
  const { isDarkMode } = useTheme();
  const colors = useThemeColors();
  const { language } = useLanguage();

  const { top: safeTop } = useSafeAreaInsets();
  const [breakingNews, setBreakingNews] = useState<NewsDataType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('general');

  useEffect(() => {
    fetchBreakingNews();
  }, [language]); // Déclenche le rechargement au changement de langue



  const fetchBreakingNews = async () => {
    setLoading(true);
    try {
      // On ne passe que la langue pour avoir les actualités globales dans cette langue
      const breaking = await NewsService.fetchBreakingNews(language);
      setBreakingNews(breaking);
    } catch (error) {
      console.error("Error fetching breaking news:", error);
    } finally {
      setLoading(false);
    }
  };

  const onCatChanged = (category: string) => {
    const catSlug = category.length === 0 ? 'general' : category.toLowerCase();
    setSelectedCategory(catSlug);
  };

  return (
    <View style={[styles.container, { paddingTop: safeTop, backgroundColor: colors.background }]}>
      <StatusBar style={isDarkMode ? "light" : "dark"} />

      <NewsListPaginated
        category={selectedCategory}
        ListHeaderComponent={
          <View>
            <Header />

            {loading ? (
              <Loading size={"large"} />
            ) : (
              <BreakingNews newsList={breakingNews} />
            )}
            <Categories
              onCategoryChanged={onCatChanged}
              selectedCategory={selectedCategory}
            />
          </View>
        }
      />
    </View>
  );
};

export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
