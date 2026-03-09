import { useRouter } from 'expo-router';
import moment from 'moment';
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { UnifiedArticle } from '../utils/api';

interface Props {
    articles: UnifiedArticle[];
    isLoading: boolean;
    onRefresh?: () => void;
}

const NewsListUnified = ({ articles, isLoading, onRefresh }: Props) => {
    const router = useRouter();

    const renderItem = ({ item }: { item: UnifiedArticle }) => (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => {
                // Dans Expo Router, on utilise push avec l'ID
                // On passe l'article entier via les params ou on le refetch dans le détail
                router.push({
                    pathname: '/news-details',
                    params: {
                        article: JSON.stringify(item)
                    }
                });
            }}
        >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.content}>
                <Text style={styles.source}>{item.source}</Text>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <View style={styles.footer}>
                    <Text style={styles.date}>{moment(item.date).fromNow()}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <FlatList
            data={articles}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            onRefresh={onRefresh}
            refreshing={isLoading}
            ListEmptyComponent={!isLoading ? <Text style={styles.empty}>Aucun article trouvé.</Text> : null}
        />
    );
};

export default NewsListUnified;

const styles = StyleSheet.create({
    list: {
        padding: 15,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 15,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    image: {
        width: 100,
        height: 100,
    },
    content: {
        flex: 1,
        padding: 10,
        justifyContent: 'space-between',
    },
    source: {
        fontSize: 10,
        color: '#FF4C4C',
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    date: {
        fontSize: 10,
        color: '#999',
    },
    empty: {
        textAlign: 'center',
        marginTop: 50,
        color: '#999',
    }
});
