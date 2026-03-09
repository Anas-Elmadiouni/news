import axios from 'axios';

const GNEWS_API_URL = 'https://gnews.io/api/v4';
const MAX_ARTICLES_PER_PAGE = 10; // GNews limite à 10 l'API gratuite

const api = axios.create({
    baseURL: GNEWS_API_URL,
    timeout: 10000,
});

export const fetchNewsPaginated = async (
    category: string = 'general',
    page: number = 1,
    lang: string = 'en',
    country?: string
) => {
    const apiKey = process.env.EXPO_PUBLIC_GNEWS_API_KEY;

    if (!apiKey) {
        throw new Error('API_KEY_MISSING');
    }

    try {
        const validCategories = ['general', 'world', 'nation', 'business', 'technology', 'entertainment', 'sports', 'science', 'health'];
        const isStandardCategory = validCategories.includes(category.toLowerCase());
        const endpoint = isStandardCategory ? '/top-headlines' : '/search';

        const params: any = {
            lang: lang,
            max: MAX_ARTICLES_PER_PAGE,
            page: page,
            apikey: apiKey,
        };

        if (country) {
            params.country = country;
        }

        if (isStandardCategory) {
            params.category = category || 'general';
        } else {
            params.q = category;
        }

        const response = await api.get(endpoint, { params });

        return response.data;
    } catch (error: any) {
        if (error.response) {
            if (error.response.status === 400) throw new Error('BAD_REQUEST');
            if (error.response.status === 401 || error.response.status === 403) throw new Error('UNAUTHORIZED_OR_QUOTA_REACHED');
            throw new Error(`HTTP_ERROR_${error.response.status}`);
        } else if (error.request) {
            throw new Error('NETWORK_ERROR');
        } else {
            throw new Error('UNKNOWN_ERROR');
        }
    }
};
