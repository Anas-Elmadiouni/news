import PrayerCard from '@/components/PrayerCard';
import { useLanguage } from '@/context/LanguageContext';
import { useThemeColors } from '@/hooks/useThemeColors';
import {
    COUNTRIES_BY_REGION,
    fetchPrayerTimes,
    getAllCities,
    PRAYER_INFO,
} from '@/services/prayerApi';
import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    RefreshControl,
    ScrollView,
    SectionList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

type PrayerTimings = {
    Fajr: string;
    Dhuhr: string;
    Asr: string;
    Maghrib: string;
    Isha: string;
};

type PrayerData = {
    timings: PrayerTimings;
    date: {
        readable: string;
        hijri: {
            date: string;
            day: string;
            month: { number: number; en: string; ar: string };
            year: string;
            weekday: { en: string; ar: string };
        };
        gregorian: {
            date: string;
            day: string;
            month: { number: number; en: string };
            year: string;
            weekday: { en: string };
        };
    };
};

type CityItem = {
    city: string;
    country: string;
    flag: string;
    countryLabel: string;
    region: string;
    label: string;
    searchKey: string;
};

const PrayerTimesScreen = () => {
    const colors = useThemeColors();
    const { t } = useLanguage();
    const allCities = useMemo(() => getAllCities(), []);

    const [selectedCity, setSelectedCity] = useState<CityItem>(allCities[0]); // Default: Casablanca
    const [prayerData, setPrayerData] = useState<PrayerData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showCityPicker, setShowCityPicker] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [browseMode, setBrowseMode] = useState<'search' | 'browse'>('search');
    const searchInputRef = useRef<TextInput>(null);

    const loadPrayerTimes = useCallback(async (showRefresh = false) => {
        if (showRefresh) {
            setIsRefreshing(true);
        } else {
            setIsLoading(true);
        }
        setError(null);

        try {
            const data = (await fetchPrayerTimes(selectedCity.city, selectedCity.country)) as PrayerData;
            setPrayerData(data);
        } catch (err: any) {
            switch (err.message) {
                case 'NETWORK_ERROR':
                    setError(t('prayer.errorNetwork'));
                    break;
                case 'BAD_REQUEST':
                    setError(t('prayer.errorBadRequest'));
                    break;
                default:
                    setError(t('prayer.errorGeneric'));
            }
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    }, [selectedCity]);

    useEffect(() => {
        loadPrayerTimes();
    }, [loadPrayerTimes]);

    // ── Search filtering ──
    const filteredCities = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const q = searchQuery.toLowerCase().trim();
        return allCities
            .filter((c: CityItem) => c.searchKey.includes(q))
            .slice(0, 30); // limit results for performance
    }, [searchQuery, allCities]);

    // ── Browse sections (grouped by region → country) ──
    const browseSections = useMemo(() => {
        const sections: { title: string; data: { country: string; flag: string; label: string; cities: string[] }[] }[] = [];
        for (const region of COUNTRIES_BY_REGION) {
            sections.push({
                title: region.region,
                data: region.countries.map((c) => ({
                    country: c.country,
                    flag: c.flag,
                    label: c.label,
                    cities: c.cities,
                })),
            });
        }
        return sections;
    }, []);

    // ── Expanded country in browse mode ──
    const [expandedCountry, setExpandedCountry] = useState<string | null>(null);

    const getNextPrayer = (): string | null => {
        if (!prayerData?.timings) return null;
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();
        const prayerOrder = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;
        for (const prayer of prayerOrder) {
            const timeStr = prayerData.timings[prayer];
            if (timeStr) {
                const [hours, minutes] = timeStr.split(':').map(Number);
                const prayerMinutes = hours * 60 + minutes;
                if (prayerMinutes > currentMinutes) return prayer;
            }
        }
        return 'Fajr';
    };

    const nextPrayer = getNextPrayer();

    const handleCitySelect = (city: string, country: string) => {
        const found = allCities.find((c: CityItem) => c.city === city && c.country === country);
        if (found) {
            setSelectedCity(found);
            setShowCityPicker(false);
            setSearchQuery('');
            setExpandedCountry(null);
        }
    };

    const openCityPicker = () => {
        setShowCityPicker(true);
        setSearchQuery('');
        setBrowseMode('search');
        setExpandedCountry(null);
    };

    // ── Search result item ──
    const renderSearchItem = ({ item }: { item: CityItem }) => (
        <TouchableOpacity
            style={[
                styles.searchResultItem,
                {
                    backgroundColor:
                        selectedCity.city === item.city && selectedCity.country === item.country
                            ? colors.tint
                            : colors.searchBarBackground,
                },
            ]}
            onPress={() => handleCitySelect(item.city, item.country)}
            activeOpacity={0.7}
        >
            <View style={styles.searchResultInfo}>
                <Text
                    style={[
                        styles.searchResultCity,
                        {
                            color:
                                selectedCity.city === item.city && selectedCity.country === item.country
                                    ? '#fff'
                                    : colors.black,
                        },
                    ]}
                >
                    {item.flag} {item.city}
                </Text>
                <Text
                    style={[
                        styles.searchResultCountry,
                        {
                            color:
                                selectedCity.city === item.city && selectedCity.country === item.country
                                    ? 'rgba(255,255,255,0.8)'
                                    : colors.darkGrey,
                        },
                    ]}
                >
                    {item.countryLabel}
                </Text>
            </View>
            {selectedCity.city === item.city && selectedCity.country === item.country && (
                <Ionicons name="checkmark-circle" size={22} color="#fff" />
            )}
        </TouchableOpacity>
    );

    // ── Browse mode: country item with expandable cities ──
    const renderBrowseCountry = ({ item }: { item: { country: string; flag: string; label: string; cities: string[] } }) => {
        const isExpanded = expandedCountry === item.country;
        return (
            <View>
                <TouchableOpacity
                    style={[styles.countryItem, { backgroundColor: colors.searchBarBackground }]}
                    onPress={() => setExpandedCountry(isExpanded ? null : item.country)}
                    activeOpacity={0.7}
                >
                    <Text style={[styles.countryItemText, { color: colors.black }]}>
                        {item.flag} {item.label}
                    </Text>
                    <View style={styles.countryItemRight}>
                        <Text style={[styles.cityCount, { color: colors.darkGrey }]}>
                            {item.cities.length} villes
                        </Text>
                        <Ionicons
                            name={isExpanded ? 'chevron-up' : 'chevron-down'}
                            size={18}
                            color={colors.darkGrey}
                        />
                    </View>
                </TouchableOpacity>
                {isExpanded && (
                    <View style={[styles.citiesGrid, { backgroundColor: colors.cardBackground }]}>
                        {item.cities.map((city) => {
                            const isSelected = selectedCity.city === city && selectedCity.country === item.country;
                            return (
                                <TouchableOpacity
                                    key={city}
                                    style={[
                                        styles.cityChip,
                                        {
                                            backgroundColor: isSelected ? colors.tint : colors.searchBarBackground,
                                        },
                                    ]}
                                    onPress={() => handleCitySelect(city, item.country)}
                                    activeOpacity={0.7}
                                >
                                    <Text
                                        style={[
                                            styles.cityChipText,
                                            { color: isSelected ? '#fff' : colors.black },
                                        ]}
                                        numberOfLines={1}
                                    >
                                        {city}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                )}
            </View>
        );
    };

    // ── City Picker Modal ──
    const renderCityPicker = () => (
        <Modal
            visible={showCityPicker}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={() => setShowCityPicker(false)}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[styles.modalContainer, { backgroundColor: colors.background }]}
            >
                {/* Modal Header */}
                <View style={[styles.modalHeader, { backgroundColor: colors.cardBackground, borderBottomColor: colors.borderColor }]}>
                    <Text style={[styles.modalTitle, { color: colors.black }]}>
                        {t('prayer.chooseCity')}
                    </Text>
                    <TouchableOpacity
                        onPress={() => setShowCityPicker(false)}
                        style={[styles.closeButton, { backgroundColor: colors.searchBarBackground }]}
                    >
                        <Ionicons name="close" size={22} color={colors.black} />
                    </TouchableOpacity>
                </View>

                {/* Current selection */}
                <View style={[styles.currentSelection, { backgroundColor: colors.tint }]}>
                    <Ionicons name="location" size={18} color="#fff" />
                    <Text style={styles.currentSelectionText}>
                        {selectedCity.flag} {selectedCity.city}, {selectedCity.countryLabel}
                    </Text>
                </View>

                {/* Search Bar */}
                <View style={[styles.searchBarContainer, { backgroundColor: colors.cardBackground }]}>
                    <View style={[styles.searchBar, { backgroundColor: colors.searchBarBackground }]}>
                        <Ionicons name="search" size={20} color={colors.darkGrey} />
                        <TextInput
                            ref={searchInputRef}
                            style={[styles.searchInput, { color: colors.black }]}
                            placeholder={t('prayer.searchPlaceholder')}
                            placeholderTextColor={colors.lightGrey}
                            value={searchQuery}
                            onChangeText={(text) => {
                                setSearchQuery(text);
                                if (text.trim()) setBrowseMode('search');
                            }}
                            autoCorrect={false}
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery('')}>
                                <Ionicons name="close-circle" size={20} color={colors.darkGrey} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {/* Toggle: Search / Browse */}
                <View style={[styles.toggleContainer, { backgroundColor: colors.cardBackground }]}>
                    <TouchableOpacity
                        style={[
                            styles.toggleButton,
                            browseMode === 'search' && { backgroundColor: colors.tint },
                        ]}
                        onPress={() => setBrowseMode('search')}
                    >
                        <Ionicons
                            name="search"
                            size={16}
                            color={browseMode === 'search' ? '#fff' : colors.darkGrey}
                        />
                        <Text
                            style={[
                                styles.toggleText,
                                { color: browseMode === 'search' ? '#fff' : colors.darkGrey },
                            ]}
                        >
                            {t('prayer.searchTab')}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.toggleButton,
                            browseMode === 'browse' && { backgroundColor: colors.tint },
                        ]}
                        onPress={() => {
                            setBrowseMode('browse');
                            setSearchQuery('');
                        }}
                    >
                        <Ionicons
                            name="globe-outline"
                            size={16}
                            color={browseMode === 'browse' ? '#fff' : colors.darkGrey}
                        />
                        <Text
                            style={[
                                styles.toggleText,
                                { color: browseMode === 'browse' ? '#fff' : colors.darkGrey },
                            ]}
                        >
                            {t('prayer.browseTab')}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Content */}
                {browseMode === 'search' ? (
                    searchQuery.trim() ? (
                        filteredCities.length > 0 ? (
                            <FlatList
                                data={filteredCities}
                                keyExtractor={(item) => `${item.country}-${item.city}`}
                                renderItem={renderSearchItem}
                                contentContainerStyle={styles.listContent}
                                keyboardShouldPersistTaps="handled"
                            />
                        ) : (
                            <View style={styles.emptyState}>
                                <Ionicons name="search-outline" size={48} color={colors.darkGrey} />
                                <Text style={[styles.emptyStateText, { color: colors.darkGrey }]}>
                                    {t('prayer.noResults')} "{searchQuery}"
                                </Text>
                            </View>
                        )
                    ) : (
                        <View style={styles.emptyState}>
                            <Ionicons name="earth-outline" size={56} color={colors.darkGrey} />
                            <Text style={[styles.emptyStateTitle, { color: colors.black }]}>
                                {t('prayer.searchCity')}
                            </Text>
                            <Text style={[styles.emptyStateText, { color: colors.darkGrey }]}>
                                {t('prayer.searchHint')}
                            </Text>
                        </View>
                    )
                ) : (
                    <SectionList
                        sections={browseSections}
                        keyExtractor={(item) => item.country}
                        renderItem={renderBrowseCountry}
                        renderSectionHeader={({ section: { title } }) => (
                            <View style={[styles.sectionHeader, { backgroundColor: colors.background }]}>
                                <Text style={[styles.sectionHeaderText, { color: colors.tint }]}>
                                    {title}
                                </Text>
                            </View>
                        )}
                        contentContainerStyle={styles.listContent}
                        stickySectionHeadersEnabled
                        keyboardShouldPersistTaps="handled"
                    />
                )}
            </KeyboardAvoidingView>
        </Modal>
    );

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerStyle: { backgroundColor: colors.cardBackground },
                    headerTintColor: colors.black,
                    title: t('prayer.title'),
                }}
            />

            <ScrollView
                style={[styles.container, { backgroundColor: colors.background }]}
                contentContainerStyle={styles.contentContainer}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={() => loadPrayerTimes(true)}
                        tintColor={colors.tint}
                        colors={[colors.tint]}
                    />
                }
            >
                {/* Header Section */}
                <View style={[styles.headerCard, { backgroundColor: colors.tint }]}>
                    <View style={styles.headerRow}>
                        <Ionicons name="moon" size={28} color="#fff" />
                        <Text style={styles.headerTitle}>{t('prayer.salat')}</Text>
                    </View>

                    {/* City Selector */}
                    <TouchableOpacity
                        style={styles.citySelector}
                        onPress={openCityPicker}
                        activeOpacity={0.8}
                    >
                        <Ionicons name="location" size={18} color="#fff" />
                        <Text style={styles.citySelectorText} numberOfLines={1}>
                            {selectedCity.flag} {selectedCity.city}, {selectedCity.countryLabel}
                        </Text>
                        <Ionicons name="chevron-down" size={18} color="#fff" />
                    </TouchableOpacity>

                    {/* Date Info */}
                    {prayerData?.date && (
                        <View style={styles.dateSection}>
                            <Text style={styles.hijriDate}>
                                {prayerData.date.hijri.day}{' '}
                                {prayerData.date.hijri.month.ar}{' '}
                                {prayerData.date.hijri.year} هـ
                            </Text>
                            <Text style={styles.gregorianDate}>
                                {prayerData.date.gregorian.weekday.en},{' '}
                                {prayerData.date.readable}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Content */}
                {isLoading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={colors.tint} />
                        <Text style={[styles.loadingText, { color: colors.darkGrey }]}>
                            {t('prayer.loading')}
                        </Text>
                    </View>
                ) : error ? (
                    <View style={styles.errorContainer}>
                        <Ionicons name="cloud-offline-outline" size={56} color={colors.darkGrey} />
                        <Text style={[styles.errorText, { color: colors.black }]}>
                            {error}
                        </Text>
                        <TouchableOpacity
                            style={[styles.retryButton, { backgroundColor: colors.tint }]}
                            onPress={() => loadPrayerTimes()}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="refresh" size={18} color="#fff" />
                            <Text style={styles.retryButtonText}>{t('prayer.retry')}</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    prayerData && (
                        <View style={styles.prayerList}>
                            {Object.entries(PRAYER_INFO).map(([key, info], index) => (
                                <PrayerCard
                                    key={key}
                                    name={t(`prayer.${key.toLowerCase()}`)}
                                    arabic={info.arabic}
                                    time={prayerData.timings[key as keyof PrayerTimings] || '--:--'}
                                    icon={info.icon}
                                    index={index}
                                    isNext={nextPrayer === key}
                                    nextLabel={t('prayer.next')}
                                />
                            ))}
                        </View>
                    )
                )}
            </ScrollView>

            {renderCityPicker()}
        </>
    );
};

export default PrayerTimesScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        padding: 18,
        paddingBottom: 40,
    },
    // Header Card
    headerCard: {
        borderRadius: 20,
        padding: 22,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 6,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: 0.5,
    },
    // City Selector
    citySelector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 12,
        gap: 8,
        marginBottom: 16,
    },
    citySelectorText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
        flex: 1,
    },
    // Date
    dateSection: {
        gap: 4,
    },
    hijriDate: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'right',
    },
    gregorianDate: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 13,
        fontWeight: '400',
        textAlign: 'right',
    },
    // Prayer List
    prayerList: {
        gap: 0,
    },
    // Loading
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 80,
        gap: 16,
    },
    loadingText: {
        fontSize: 15,
        fontWeight: '500',
    },
    // Error
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
        gap: 14,
    },
    errorText: {
        fontSize: 15,
        fontWeight: '500',
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 20,
    },
    retryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        marginTop: 8,
    },
    retryButtonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
    // ===== Modal =====
    modalContainer: {
        flex: 1,
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'ios' ? 16 : 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
    },
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    // Current selection
    currentSelection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginHorizontal: 16,
        marginTop: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
    },
    currentSelectionText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
    // Search Bar
    searchBarContainer: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 12,
        gap: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        fontWeight: '400',
    },
    // Toggle
    toggleContainer: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginBottom: 8,
        borderRadius: 12,
        overflow: 'hidden',
        gap: 6,
        padding: 6,
    },
    toggleButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 10,
        gap: 6,
    },
    toggleText: {
        fontSize: 14,
        fontWeight: '600',
    },
    // List content
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 40,
    },
    // Search results
    searchResultItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 12,
        marginBottom: 8,
    },
    searchResultInfo: {
        flex: 1,
        gap: 2,
    },
    searchResultCity: {
        fontSize: 16,
        fontWeight: '600',
    },
    searchResultCountry: {
        fontSize: 13,
        fontWeight: '400',
    },
    // Browse mode
    sectionHeader: {
        paddingHorizontal: 4,
        paddingVertical: 10,
    },
    sectionHeaderText: {
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: 0.3,
    },
    countryItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 12,
        marginBottom: 6,
    },
    countryItemText: {
        fontSize: 16,
        fontWeight: '600',
    },
    countryItemRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    cityCount: {
        fontSize: 13,
        fontWeight: '400',
    },
    citiesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 10,
        paddingTop: 4,
        gap: 8,
        marginBottom: 8,
        borderRadius: 12,
    },
    cityChip: {
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 10,
    },
    cityChipText: {
        fontSize: 14,
        fontWeight: '500',
    },
    // Empty state
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
        gap: 12,
        paddingHorizontal: 30,
    },
    emptyStateTitle: {
        fontSize: 18,
        fontWeight: '700',
    },
    emptyStateText: {
        fontSize: 14,
        fontWeight: '400',
        textAlign: 'center',
        lineHeight: 20,
    },
});
