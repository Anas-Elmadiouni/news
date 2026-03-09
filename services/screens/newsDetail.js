import { useSearchParams } from "expo-router";
import { Button, Image, Linking, ScrollView, Text } from "react-native";

const NewsDetail = () => {
    const { article } = useSearchParams();
    const art = JSON.parse(article);

    return (
        <ScrollView style={{ padding: 10 }}>
            {art.image && (
                <Image
                    source={{ uri: art.image }}
                    style={{ width: "100%", height: 250, borderRadius: 8 }}
                />
            )}
            <Text style={{ fontWeight: "bold", fontSize: 22, marginTop: 10 }}>{art.title}</Text>
            <Text style={{ color: "gray", marginVertical: 5 }}>
                {art.source?.name} - {new Date(art.publishedAt).toLocaleString()}
            </Text>
            <Text style={{ marginTop: 10 }}>{art.content}</Text>
            <Button title="Read More" onPress={() => Linking.openURL(art.link)} />
        </ScrollView>
    );
};

export default NewsDetail;