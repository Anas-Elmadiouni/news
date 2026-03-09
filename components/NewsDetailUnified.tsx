import { Ionicons } from '@expo/vector-icons';
import moment from 'moment';
import React from 'react';
import { Image, Linking, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { UnifiedArticle } from '../utils/api';

interface Props {
    article: UnifiedArticle;
}

const NewsDetailUnified = ({ article }: Props) => {

    const handleReadMore = () => {
        Linking.openURL(article.url);
    };

    const handleShare = async () => {
        try {
            await Share.share({
                message: `${article.title}\n\n${article.url}`,
            });
        } catch (error) {
            console.error('Sharing error:', error);
        }
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <Image source={{ uri: article.image }} style={styles.headerImage} />

            <View style={styles.body}>
                <View style={styles.metaRow}>
                    <Text style={styles.source}>{article.source}</Text>
                    <Text style={styles.date}>{moment(article.date).format('DD MMM YYYY, HH:mm')}</Text>
                </View>

                <Text style={styles.title}>{article.title}</Text>

                <View style={styles.divider} />

                <Text style={styles.description}>{article.description}</Text>

                <Text style={styles.content}>
                    {article.content ? article.content.replace(/<[^>]*>?/gm, '') : 'Pas de contenu supplémentaire disponible.'}
                </Text>

                <TouchableOpacity style={styles.readMoreBtn} onPress={handleReadMore}>
                    <Text style={styles.readMoreText}>Read Full Article</Text>
                    <Ionicons name="open-outline" size={18} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
                    <Ionicons name="share-social-outline" size={20} color="#FF4C4C" />
                    <Text style={styles.shareText}>Partager l'article</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default NewsDetailUnified;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    headerImage: {
        width: '100%',
        height: 250,
    },
    body: {
        padding: 20,
        marginTop: -20,
        backgroundColor: '#fff',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    source: {
        backgroundColor: '#FF4C4C',
        color: '#fff',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 5,
        fontSize: 10,
        fontWeight: '800',
        textTransform: 'uppercase',
    },
    date: {
        fontSize: 12,
        color: '#999',
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: '#1a1a2e',
        lineHeight: 30,
        marginBottom: 15,
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginBottom: 15,
    },
    description: {
        fontSize: 16,
        fontWeight: '600',
        color: '#555',
        lineHeight: 24,
        marginBottom: 20,
        fontStyle: 'italic',
    },
    content: {
        fontSize: 15,
        color: '#333',
        lineHeight: 26,
        marginBottom: 30,
    },
    readMoreBtn: {
        backgroundColor: '#FF4C4C',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 15,
        borderRadius: 12,
        gap: 10,
        marginBottom: 15,
    },
    readMoreText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    shareBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        gap: 8,
    },
    shareText: {
        color: '#FF4C4C',
        fontSize: 14,
        fontWeight: '600',
    }
});
