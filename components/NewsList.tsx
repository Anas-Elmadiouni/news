import { useLanguage } from "@/context/LanguageContext";
import { useThemeColors } from "@/hooks/useThemeColors";
import { NewsDataType } from "@/types";
import { Link } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Loading from "./Loading";

type Props = {
  newsList: Array<NewsDataType>;
};

const NewsList = ({ newsList }: Props) => {
  return (
    <View style={styles.container}>
      {newsList.length == 0 ? (<Loading size={"large"} />) : newsList.map((item, index) => (
        <Link href={{ pathname: '/news-details', params: { article: JSON.stringify(item) } }} asChild key={index}>
          <TouchableOpacity>
            <NewsItem item={item} />
          </TouchableOpacity>
        </Link>
      ))}
    </View>
  );
};

export default NewsList;

// SubComponent
export const NewsItem = ({ item }: { item: NewsDataType }) => {
  const colors = useThemeColors();
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <View style={[styles.itemContainer, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
      <Image source={{ uri: item.image_url }} style={[styles.itemImage]} />
      <View style={[styles.itemInfo, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
        <Text style={[styles.itemCategory, { color: colors.darkGrey }]}>{item.category}</Text>
        <Text style={[styles.itemTitle, { color: colors.black, textAlign: isRTL ? 'right' : 'left' }]}>{item.title}</Text>
        <View style={[styles.itemSourceInfo, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          {item.source_icon ? (
            <Image source={{ uri: item.source_icon }} style={styles.sourceImage} />
          ) : null}
          <Text style={[styles.itemSourceName, { color: colors.darkGrey }]}>{item.source_name}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginBottom: 50
  },
  itemImage: {
    width: 90,
    height: 100,
    borderRadius: 20,
  },
  itemContainer: {
    gap: 10,
    marginBottom: 20,
    flex: 1,
    alignItems: "center",
  },
  itemInfo: {
    flex: 1,
    gap: 10,
    justifyContent: "space-between",
  },
  itemCategory: {
    fontSize: 12,
    textTransform: "capitalize",
    fontWeight: "bold",
  },
  itemTitle: {
    fontSize: 12,
    fontWeight: "600",
  },
  itemSourceInfo: {
    alignItems: "center",
    gap: 8
  },
  sourceImage: {
    width: 20,
    height: 20,
    borderRadius: 20
  },
  itemSourceName: {
    fontSize: 10,
    fontWeight: '400'
  }
});
