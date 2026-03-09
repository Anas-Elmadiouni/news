import { useThemeColors } from '@/hooks/useThemeColors';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSpring,
} from 'react-native-reanimated';

type PrayerCardProps = {
    name: string;
    arabic: string;
    time: string;
    icon: string;
    index: number;
    isNext?: boolean;
    nextLabel?: string;
};

const PrayerCard = ({ name, arabic, time, icon, index, isNext, nextLabel = 'Next' }: PrayerCardProps) => {
    const colors = useThemeColors();
    const translateY = useSharedValue(40);
    const opacity = useSharedValue(0);

    useEffect(() => {
        translateY.value = withDelay(
            index * 100,
            withSpring(0, { damping: 15, stiffness: 120 })
        );
        opacity.value = withDelay(
            index * 100,
            withSpring(1, { damping: 15, stiffness: 120 })
        );
    }, [index]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
        opacity: opacity.value,
    }));

    return (
        <Animated.View
            style={[
                styles.card,
                {
                    backgroundColor: isNext ? colors.tint : colors.cardBackground,
                    borderColor: isNext ? colors.tint : colors.borderColor,
                },
                animatedStyle,
            ]}
        >
            <View style={styles.leftSection}>
                <View
                    style={[
                        styles.iconContainer,
                        {
                            backgroundColor: isNext
                                ? 'rgba(255,255,255,0.2)'
                                : colors.searchBarBackground,
                        },
                    ]}
                >
                    <Ionicons
                        name={icon as any}
                        size={24}
                        color={isNext ? '#fff' : colors.tint}
                    />
                </View>
                <View style={styles.textContainer}>
                    <Text
                        style={[
                            styles.prayerName,
                            { color: isNext ? '#fff' : colors.black },
                        ]}
                    >
                        {name}
                    </Text>
                    <Text
                        style={[
                            styles.arabicName,
                            { color: isNext ? 'rgba(255,255,255,0.8)' : colors.darkGrey },
                        ]}
                    >
                        {arabic}
                    </Text>
                </View>
            </View>

            <View style={styles.rightSection}>
                {isNext && (
                    <View style={styles.nextBadge}>
                        <Text style={styles.nextBadgeText}>{nextLabel}</Text>
                    </View>
                )}
                <Text
                    style={[
                        styles.time,
                        { color: isNext ? '#fff' : colors.black },
                    ]}
                >
                    {time}
                </Text>
            </View>
        </Animated.View>
    );
};

export default PrayerCard;

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 18,
        paddingVertical: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    iconContainer: {
        width: 46,
        height: 46,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        gap: 2,
    },
    prayerName: {
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.3,
    },
    arabicName: {
        fontSize: 14,
        fontWeight: '400',
    },
    rightSection: {
        alignItems: 'flex-end',
        gap: 4,
    },
    time: {
        fontSize: 20,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    nextBadge: {
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
    },
    nextBadgeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
});
