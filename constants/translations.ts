export type Language = 'en' | 'ar' | 'fr';

export type Translations = {
    [key: string]: string;
};

const en: Translations = {
    // Tabs
    'tab.home': 'Home',
    'tab.saved': 'Saved',
    'tab.prayer': 'Prayer',
    'tab.settings': 'Settings',

    // Header
    'header.breakingNews': 'Breaking News',
    'header.trendingNow': 'Trending Right Now',

    // Search
    'search.placeholder': 'Search',
    'search.button': 'Search',
    'search.title': 'Search Results',



    // Saved
    'saved.title': 'Saved',
    'saved.noBookmark': 'No bookmark found',

    // Settings
    'settings.title': 'Settings',
    'settings.about': 'About',

    'settings.darkMode': 'Dark Mode',
    'settings.language': 'Language',
    'settings.aboutContent': 'This application allows you to easily follow the latest news in different categories like world, science, technology, and sports. It offers a simple and fast interface to read articles and discover the important information of the moment. \n\nThe objective is to gather news in a single application to facilitate access to information for everyone.',

    // News Details
    'newsDetails.title': 'Article Details',
    'newsDetails.readMore': 'Read full article',
    'newsDetails.notFound': 'Article not found.',
    'newsDetails.media': 'Media',

    // Prayer
    'prayer.title': 'Prayer Times',
    'prayer.salat': '🕌 Salat',
    'prayer.loading': 'Loading prayer times...',
    'prayer.errorNetwork': 'Connection error. Check your internet.',
    'prayer.errorBadRequest': 'City not found. Please try another.',
    'prayer.errorGeneric': 'An error occurred. Please try again.',
    'prayer.retry': 'Retry',
    'prayer.chooseCity': '🌍 Choose a city',
    'prayer.searchPlaceholder': 'Search a city or country...',
    'prayer.searchTab': 'Search',
    'prayer.browseTab': 'Browse',
    'prayer.searchCity': 'Search a city',
    'prayer.searchHint': 'Type a city or country name\nto find prayer times',
    'prayer.noResults': 'No city found for',
    'prayer.cities': 'cities',
    'prayer.next': 'Next',

    // Prayer names
    'prayer.fajr': 'Fajr',
    'prayer.dhuhr': 'Dhuhr',
    'prayer.asr': 'Asr',
    'prayer.maghrib': 'Maghrib',
    'prayer.isha': 'Isha',

    // News List Generic
    'newsList.loadMore': 'Load 10 more articles',
    'newsList.noMore': 'No more articles available',
    'newsList.retry': 'Retry',
    'newsList.errorApiKey': 'GNews API Key missing in .env',
    'newsList.errorNetwork': 'Network error. Please check your connection.',
    'newsList.errorBadRequest': 'Bad Request (400).',
    'newsList.errorQuota': 'Quota reached or invalid key.',
    'newsList.errorGeneric': 'An unexpected error occurred.',

    // Categories
    'cat.all': 'All',
    'cat.world': 'World',
    'cat.science': 'Science',
    'cat.entertainment': 'Entertainment',
    'cat.sports': 'Sports',
    'cat.technology': 'Technology',
    'cat.business': 'Business',
    'cat.health': 'Health',
    'cat.nation': 'Nation',
};

const ar: Translations = {
    // Tabs
    'tab.home': 'الرئيسية',
    'tab.saved': 'المحفوظات',
    'tab.prayer': 'الصلاة',
    'tab.settings': 'الإعدادات',

    // Header
    'header.breakingNews': 'أخبار عاجلة',
    'header.trendingNow': 'الأكثر رواجاً الآن',

    // Search
    'search.placeholder': 'بحث',
    'search.button': 'بحث',
    'search.title': 'نتائج البحث',



    // Saved
    'saved.title': 'المحفوظات',
    'saved.noBookmark': 'لا توجد إشارات مرجعية',

    // Settings
    'settings.title': 'الإعدادات',
    'settings.about': 'حول التطبيق',

    'settings.darkMode': 'الوضع الداكن',
    'settings.language': 'اللغة',
    'settings.aboutContent': 'يتيح لك هذا التطبيق متابعة آخر الأخبار بسهولة في فئات مختلفة مثل العالم والعلوم والتكنولوجيا والرياضة. يوفر واجهة بسيطة وسريعة لقراءة المقالات واكتشاف المعلومات المهمة في الوقت الحالي.\n\nالهدف هو جمع الأخبار في تطبيق واحد لتسهيل الوصول إلى المعلومات للجميع.',

    // News Details
    'newsDetails.title': 'تفاصيل المقال',
    'newsDetails.readMore': 'قراءة المقال كاملاً',
    'newsDetails.notFound': 'المقال غير موجود.',
    'newsDetails.media': 'وسائل الإعلام',

    // Prayer
    'prayer.title': 'مواقيت الصلاة',
    'prayer.salat': '🕌 الصلاة',
    'prayer.loading': 'جاري تحميل المواقيت...',
    'prayer.errorNetwork': 'خطأ في الاتصال. تحقق من الإنترنت.',
    'prayer.errorBadRequest': 'المدينة غير موجودة. جرّب مدينة أخرى.',
    'prayer.errorGeneric': 'حدث خطأ. حاول مرة أخرى.',
    'prayer.retry': 'إعادة المحاولة',
    'prayer.chooseCity': '🌍 اختر مدينة',
    'prayer.searchPlaceholder': 'ابحث عن مدينة أو بلد...',
    'prayer.searchTab': 'بحث',
    'prayer.browseTab': 'تصفح',
    'prayer.searchCity': 'ابحث عن مدينة',
    'prayer.searchHint': 'اكتب اسم مدينة أو بلد\nللعثور على مواقيت الصلاة',
    'prayer.noResults': 'لا توجد مدينة لـ',
    'prayer.cities': 'مدن',
    'prayer.next': 'التالية',

    // Prayer names
    'prayer.fajr': 'الفجر',
    'prayer.dhuhr': 'الظهر',
    'prayer.asr': 'العصر',
    'prayer.maghrib': 'المغرب',
    'prayer.isha': 'العشاء',

    // News List Generic
    'newsList.loadMore': 'تحميل 10 مقالات إضافية',
    'newsList.noMore': 'لا توجد مقالات أخرى متاحة',
    'newsList.retry': 'إعادة المحاولة',
    'newsList.errorApiKey': 'مفتاح GNews API مفقود في .env',
    'newsList.errorNetwork': 'خطأ في الشبكة. يرجى التحقق من اتصالك.',
    'newsList.errorBadRequest': 'طلب خاطئ (400).',
    'newsList.errorQuota': 'تم الوصول إلى الحصة المذكورة أو مفتاح غير صالح.',
    'newsList.errorGeneric': 'حدث خطأ غير متوقع.',

    // Categories
    'cat.all': 'الكل',
    'cat.world': 'العالم',
    'cat.science': 'العلوم',
    'cat.entertainment': 'الترفيه',
    'cat.sports': 'الرياضة',
    'cat.technology': 'التكنولوجيا',
    'cat.business': 'الأعمال',
    'cat.health': 'الصحة',
    'cat.nation': 'الوطن',
};

const fr: Translations = {
    // Tabs
    'tab.home': 'Accueil',
    'tab.saved': 'Enregistré',
    'tab.prayer': 'Prière',
    'tab.settings': 'Paramètres',

    // Header
    'header.breakingNews': 'Actualités à la une',
    'header.trendingNow': 'Tendances actuelles',

    // Search
    'search.placeholder': 'Rechercher',
    'search.button': 'Recherche',
    'search.title': 'Résultats de recherche',



    // Saved
    'saved.title': 'Enregistré',
    'saved.noBookmark': 'Aucun favoris trouvé',

    // Settings
    'settings.title': 'Paramètres',
    'settings.about': 'À propos',

    'settings.darkMode': 'Mode Sombre',
    'settings.language': 'Langue',
    'settings.aboutContent': 'Cette application permet de suivre facilement les dernières actualités dans différentes catégories comme le monde, la science, la technologie et le sport. Elle offre une interface simple et rapide pour lire les articles et découvrir les informations importantes du moment.\n\nL’objectif est de rassembler les actualités dans une seule application afin de faciliter l’accès à l’information pour tous.',

    // News Details
    'newsDetails.title': 'Détails de l\'article',
    'newsDetails.readMore': 'Lire l\'article complet',
    'newsDetails.notFound': 'Article non trouvé.',
    'newsDetails.media': 'Média',

    // Prayer
    'prayer.title': 'Horaires de Prière',
    'prayer.salat': '🕌 Salat',
    'prayer.loading': 'Chargement des horaires...',
    'prayer.errorNetwork': 'Erreur de connexion internet.',
    'prayer.errorBadRequest': 'Ville non trouvée.',
    'prayer.errorGeneric': 'Une erreur est survenue.',
    'prayer.retry': 'Réessayer',
    'prayer.chooseCity': '🌍 Choisir une ville',
    'prayer.searchPlaceholder': 'Chercher une ville ou un pays...',
    'prayer.searchTab': 'Recherche',
    'prayer.browseTab': 'Parcourir',
    'prayer.searchCity': 'Chercher une ville',
    'prayer.searchHint': 'Tapez le nom d\'une ville\npour les horaires',
    'prayer.noResults': 'Aucun résultat pour',
    'prayer.cities': 'villes',
    'prayer.next': 'Suivante',

    // Prayer names
    'prayer.fajr': 'Fajr',
    'prayer.dhuhr': 'Dhuhr',
    'prayer.asr': 'Asr',
    'prayer.maghrib': 'Maghrib',
    'prayer.isha': 'Isha',

    // News List Generic
    'newsList.loadMore': 'Charger 10 articles de plus',
    'newsList.noMore': 'Plus d\'articles disponibles',
    'newsList.retry': 'Réessayer',
    'newsList.errorApiKey': 'Clé API GNews manquante',
    'newsList.errorNetwork': 'Erreur réseau.',
    'newsList.errorBadRequest': 'Mauvaise requête.',
    'newsList.errorQuota': 'Quota atteint ou clé invalide.',
    'newsList.errorGeneric': 'Une erreur inattendue est survenue.',

    // Categories
    'cat.all': 'Tout',
    'cat.world': 'Monde',
    'cat.science': 'Science',
    'cat.entertainment': 'Divertissement',
    'cat.sports': 'Sports',
    'cat.technology': 'Technologie',
    'cat.business': 'Affaires',
    'cat.health': 'Santé',
    'cat.nation': 'National',
};

const translations: Record<Language, Translations> = { en, ar, fr };

export default translations;
