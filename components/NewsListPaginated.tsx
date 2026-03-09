import { useLanguage } from "@/context/LanguageContext";
import { useThemeColors } from "@/hooks/useThemeColors";
import { fetchNewsPaginated } from "@/services/api";
import { NewsDataType } from "@/types";
import { Link } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
    category: string;
    ListHeaderComponent?: React.ReactElement | null;
};

export default function NewsListPaginated({ category, ListHeaderComponent }: Props) {
    const colors = useThemeColors();
    const { language, t } = useLanguage();
    const isRTL = language === 'ar';

    const [articles, setArticles] = useState<NewsDataType[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [isListEnd, setIsListEnd] = useState(false);

    const loadData = async (pageNumber: number, isRefresh = false) => {
        if (isListEnd && !isRefresh) return;

        try {
            const data = await fetchNewsPaginated(category, pageNumber, language);
            const newArticles = data.articles ? data.articles.map((item: any) => ({
                article_id: item.url,
                title: item.title,
                description: item.description,
                content: item.content,
                link: item.url,
                image_url: item.image,
                source_name: item.source?.name,
                pubDate: item.publishedAt,
                category: category,
            })) : [];

            if (isRefresh) {
                setArticles(newArticles);
            } else {
                setArticles((prev) => {
                    const combined = [...prev, ...newArticles];
                    const uniqueIds = new Set();
                    return combined.filter(item => {
                        if (!uniqueIds.has(item.article_id)) {
                            uniqueIds.add(item.article_id);
                            return true;
                        }
                        return false;
                    });
                });
            }

            if (newArticles.length === 0) {
                setIsListEnd(true);
            }

            setErrorMsg(null);
        } catch (error: any) {
            handleError(error.message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleError = (msg: string) => {
        switch (msg) {
            case 'API_KEY_MISSING':
                setErrorMsg(t('newsList.errorApiKey'));
                break;
            case 'NETWORK_ERROR':
                setErrorMsg(t('newsList.errorNetwork'));
                break;
            case 'BAD_REQUEST':
                setErrorMsg(t('newsList.errorBadRequest'));
                break;
            case 'UNAUTHORIZED_OR_QUOTA_REACHED':
                setErrorMsg(t('newsList.errorQuota'));
                setIsListEnd(true);
                break;
            default:
                setErrorMsg(t('newsList.errorGeneric'));
        }
    };

    useEffect(() => {
        setLoading(true);
        setPage(1);
        setIsListEnd(false);
        loadData(1, true);
    }, [category, language]);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setPage(1);
        setIsListEnd(false);
        loadData(1, true);
    }, [category, language]);

    const loadMore = () => {
        if (!loading && !isListEnd && !errorMsg) {
            const nextPage = page + 1;
            setPage(nextPage);
            loadData(nextPage);
        }
    };

    const renderFooter = () => {
        if (isListEnd) return <Text style={[styles.endText, { color: colors.darkGrey }]}>{t('newsList.noMore')}</Text>;
        if (loading && page > 1) return <ActivityIndicator style={{ margin: 20 }} size="large" color="#FF4C4C" />;

        if (!loading && articles.length > 0) {
            return (
                <TouchableOpacity onPress={loadMore} style={styles.loadMoreBtn}>
                    <Text style={styles.loadMoreText}>{t('newsList.loadMore')}</Text>
                </TouchableOpacity>
            );
        }

        return null;
    };

    if (loading && page === 1) {
        return (
            <View style={{ flex: 1 }}>
                {ListHeaderComponent}
                <ActivityIndicator size="large" color="#FF4C4C" style={{ marginTop: 50 }} />
            </View>
        );
    }

    if (errorMsg && articles.length === 0) {
        return (
            <View style={{ flex: 1 }}>
                {ListHeaderComponent}
                <View style={[styles.errorContainer, { backgroundColor: colors.background }]}>
                    <Text style={[styles.errorText, { textAlign: isRTL ? 'right' : 'center' }]}>{errorMsg}</Text>
                    <TouchableOpacity onPress={onRefresh} style={styles.retryBtn}>
                        <Text style={styles.retryTxt}>{t('newsList.retry')}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <FlatList
            data={articles}
            ListHeaderComponent={ListHeaderComponent}
            keyExtractor={(item, index) => `${item.article_id}-${index}`}
            contentContainerStyle={styles.container}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#FF4C4C"]} />
            }
            ListFooterComponent={renderFooter}
            renderItem={({ item }) => (
                <Link href={{ pathname: '/news-details', params: { article: JSON.stringify(item) } }} asChild>
                    <TouchableOpacity style={styles.itemCard}>
                        {item.image_url ? (
                            <Image source={{ uri: item.image_url }} style={styles.itemImageWide} resizeMode="cover" />
                        ) : (
                            <View style={[styles.itemImageWide, { backgroundColor: '#ddd' }]} />
                        )}
                        <View style={[styles.itemInfoWide, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
                            <Text style={[styles.itemCategory, { color: '#FF4C4C' }]}>{item.category}</Text>
                            <Text style={[styles.itemTitle, { color: colors.black, textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={3}>{item.title}</Text>
                            <Text style={[styles.itemSourceName, { color: colors.darkGrey, textAlign: isRTL ? 'right' : 'left' }]}>{item.source_name || "GNews"}</Text>
                        </View>
                    </TouchableOpacity>
                </Link>
            )}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingBottom: 50,
    },
    itemCard: {
        marginBottom: 25,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: 'transparent',
    },
    itemImageWide: {
        width: '100%',
        height: 200,
        borderRadius: 20,
    },
    itemInfoWide: {
        marginTop: 12,
        gap: 6,
    },
    itemCategory: {
        fontSize: 12,
        textTransform: "capitalize",
        fontWeight: "bold",
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: "700",
        lineHeight: 22,
    },
    itemSourceName: {
        fontSize: 12,
        fontWeight: '400',
        marginTop: 2,
    },
    errorContainer: {
        padding: 20,
        alignItems: 'center',
        marginTop: 40,
    },
    errorText: {
        color: '#FF4C4C',
        textAlign: 'center',
        marginBottom: 10,
        fontWeight: 'bold',
    },
    retryBtn: {
        backgroundColor: '#FF4C4C',
        padding: 10,
        borderRadius: 5,
    },
    retryTxt: {
        color: '#fff',
        fontWeight: 'bold',
    },
    endText: {
        textAlign: 'center',
        marginVertical: 20,
        fontSize: 12,
    },
    loadMoreBtn: {
        backgroundColor: '#FF4C4C',
        paddingVertical: 12,
        borderRadius: 8,
        marginVertical: 20,
        alignItems: 'center',
    },
    loadMoreText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    }
});
