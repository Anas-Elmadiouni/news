import newsCategoryList from '@/constants/Categories'
import { useLanguage } from '@/context/LanguageContext'
import { useThemeColors } from '@/hooks/useThemeColors'
import React, { useRef } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

type Props = {
    onCategoryChanged: (category: string) => void;
    selectedCategory?: string;
}

const Categories = ({ onCategoryChanged, selectedCategory = 'general' }: Props) => {
    const scrollRef = useRef<ScrollView>(null);
    const itemRef = useRef<any[]>([]);
    const colors = useThemeColors();
    const { t, language } = useLanguage();

    const fullList = newsCategoryList.map(item => ({
        ...item,
        displayTitle: t(`cat.${item.slug || 'all'}`)
    }));

    const activeIndex = fullList.findIndex(item =>
        (item.slug === selectedCategory) || (selectedCategory === 'general' && item.slug === '')
    );
    const currentIndex = activeIndex >= 0 ? activeIndex : 0;

    const handleSelectCategory = (index: number) => {
        const item = fullList[index];
        const selected = itemRef.current[index]

        selected?.measure((x: any) => {
            scrollRef.current?.scrollTo({
                x: x - 20,
                y: 0,
                animated: true
            })
        })

        onCategoryChanged(item.slug)
    }

    return (
        <View>
            <Text style={[styles.title, { color: colors.black, textAlign: language === 'ar' ? 'right' : 'left', marginRight: language === 'ar' ? 20 : 0 }]}>
                {t('header.trendingNow')}
            </Text>
            <ScrollView
                ref={scrollRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[styles.itemsWrapper, { flexDirection: language === 'ar' ? 'row-reverse' : 'row' }]}
            >
                {
                    fullList.map((item, index) => (
                        <TouchableOpacity
                            ref={(el) => { itemRef.current[index] = el }}
                            key={index}
                            style={[
                                styles.item,
                                { borderColor: colors.darkGrey },
                                index === currentIndex && { backgroundColor: '#FF4C4C', borderColor: '#FF4C4C' },
                            ]}
                            onPress={() => handleSelectCategory(index)}>

                            <Text style={[
                                styles.itemText,
                                { color: colors.darkGrey },
                                index === currentIndex && { color: '#fff', fontWeight: '600' },
                            ]}>
                                {item.displayTitle}
                            </Text>
                        </TouchableOpacity>
                    ))
                }
            </ScrollView>
        </View>
    )
}

export default Categories

const styles = StyleSheet.create({
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
        marginLeft: 20
    },
    itemsWrapper: {
        gap: 20,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginBottom: 10
    },
    item: {
        borderWidth: 1,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 10
    },
    itemText: {
        fontSize: 14,
        letterSpacing: 0.5
    },
})