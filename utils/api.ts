import AsyncStorage from "@react-native-async-storage/async-storage";

const GNEWS_API_KEY = process.env.EXPO_PUBLIC_GNEWS_API_KEY;

export interface UnifiedArticle {
    id: string;
    title: string;
    description: string;
    content: string;
    link: string;
    date: string;
    source: string;
    image: string;
}

// Nettoyage HTML
const cleanText = (text: any) => text?.replace(/<[^>]*>?/gm, '') || "";

// --------------------- GNews Breaking News ---------------------
export const fetchBreakingNews = async () => {
    try {
        const cache = await AsyncStorage.getItem("breakingNews");
        if (cache) return JSON.parse(cache);

        const url = `https://gnews.io/api/v4/top-headlines?category=general&lang=fr&country=ma&max=10&apikey=${GNEWS_API_KEY}`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();

        const articles = data.articles.map((item: any) => ({
            title: cleanText(item.title),
            description: cleanText(item.description),
            content: cleanText(item.content),
            link: item.url,
            publishedAt: item.publishedAt,
            source: { name: item.source?.name || "GNews" },
            image: item.image || null
        }));

        await AsyncStorage.setItem("breakingNews", JSON.stringify(articles));
        return articles;
    } catch (err) {
        console.log("GNews Error:", err);
        const cache = await AsyncStorage.getItem("breakingNews");
        return cache ? JSON.parse(cache) : [];
    }
};

// --------------------- GNews Categories ---------------------
export const fetchCategory = async (category) => {
    try {
        const cacheKey = `category_${category}`;
        const cache = await AsyncStorage.getItem(cacheKey);
        if (cache) return JSON.parse(cache);

        let url = `https://gnews.io/api/v4/top-headlines?lang=fr&country=ma&apikey=${GNEWS_API_KEY}`;
        if (category && category !== 'general') {
            url += `&category=${category}`;
        } else {
            url += `&category=general`;
        }

        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Erreur HTTP: ${res.status}`);
        }
        const data = await res.json();

        const articles = data.articles.map((item: any) => ({
            title: cleanText(item.title),
            description: cleanText(item.description),
            content: cleanText(item.content),
            link: item.url,
            publishedAt: item.publishedAt,
            source: { name: item.source?.name },
            image: item.image || null
        }));

        await AsyncStorage.setItem(cacheKey, JSON.stringify(articles));
        return articles;
    } catch (err) {
        console.log("GNews Error:", err);
        const cache = await AsyncStorage.getItem(`category_${category}`);
        return cache ? JSON.parse(cache) : [];
    }
};