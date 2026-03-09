import AsyncStorage from '@react-native-async-storage/async-storage';

import { NewsDataType } from '../types';
import { cleanHTML } from '../utils/htmlUtils';

const GNEWS_API_URL = 'https://gnews.io/api/v4';

const CACHE_EXPIRY = 30 * 60 * 1000; // 30 minutes cache

/**
 * Service pour la gestion des actualités (GNews)
 */
export const NewsService = {

    /**
     * Récupère les Breaking News via GNews API
     */
    async fetchBreakingNews(lang: string = 'en', country?: string): Promise<NewsDataType[]> {
        const countryKey = country || 'any';
        const CACHE_KEY = `cache_breaking_news_v2_${lang}_${countryKey}`;
        const API_KEY = process.env.EXPO_PUBLIC_GNEWS_API_KEY;

        try {
            const cachedData = await AsyncStorage.getItem(CACHE_KEY);
            if (cachedData) {
                const { timestamp, data } = JSON.parse(cachedData);
                if (Date.now() - timestamp < CACHE_EXPIRY) {
                    return data;
                }
            }

            if (!API_KEY) {
                console.warn('GNews API Key manquante');
                return cachedData ? JSON.parse(cachedData).data : [];
            }

            // On ne met le pays que s'il est spécifié pour maximiser les résultats
            let url = `${GNEWS_API_URL}/top-headlines?category=general&lang=${lang}&max=10&apikey=${API_KEY}`;
            if (country) {
                url += `&country=${country}`;
            }

            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const data = await response.json();
            if (!data.articles) return [];

            const articles: NewsDataType[] = data.articles.map((item: any, index: number) => ({
                article_id: item.url || `gnews-breaking-${index}`,
                title: item.title,
                description: cleanHTML(item.description),
                content: cleanHTML(item.content),
                link: item.url,
                image_url: item.image || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000&auto=format&fit=crop',
                source_name: item.source?.name || 'GNews',
                pubDate: item.publishedAt,
                category: 'breaking'
            }));

            await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({
                timestamp: Date.now(),
                data: articles
            }));

            return articles;
        } catch (error) {
            console.error('Error fetchBreakingNews:', error);
            const cached = await AsyncStorage.getItem(CACHE_KEY);
            return cached ? JSON.parse(cached).data : [];
        }
    },

    /**
     * Récupère les articles par catégorie via GNews API
     */
    async fetchCategory(category: string, lang: string = 'en', country?: string): Promise<NewsDataType[]> {
        const countryKey = country || 'any';
        const CACHE_KEY = `cache_cat_v2_${category}_${lang}_${countryKey}`;
        const API_KEY = process.env.EXPO_PUBLIC_GNEWS_API_KEY;

        try {
            const cachedData = await AsyncStorage.getItem(CACHE_KEY);
            if (cachedData) {
                const { timestamp, data } = JSON.parse(cachedData);
                if (Date.now() - timestamp < CACHE_EXPIRY) {
                    return data;
                }
            }

            if (!API_KEY) return cachedData ? JSON.parse(cachedData).data : [];

            const catParam = category && category !== 'general' ? category : 'general';
            let url = `${GNEWS_API_URL}/top-headlines?category=${catParam}&lang=${lang}&max=20&apikey=${API_KEY}`;
            if (country) {
                url += `&country=${country}`;
            }

            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const data = await response.json();
            if (!data.articles) return [];

            const articles: NewsDataType[] = data.articles.map((item: any, index: number) => ({
                article_id: item.url || `gnews-${category}-${index}`,
                title: item.title,
                description: cleanHTML(item.description),
                content: cleanHTML(item.content),
                link: item.url,
                image_url: item.image || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000&auto=format&fit=crop',
                source_name: item.source.name,
                pubDate: item.publishedAt,
                category: category
            }));

            await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({
                timestamp: Date.now(),
                data: articles
            }));

            return articles;
        } catch (error) {
            console.error(`Error fetchCategory ${category}:`, error);
            const cached = await AsyncStorage.getItem(CACHE_KEY);
            return cached ? JSON.parse(cached).data : [];
        }
    },

    async getArticleById(id: string): Promise<NewsDataType | null> {
        const keys = await AsyncStorage.getAllKeys();
        const newsKeys = keys.filter(key => key.startsWith('cache_'));

        for (const key of newsKeys) {
            const cachedString = await AsyncStorage.getItem(key);
            if (cachedString) {
                const { data } = JSON.parse(cachedString);
                const article = data.find((a: NewsDataType) => a.article_id === id);
                if (article) return article;
            }
        }
        return null;
    },

    async fetchArticlesByIds(ids: string[]): Promise<NewsDataType[]> {
        const articles: NewsDataType[] = [];
        for (const id of ids) {
            const article = await this.getArticleById(id);
            if (article) articles.push(article);
        }
        return articles;
    }
};
