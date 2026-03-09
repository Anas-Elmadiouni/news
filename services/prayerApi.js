import axios from 'axios';

const ALADHAN_API_URL = 'https://api.aladhan.com/v1';

const prayerApi = axios.create({
    baseURL: ALADHAN_API_URL,
    timeout: 15000,
});

/**
 * All countries grouped by region, with their major cities
 */
export const COUNTRIES_BY_REGION = [
    {
        region: '🌍 Afrique du Nord',
        countries: [
            {
                country: 'Morocco',
                flag: '🇲🇦',
                label: 'Maroc',
                cities: ['Casablanca', 'Rabat', 'Marrakech', 'Tanger', 'Fes', 'Meknes', 'Agadir', 'Oujda', 'Kenitra', 'Tetouan', 'Safi', 'El Jadida', 'Nador', 'Beni Mellal', 'Khouribga', 'Taza', 'Mohammedia', 'Laayoune', 'Settat', 'Errachidia'],
            },
            {
                country: 'Algeria',
                flag: '🇩🇿',
                label: 'Algérie',
                cities: ['Algiers', 'Oran', 'Constantine', 'Annaba', 'Blida', 'Batna', 'Djelfa', 'Setif', 'Sidi Bel Abbes', 'Biskra', 'Tebessa', 'Tiaret', 'Bechar', 'Tlemcen', 'Ouargla', 'Ghardaia', 'Skikda', 'Bejaia', 'Mostaganem', 'Medea'],
            },
            {
                country: 'Tunisia',
                flag: '🇹🇳',
                label: 'Tunisie',
                cities: ['Tunis', 'Sfax', 'Sousse', 'Kairouan', 'Bizerte', 'Gabes', 'Ariana', 'Gafsa', 'Monastir', 'Ben Arous', 'Kasserine', 'Medenine', 'Nabeul', 'Tataouine', 'Mahdia'],
            },
            {
                country: 'Libya',
                flag: '🇱🇾',
                label: 'Libye',
                cities: ['Tripoli', 'Benghazi', 'Misrata', 'Tarhuna', 'Al Khums', 'Az Zawiyah', 'Zliten', 'Ajdabiya', 'Sabha', 'Sirte', 'Derna', 'Tobruk'],
            },
            {
                country: 'Egypt',
                flag: '🇪🇬',
                label: 'Égypte',
                cities: ['Cairo', 'Alexandria', 'Giza', 'Shubra El Kheima', 'Port Said', 'Suez', 'Luxor', 'Mansoura', 'Tanta', 'Asyut', 'Ismailia', 'Faiyum', 'Zagazig', 'Aswan', 'Damietta', 'Damanhur', 'Minya', 'Beni Suef', 'Hurghada', 'Sohag'],
            },
            {
                country: 'Mauritania',
                flag: '🇲🇷',
                label: 'Mauritanie',
                cities: ['Nouakchott', 'Nouadhibou', 'Kaedi', 'Zouerate', 'Rosso', 'Atar', 'Nema', 'Kiffa', 'Tidjikja', 'Aleg'],
            },
            {
                country: 'Sudan',
                flag: '🇸🇩',
                label: 'Soudan',
                cities: ['Khartoum', 'Omdurman', 'Port Sudan', 'Kassala', 'Al-Obeid', 'Nyala', 'Wad Madani', 'El Fasher', 'Gedaref', 'Atbara'],
            },
        ],
    },
    {
        region: '🌍 Afrique de l\'Ouest',
        countries: [
            {
                country: 'Senegal',
                flag: '🇸🇳',
                label: 'Sénégal',
                cities: ['Dakar', 'Touba', 'Thies', 'Saint-Louis', 'Kaolack', 'Ziguinchor', 'Tambacounda', 'Mbour', 'Rufisque', 'Louga'],
            },
            {
                country: 'Mali',
                flag: '🇲🇱',
                label: 'Mali',
                cities: ['Bamako', 'Sikasso', 'Mopti', 'Koutiala', 'Segou', 'Kayes', 'Gao', 'Timbuktu', 'Kidal', 'San'],
            },
            {
                country: 'Guinea',
                flag: '🇬🇳',
                label: 'Guinée',
                cities: ['Conakry', 'Nzerekore', 'Kankan', 'Kindia', 'Labe', 'Mamou', 'Boke', 'Kissidougou', 'Gueckedou', 'Siguiri'],
            },
            {
                country: 'Ivory Coast',
                flag: '🇨🇮',
                label: 'Côte d\'Ivoire',
                cities: ['Abidjan', 'Bouake', 'Daloa', 'Yamoussoukro', 'Korhogo', 'San Pedro', 'Man', 'Divo', 'Gagnoa', 'Anyama'],
            },
            {
                country: 'Burkina Faso',
                flag: '🇧🇫',
                label: 'Burkina Faso',
                cities: ['Ouagadougou', 'Bobo-Dioulasso', 'Koudougou', 'Banfora', 'Ouahigouya', 'Kaya', 'Tenkodogo', 'Fada Ngourma', 'Dedougou', 'Dori'],
            },
            {
                country: 'Niger',
                flag: '🇳🇪',
                label: 'Niger',
                cities: ['Niamey', 'Zinder', 'Maradi', 'Agadez', 'Tahoua', 'Dosso', 'Diffa', 'Tillaberi', 'Arlit', 'Birni Nkonni'],
            },
            {
                country: 'Nigeria',
                flag: '🇳🇬',
                label: 'Nigeria',
                cities: ['Lagos', 'Kano', 'Ibadan', 'Abuja', 'Port Harcourt', 'Benin City', 'Maiduguri', 'Zaria', 'Aba', 'Jos', 'Ilorin', 'Kaduna', 'Enugu', 'Sokoto', 'Onitsha', 'Abeokuta', 'Warri', 'Calabar', 'Uyo', 'Minna'],
            },
            {
                country: 'Ghana',
                flag: '🇬🇭',
                label: 'Ghana',
                cities: ['Accra', 'Kumasi', 'Tamale', 'Takoradi', 'Cape Coast', 'Sunyani', 'Tema', 'Koforidua', 'Ho', 'Wa'],
            },
            {
                country: 'Gambia',
                flag: '🇬🇲',
                label: 'Gambie',
                cities: ['Banjul', 'Serekunda', 'Brikama', 'Bakau', 'Farafenni', 'Lamin', 'Sukuta', 'Gunjur', 'Basse Santa Su'],
            },
            {
                country: 'Sierra Leone',
                flag: '🇸🇱',
                label: 'Sierra Leone',
                cities: ['Freetown', 'Bo', 'Kenema', 'Makeni', 'Koidu', 'Lunsar', 'Port Loko', 'Kabala'],
            },
            {
                country: 'Cameroon',
                flag: '🇨🇲',
                label: 'Cameroun',
                cities: ['Douala', 'Yaounde', 'Bamenda', 'Bafoussam', 'Garoua', 'Maroua', 'Ngaoundere', 'Kumba', 'Nkongsamba', 'Bertoua'],
            },
            {
                country: 'Chad',
                flag: '🇹🇩',
                label: 'Tchad',
                cities: ['NDjamena', 'Moundou', 'Sarh', 'Abeche', 'Kelo', 'Koumra', 'Pala', 'Am Timan', 'Bongor', 'Mongo'],
            },
        ],
    },
    {
        region: '🌍 Afrique de l\'Est',
        countries: [
            {
                country: 'Somalia',
                flag: '🇸🇴',
                label: 'Somalie',
                cities: ['Mogadishu', 'Hargeisa', 'Kismayo', 'Marka', 'Berbera', 'Baidoa', 'Burao', 'Bosaso', 'Galkayo', 'Beledweyne'],
            },
            {
                country: 'Djibouti',
                flag: '🇩🇯',
                label: 'Djibouti',
                cities: ['Djibouti', 'Ali Sabieh', 'Tadjoura', 'Obock', 'Dikhil', 'Arta'],
            },
            {
                country: 'Ethiopia',
                flag: '🇪🇹',
                label: 'Éthiopie',
                cities: ['Addis Ababa', 'Dire Dawa', 'Harar', 'Jimma', 'Gondar', 'Mekelle', 'Bahir Dar', 'Dessie', 'Adama', 'Awasa'],
            },
            {
                country: 'Eritrea',
                flag: '🇪🇷',
                label: 'Érythrée',
                cities: ['Asmara', 'Keren', 'Massawa', 'Assab', 'Mendefera', 'Adi Quala', 'Barentu', 'Teseney'],
            },
            {
                country: 'Kenya',
                flag: '🇰🇪',
                label: 'Kenya',
                cities: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Malindi', 'Garissa', 'Lamu', 'Nyeri', 'Thika'],
            },
            {
                country: 'Tanzania',
                flag: '🇹🇿',
                label: 'Tanzanie',
                cities: ['Dar es Salaam', 'Dodoma', 'Mwanza', 'Zanzibar City', 'Arusha', 'Mbeya', 'Tanga', 'Morogoro', 'Tabora', 'Songea'],
            },
            {
                country: 'Uganda',
                flag: '🇺🇬',
                label: 'Ouganda',
                cities: ['Kampala', 'Gulu', 'Lira', 'Mbarara', 'Jinja', 'Mbale', 'Entebbe', 'Masaka', 'Fort Portal', 'Arua'],
            },
            {
                country: 'Comoros',
                flag: '🇰🇲',
                label: 'Comores',
                cities: ['Moroni', 'Mutsamudu', 'Fomboni', 'Domoni'],
            },
            {
                country: 'Mozambique',
                flag: '🇲🇿',
                label: 'Mozambique',
                cities: ['Maputo', 'Matola', 'Beira', 'Nampula', 'Chimoio', 'Nacala', 'Quelimane', 'Tete', 'Lichinga', 'Pemba'],
            },
        ],
    },
    {
        region: '🌍 Afrique Australe',
        countries: [
            {
                country: 'South Africa',
                flag: '🇿🇦',
                label: 'Afrique du Sud',
                cities: ['Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Port Elizabeth', 'Bloemfontein', 'East London', 'Pietermaritzburg', 'Polokwane', 'Kimberley'],
            },
            {
                country: 'Madagascar',
                flag: '🇲🇬',
                label: 'Madagascar',
                cities: ['Antananarivo', 'Toamasina', 'Antsirabe', 'Fianarantsoa', 'Mahajanga', 'Toliara', 'Antsiranana'],
            },
        ],
    },
    {
        region: '🌏 Moyen-Orient',
        countries: [
            {
                country: 'Saudi Arabia',
                flag: '🇸🇦',
                label: 'Arabie Saoudite',
                cities: ['Mecca', 'Medina', 'Riyadh', 'Jeddah', 'Dammam', 'Tabuk', 'Taif', 'Buraidah', 'Khamis Mushait', 'Abha', 'Al Khobar', 'Hofuf', 'Hail', 'Najran', 'Yanbu', 'Jizan', 'Al Jubail', 'Arar', 'Sakaka', 'Al Baha'],
            },
            {
                country: 'United Arab Emirates',
                flag: '🇦🇪',
                label: 'Émirats Arabes Unis',
                cities: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Al Ain', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain', 'Khor Fakkan', 'Dibba Al-Fujairah'],
            },
            {
                country: 'Qatar',
                flag: '🇶🇦',
                label: 'Qatar',
                cities: ['Doha', 'Al Wakrah', 'Al Khor', 'Mesaieed', 'Al Rayyan', 'Umm Salal', 'Al Daayen', 'Lusail'],
            },
            {
                country: 'Kuwait',
                flag: '🇰🇼',
                label: 'Koweït',
                cities: ['Kuwait City', 'Al Ahmadi', 'Hawalli', 'Al Farwaniyah', 'Al Jahra', 'Salmiya', 'Mangaf', 'Sabah Al Ahmad'],
            },
            {
                country: 'Bahrain',
                flag: '🇧🇭',
                label: 'Bahreïn',
                cities: ['Manama', 'Muharraq', 'Riffa', 'Hamad Town', 'Isa Town', 'Sitra', 'Budaiya', 'Jidhafs'],
            },
            {
                country: 'Oman',
                flag: '🇴🇲',
                label: 'Oman',
                cities: ['Muscat', 'Salalah', 'Sohar', 'Nizwa', 'Sur', 'Ibri', 'Barka', 'Rustaq', 'Bahla', 'Samail'],
            },
            {
                country: 'Yemen',
                flag: '🇾🇪',
                label: 'Yémen',
                cities: ['Sanaa', 'Aden', 'Taiz', 'Al Hudaydah', 'Ibb', 'Mukalla', 'Dhamar', 'Amran', 'Sayun', 'Zinjibar'],
            },
            {
                country: 'Iraq',
                flag: '🇮🇶',
                label: 'Irak',
                cities: ['Baghdad', 'Basra', 'Mosul', 'Erbil', 'Sulaymaniyah', 'Najaf', 'Karbala', 'Kirkuk', 'Nasiriyah', 'Amarah', 'Diwaniyah', 'Ramadi', 'Fallujah', 'Samarra', 'Tikrit', 'Duhok', 'Kufa', 'Hillah', 'Kut'],
            },
            {
                country: 'Jordan',
                flag: '🇯🇴',
                label: 'Jordanie',
                cities: ['Amman', 'Zarqa', 'Irbid', 'Russeifa', 'Aqaba', 'Salt', 'Madaba', 'Mafraq', 'Jerash', 'Karak', 'Ajloun', 'Tafilah'],
            },
            {
                country: 'Palestine',
                flag: '🇵🇸',
                label: 'Palestine',
                cities: ['Gaza', 'Hebron', 'Nablus', 'Ramallah', 'Khan Yunis', 'Bethlehem', 'Jenin', 'Tulkarm', 'Rafah', 'Jericho', 'Qalqilya', 'Tubas', 'Salfit', 'Al-Bireh'],
            },
            {
                country: 'Lebanon',
                flag: '🇱🇧',
                label: 'Liban',
                cities: ['Beirut', 'Tripoli', 'Sidon', 'Tyre', 'Jounieh', 'Zahle', 'Baalbek', 'Byblos', 'Nabatieh', 'Batroun'],
            },
            {
                country: 'Syria',
                flag: '🇸🇾',
                label: 'Syrie',
                cities: ['Damascus', 'Aleppo', 'Homs', 'Latakia', 'Hama', 'Deir ez-Zor', 'Raqqa', 'Idlib', 'Tartus', 'Al-Hasakah', 'Daraa', 'Qamishli'],
            },
        ],
    },
    {
        region: '🌏 Asie Centrale',
        countries: [
            {
                country: 'Turkey',
                flag: '🇹🇷',
                label: 'Turquie',
                cities: ['Istanbul', 'Ankara', 'Izmir', 'Bursa', 'Adana', 'Gaziantep', 'Konya', 'Antalya', 'Kayseri', 'Mersin', 'Diyarbakir', 'Eskisehir', 'Samsun', 'Trabzon', 'Malatya', 'Erzurum', 'Van', 'Sanliurfa', 'Denizli', 'Mardin'],
            },
            {
                country: 'Iran',
                flag: '🇮🇷',
                label: 'Iran',
                cities: ['Tehran', 'Mashhad', 'Isfahan', 'Karaj', 'Shiraz', 'Tabriz', 'Qom', 'Ahvaz', 'Kermanshah', 'Urmia', 'Rasht', 'Zahedan', 'Kerman', 'Hamedan', 'Arak', 'Yazd', 'Ardabil', 'Bandar Abbas', 'Sanandaj', 'Qazvin'],
            },
            {
                country: 'Afghanistan',
                flag: '🇦🇫',
                label: 'Afghanistan',
                cities: ['Kabul', 'Kandahar', 'Herat', 'Mazar-i-Sharif', 'Jalalabad', 'Kunduz', 'Ghazni', 'Lashkar Gah', 'Taloqan', 'Puli Khumri', 'Baghlan', 'Charikar', 'Gardez', 'Farah', 'Zaranj'],
            },
            {
                country: 'Kazakhstan',
                flag: '🇰🇿',
                label: 'Kazakhstan',
                cities: ['Almaty', 'Astana', 'Shymkent', 'Karaganda', 'Aktobe', 'Taraz', 'Pavlodar', 'Oskemen', 'Semey', 'Atyrau', 'Kostanay', 'Oral', 'Petropavl', 'Turkestan', 'Aktau'],
            },
            {
                country: 'Uzbekistan',
                flag: '🇺🇿',
                label: 'Ouzbékistan',
                cities: ['Tashkent', 'Samarkand', 'Bukhara', 'Namangan', 'Andijan', 'Nukus', 'Fergana', 'Karshi', 'Kokand', 'Margilan', 'Jizzakh', 'Urgench', 'Chirchiq', 'Termez', 'Navoi', 'Khiva'],
            },
            {
                country: 'Turkmenistan',
                flag: '🇹🇲',
                label: 'Turkménistan',
                cities: ['Ashgabat', 'Turkmenabat', 'Dashoguz', 'Mary', 'Balkanabat', 'Bayramaly', 'Turkmenbashi', 'Tejen', 'Serdar'],
            },
            {
                country: 'Tajikistan',
                flag: '🇹🇯',
                label: 'Tadjikistan',
                cities: ['Dushanbe', 'Khujand', 'Bokhtar', 'Kulob', 'Istaravshan', 'Vahdat', 'Panjakent', 'Konibodom', 'Tursunzoda', 'Isfara'],
            },
            {
                country: 'Kyrgyzstan',
                flag: '🇰🇬',
                label: 'Kirghizistan',
                cities: ['Bishkek', 'Osh', 'Jalal-Abad', 'Karakol', 'Tokmok', 'Uzgen', 'Balykchy', 'Kara-Balta', 'Naryn', 'Talas'],
            },
            {
                country: 'Azerbaijan',
                flag: '🇦🇿',
                label: 'Azerbaïdjan',
                cities: ['Baku', 'Ganja', 'Sumgait', 'Mingachevir', 'Lankaran', 'Shirvan', 'Sheki', 'Nakhchivan', 'Yevlakh', 'Khachmaz'],
            },
        ],
    },
    {
        region: '🌏 Asie du Sud',
        countries: [
            {
                country: 'Pakistan',
                flag: '🇵🇰',
                label: 'Pakistan',
                cities: ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Hyderabad', 'Gujranwala', 'Peshawar', 'Quetta', 'Sialkot', 'Bahawalpur', 'Sargodha', 'Sukkur', 'Larkana', 'Mardan', 'Abbottabad', 'Mingora', 'Dera Ghazi Khan', 'Sahiwal'],
            },
            {
                country: 'India',
                flag: '🇮🇳',
                label: 'Inde',
                cities: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Lucknow', 'Jaipur', 'Surat', 'Bhopal', 'Patna', 'Nagpur', 'Indore', 'Kanpur', 'Srinagar', 'Aligarh', 'Kozhikode', 'Varanasi', 'Agra'],
            },
            {
                country: 'Bangladesh',
                flag: '🇧🇩',
                label: 'Bangladesh',
                cities: ['Dhaka', 'Chittagong', 'Khulna', 'Rajshahi', 'Sylhet', 'Rangpur', 'Comilla', 'Gazipur', 'Narayanganj', 'Mymensingh', 'Barisal', 'Bogra', 'Cox Bazar', 'Jessore', 'Dinajpur'],
            },
            {
                country: 'Sri Lanka',
                flag: '🇱🇰',
                label: 'Sri Lanka',
                cities: ['Colombo', 'Kandy', 'Galle', 'Jaffna', 'Batticaloa', 'Trincomalee', 'Negombo', 'Anuradhapura', 'Matara', 'Kurunegala'],
            },
            {
                country: 'Maldives',
                flag: '🇲🇻',
                label: 'Maldives',
                cities: ['Male', 'Addu City', 'Fuvahmulah', 'Kulhudhuffushi', 'Thinadhoo'],
            },
            {
                country: 'Nepal',
                flag: '🇳🇵',
                label: 'Népal',
                cities: ['Kathmandu', 'Pokhara', 'Lalitpur', 'Biratnagar', 'Birgunj', 'Bharatpur', 'Janakpur', 'Dharan', 'Butwal', 'Hetauda'],
            },
        ],
    },
    {
        region: '🌏 Asie du Sud-Est',
        countries: [
            {
                country: 'Indonesia',
                flag: '🇮🇩',
                label: 'Indonésie',
                cities: ['Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Semarang', 'Makassar', 'Palembang', 'Tangerang', 'Depok', 'Yogyakarta', 'Denpasar', 'Bekasi', 'Malang', 'Bogor', 'Padang', 'Banjarmasin', 'Pontianak', 'Pekanbaru', 'Manado', 'Balikpapan'],
            },
            {
                country: 'Malaysia',
                flag: '🇲🇾',
                label: 'Malaisie',
                cities: ['Kuala Lumpur', 'George Town', 'Johor Bahru', 'Ipoh', 'Shah Alam', 'Kota Kinabalu', 'Kuching', 'Petaling Jaya', 'Melaka', 'Kota Bharu', 'Kuantan', 'Alor Setar', 'Seremban', 'Miri', 'Sandakan', 'Putrajaya'],
            },
            {
                country: 'Brunei',
                flag: '🇧🇳',
                label: 'Brunei',
                cities: ['Bandar Seri Begawan', 'Kuala Belait', 'Seria', 'Tutong', 'Temburong'],
            },
            {
                country: 'Philippines',
                flag: '🇵🇭',
                label: 'Philippines',
                cities: ['Manila', 'Quezon City', 'Davao City', 'Cebu City', 'Zamboanga City', 'Cotabato City', 'Marawi', 'Taguig', 'Makati', 'Pasig'],
            },
            {
                country: 'Thailand',
                flag: '🇹🇭',
                label: 'Thaïlande',
                cities: ['Bangkok', 'Chiang Mai', 'Nakhon Ratchasima', 'Pattani', 'Yala', 'Narathiwat', 'Songkhla', 'Hat Yai', 'Phuket', 'Krabi'],
            },
            {
                country: 'Singapore',
                flag: '🇸🇬',
                label: 'Singapour',
                cities: ['Singapore'],
            },
            {
                country: 'Myanmar',
                flag: '🇲🇲',
                label: 'Myanmar',
                cities: ['Yangon', 'Mandalay', 'Naypyidaw', 'Mawlamyine', 'Bago', 'Pathein', 'Sittwe', 'Meiktila', 'Myitkyina', 'Taunggyi'],
            },
        ],
    },
    {
        region: '🌏 Asie de l\'Est',
        countries: [
            {
                country: 'China',
                flag: '🇨🇳',
                label: 'Chine',
                cities: ['Beijing', 'Shanghai', 'Urumqi', 'Xian', 'Lanzhou', 'Yinchuan', 'Xining', 'Hohhot', 'Kunming', 'Kashgar', 'Turpan', 'Guangzhou', 'Shenzhen', 'Nanjing'],
            },
            {
                country: 'Japan',
                flag: '🇯🇵',
                label: 'Japon',
                cities: ['Tokyo', 'Osaka', 'Nagoya', 'Yokohama', 'Sapporo', 'Kobe', 'Kyoto', 'Fukuoka', 'Sendai', 'Hiroshima'],
            },
            {
                country: 'South Korea',
                flag: '🇰🇷',
                label: 'Corée du Sud',
                cities: ['Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Gwangju', 'Ulsan', 'Suwon', 'Changwon', 'Jeju'],
            },
        ],
    },
    {
        region: '🌍 Europe',
        countries: [
            {
                country: 'France',
                flag: '🇫🇷',
                label: 'France',
                cities: ['Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice', 'Nantes', 'Strasbourg', 'Montpellier', 'Bordeaux', 'Lille', 'Rennes', 'Reims', 'Le Havre', 'Saint-Etienne', 'Toulon', 'Grenoble', 'Dijon', 'Angers', 'Nimes', 'Clermont-Ferrand'],
            },
            {
                country: 'Germany',
                flag: '🇩🇪',
                label: 'Allemagne',
                cities: ['Berlin', 'Hamburg', 'Munich', 'Cologne', 'Frankfurt', 'Stuttgart', 'Dusseldorf', 'Dortmund', 'Essen', 'Leipzig', 'Bremen', 'Dresden', 'Hannover', 'Nuremberg', 'Duisburg'],
            },
            {
                country: 'United Kingdom',
                flag: '🇬🇧',
                label: 'Royaume-Uni',
                cities: ['London', 'Birmingham', 'Manchester', 'Leeds', 'Glasgow', 'Liverpool', 'Bristol', 'Sheffield', 'Edinburgh', 'Leicester', 'Bradford', 'Cardiff', 'Nottingham', 'Newcastle', 'Belfast'],
            },
            {
                country: 'Netherlands',
                flag: '🇳🇱',
                label: 'Pays-Bas',
                cities: ['Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven', 'Tilburg', 'Groningen', 'Almere', 'Breda', 'Arnhem'],
            },
            {
                country: 'Belgium',
                flag: '🇧🇪',
                label: 'Belgique',
                cities: ['Brussels', 'Antwerp', 'Ghent', 'Charleroi', 'Liege', 'Bruges', 'Namur', 'Leuven', 'Mons', 'Mechelen'],
            },
            {
                country: 'Spain',
                flag: '🇪🇸',
                label: 'Espagne',
                cities: ['Madrid', 'Barcelona', 'Valencia', 'Seville', 'Zaragoza', 'Malaga', 'Murcia', 'Palma', 'Bilbao', 'Granada', 'Cordoba', 'Ceuta', 'Melilla'],
            },
            {
                country: 'Italy',
                flag: '🇮🇹',
                label: 'Italie',
                cities: ['Rome', 'Milan', 'Naples', 'Turin', 'Palermo', 'Genoa', 'Bologna', 'Florence', 'Catania', 'Bari', 'Venice', 'Messina', 'Verona', 'Padua', 'Trieste'],
            },
            {
                country: 'Sweden',
                flag: '🇸🇪',
                label: 'Suède',
                cities: ['Stockholm', 'Gothenburg', 'Malmo', 'Uppsala', 'Vasteras', 'Orebro', 'Linkoping', 'Helsingborg', 'Norrkoping', 'Jonkoping'],
            },
            {
                country: 'Norway',
                flag: '🇳🇴',
                label: 'Norvège',
                cities: ['Oslo', 'Bergen', 'Trondheim', 'Stavanger', 'Drammen', 'Fredrikstad', 'Kristiansand', 'Tromso', 'Sandnes', 'Sarpsborg'],
            },
            {
                country: 'Denmark',
                flag: '🇩🇰',
                label: 'Danemark',
                cities: ['Copenhagen', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Randers', 'Kolding', 'Horsens'],
            },
            {
                country: 'Finland',
                flag: '🇫🇮',
                label: 'Finlande',
                cities: ['Helsinki', 'Espoo', 'Tampere', 'Vantaa', 'Oulu', 'Turku', 'Jyvaskyla', 'Lahti', 'Kuopio'],
            },
            {
                country: 'Austria',
                flag: '🇦🇹',
                label: 'Autriche',
                cities: ['Vienna', 'Graz', 'Linz', 'Salzburg', 'Innsbruck', 'Klagenfurt', 'Villach', 'Wels'],
            },
            {
                country: 'Switzerland',
                flag: '🇨🇭',
                label: 'Suisse',
                cities: ['Zurich', 'Geneva', 'Basel', 'Bern', 'Lausanne', 'Winterthur', 'Lucerne', 'St. Gallen', 'Lugano', 'Biel'],
            },
            {
                country: 'Greece',
                flag: '🇬🇷',
                label: 'Grèce',
                cities: ['Athens', 'Thessaloniki', 'Patras', 'Heraklion', 'Larissa', 'Volos', 'Ioannina', 'Kavala', 'Rhodes', 'Chania'],
            },
            {
                country: 'Bosnia and Herzegovina',
                flag: '🇧🇦',
                label: 'Bosnie-Herzégovine',
                cities: ['Sarajevo', 'Banja Luka', 'Tuzla', 'Zenica', 'Mostar', 'Bihac', 'Prijedor', 'Doboj', 'Cazin', 'Trebinje'],
            },
            {
                country: 'Albania',
                flag: '🇦🇱',
                label: 'Albanie',
                cities: ['Tirana', 'Durres', 'Vlore', 'Elbasan', 'Shkoder', 'Korce', 'Fier', 'Berat', 'Lushnje', 'Kavaje'],
            },
            {
                country: 'Kosovo',
                flag: '🇽🇰',
                label: 'Kosovo',
                cities: ['Pristina', 'Prizren', 'Peja', 'Mitrovica', 'Ferizaj', 'Gjilan', 'Gjakova', 'Podujeva'],
            },
            {
                country: 'North Macedonia',
                flag: '🇲🇰',
                label: 'Macédoine du Nord',
                cities: ['Skopje', 'Bitola', 'Kumanovo', 'Prilep', 'Tetovo', 'Ohrid', 'Veles', 'Stip', 'Gostivar', 'Strumica'],
            },
            {
                country: 'Bulgaria',
                flag: '🇧🇬',
                label: 'Bulgarie',
                cities: ['Sofia', 'Plovdiv', 'Varna', 'Burgas', 'Ruse', 'Stara Zagora', 'Pleven', 'Sliven', 'Shumen', 'Kardzhali'],
            },
            {
                country: 'Russia',
                flag: '🇷🇺',
                label: 'Russie',
                cities: ['Moscow', 'Saint Petersburg', 'Kazan', 'Grozny', 'Makhachkala', 'Ufa', 'Nizhny Novgorod', 'Chelyabinsk', 'Novosibirsk', 'Yekaterinburg', 'Samara', 'Omsk', 'Naberezhnye Chelny', 'Nalchik', 'Vladikavkaz'],
            },
            {
                country: 'Portugal',
                flag: '🇵🇹',
                label: 'Portugal',
                cities: ['Lisbon', 'Porto', 'Vila Nova de Gaia', 'Amadora', 'Braga', 'Coimbra', 'Funchal', 'Setubal', 'Almada', 'Faro'],
            },
            {
                country: 'Poland',
                flag: '🇵🇱',
                label: 'Pologne',
                cities: ['Warsaw', 'Krakow', 'Lodz', 'Wroclaw', 'Poznan', 'Gdansk', 'Szczecin', 'Bydgoszcz', 'Lublin', 'Bialystok'],
            },
            {
                country: 'Romania',
                flag: '🇷🇴',
                label: 'Roumanie',
                cities: ['Bucharest', 'Cluj-Napoca', 'Timisoara', 'Iasi', 'Constanta', 'Craiova', 'Brasov', 'Galati', 'Ploiesti', 'Oradea'],
            },
            {
                country: 'Ukraine',
                flag: '🇺🇦',
                label: 'Ukraine',
                cities: ['Kyiv', 'Kharkiv', 'Odessa', 'Dnipro', 'Lviv', 'Zaporizhzhia', 'Simferopol', 'Donetsk', 'Mariupol', 'Mykolaiv'],
            },
            {
                country: 'Ireland',
                flag: '🇮🇪',
                label: 'Irlande',
                cities: ['Dublin', 'Cork', 'Limerick', 'Galway', 'Waterford', 'Drogheda', 'Dundalk', 'Swords'],
            },
            {
                country: 'Czech Republic',
                flag: '🇨🇿',
                label: 'République tchèque',
                cities: ['Prague', 'Brno', 'Ostrava', 'Plzen', 'Liberec', 'Olomouc', 'Usti nad Labem', 'Hradec Kralove'],
            },
            {
                country: 'Hungary',
                flag: '🇭🇺',
                label: 'Hongrie',
                cities: ['Budapest', 'Debrecen', 'Szeged', 'Miskolc', 'Pecs', 'Gyor', 'Nyiregyhaza', 'Kecskemet'],
            },
            {
                country: 'Croatia',
                flag: '🇭🇷',
                label: 'Croatie',
                cities: ['Zagreb', 'Split', 'Rijeka', 'Osijek', 'Zadar', 'Pula', 'Slavonski Brod', 'Dubrovnik'],
            },
            {
                country: 'Serbia',
                flag: '🇷🇸',
                label: 'Serbie',
                cities: ['Belgrade', 'Novi Sad', 'Nis', 'Kragujevac', 'Subotica', 'Novi Pazar', 'Zrenjanin', 'Cacak'],
            },
            {
                country: 'Montenegro',
                flag: '🇲🇪',
                label: 'Monténégro',
                cities: ['Podgorica', 'Niksic', 'Herceg Novi', 'Pljevlja', 'Budva', 'Bar', 'Bijelo Polje', 'Cetinje'],
            },
            {
                country: 'Cyprus',
                flag: '🇨🇾',
                label: 'Chypre',
                cities: ['Nicosia', 'Limassol', 'Larnaca', 'Famagusta', 'Paphos', 'Kyrenia'],
            },
        ],
    },
    {
        region: '🌎 Amérique du Nord',
        countries: [
            {
                country: 'United States',
                flag: '🇺🇸',
                label: 'États-Unis',
                cities: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'Detroit', 'Dearborn', 'San Francisco', 'Seattle', 'Denver', 'Washington', 'Boston', 'Atlanta', 'Miami', 'Minneapolis', 'San Jose'],
            },
            {
                country: 'Canada',
                flag: '🇨🇦',
                label: 'Canada',
                cities: ['Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Edmonton', 'Ottawa', 'Mississauga', 'Winnipeg', 'Quebec City', 'Hamilton', 'Brampton', 'Halifax', 'London', 'Victoria', 'Saskatoon'],
            },
            {
                country: 'Mexico',
                flag: '🇲🇽',
                label: 'Mexique',
                cities: ['Mexico City', 'Guadalajara', 'Monterrey', 'Puebla', 'Tijuana', 'Leon', 'Cancun', 'Merida', 'Queretaro', 'Chihuahua'],
            },
        ],
    },
    {
        region: '🌎 Amérique du Sud',
        countries: [
            {
                country: 'Brazil',
                flag: '🇧🇷',
                label: 'Brésil',
                cities: ['Sao Paulo', 'Rio de Janeiro', 'Brasilia', 'Salvador', 'Fortaleza', 'Belo Horizonte', 'Manaus', 'Curitiba', 'Recife', 'Porto Alegre'],
            },
            {
                country: 'Argentina',
                flag: '🇦🇷',
                label: 'Argentine',
                cities: ['Buenos Aires', 'Cordoba', 'Rosario', 'Mendoza', 'Tucuman', 'La Plata', 'Mar del Plata', 'Salta', 'Santa Fe', 'Neuquen'],
            },
            {
                country: 'Colombia',
                flag: '🇨🇴',
                label: 'Colombie',
                cities: ['Bogota', 'Medellin', 'Cali', 'Barranquilla', 'Cartagena', 'Bucaramanga', 'Pereira', 'Santa Marta', 'Cucuta', 'Manizales'],
            },
            {
                country: 'Venezuela',
                flag: '🇻🇪',
                label: 'Venezuela',
                cities: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto', 'Maracay', 'Ciudad Guayana', 'Barcelona', 'Merida'],
            },
            {
                country: 'Chile',
                flag: '🇨🇱',
                label: 'Chili',
                cities: ['Santiago', 'Valparaiso', 'Concepcion', 'Antofagasta', 'Temuco', 'Rancagua', 'Iquique', 'Puerto Montt'],
            },
            {
                country: 'Peru',
                flag: '🇵🇪',
                label: 'Pérou',
                cities: ['Lima', 'Arequipa', 'Trujillo', 'Chiclayo', 'Piura', 'Cusco', 'Huancayo', 'Iquitos', 'Tacna', 'Pucallpa'],
            },
            {
                country: 'Guyana',
                flag: '🇬🇾',
                label: 'Guyana',
                cities: ['Georgetown', 'Linden', 'New Amsterdam', 'Anna Regina', 'Bartica'],
            },
            {
                country: 'Suriname',
                flag: '🇸🇷',
                label: 'Suriname',
                cities: ['Paramaribo', 'Lelydorp', 'Nieuw Nickerie', 'Moengo', 'Albina'],
            },
            {
                country: 'Trinidad and Tobago',
                flag: '🇹🇹',
                label: 'Trinité-et-Tobago',
                cities: ['Port of Spain', 'San Fernando', 'Chaguanas', 'Arima', 'Scarborough'],
            },
        ],
    },
    {
        region: '🌏 Océanie',
        countries: [
            {
                country: 'Australia',
                flag: '🇦🇺',
                label: 'Australie',
                cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra', 'Gold Coast', 'Hobart', 'Darwin', 'Cairns'],
            },
            {
                country: 'New Zealand',
                flag: '🇳🇿',
                label: 'Nouvelle-Zélande',
                cities: ['Auckland', 'Wellington', 'Christchurch', 'Hamilton', 'Tauranga', 'Dunedin', 'Palmerston North', 'Napier'],
            },
            {
                country: 'Fiji',
                flag: '🇫🇯',
                label: 'Fidji',
                cities: ['Suva', 'Nadi', 'Lautoka', 'Labasa', 'Ba'],
            },
        ],
    },
];

/**
 * Build a flat list of all cities for easy searching
 */
export const getAllCities = () => {
    const cities = [];
    for (const region of COUNTRIES_BY_REGION) {
        for (const countryData of region.countries) {
            for (const city of countryData.cities) {
                cities.push({
                    city,
                    country: countryData.country,
                    flag: countryData.flag,
                    countryLabel: countryData.label,
                    region: region.region,
                    label: `${countryData.flag} ${city}`,
                    searchKey: `${city} ${countryData.label} ${countryData.country}`.toLowerCase(),
                });
            }
        }
    }
    return cities;
};

/**
 * Prayer names with their Arabic and French translations
 */
export const PRAYER_INFO = {
    Fajr: { arabic: 'الفجر', french: 'Fajr', icon: 'partly-sunny-outline' },
    Dhuhr: { arabic: 'الظهر', french: 'Dhuhr', icon: 'sunny-outline' },
    Asr: { arabic: 'العصر', french: 'Asr', icon: 'sunny' },
    Maghrib: { arabic: 'المغرب', french: 'Maghrib', icon: 'cloudy-night-outline' },
    Isha: { arabic: 'العشاء', french: 'Isha', icon: 'moon-outline' },
};

/**
 * Fetch prayer timings by city from AlAdhan API
 * @param {string} city - City name
 * @param {string} country - Country name
 * @returns {Promise<Object>} Prayer timings data
 */
export const fetchPrayerTimes = async (city, country = 'Morocco') => {
    try {
        const response = await prayerApi.get('/timingsByCity', {
            params: {
                city,
                country,
                method: 2, // ISNA (works globally)
            },
        });

        if (response.data && response.data.code === 200) {
            const { timings, date } = response.data.data;

            // Extract only the 5 main prayers
            const prayerTimings = {
                Fajr: timings.Fajr?.replace(/\s*\(.*\)/, ''),
                Dhuhr: timings.Dhuhr?.replace(/\s*\(.*\)/, ''),
                Asr: timings.Asr?.replace(/\s*\(.*\)/, ''),
                Maghrib: timings.Maghrib?.replace(/\s*\(.*\)/, ''),
                Isha: timings.Isha?.replace(/\s*\(.*\)/, ''),
            };

            return {
                timings: prayerTimings,
                date: date,
            };
        }

        throw new Error('INVALID_RESPONSE');
    } catch (error) {
        if (error.response) {
            if (error.response.status === 400) {
                throw new Error('BAD_REQUEST');
            }
            throw new Error(`HTTP_ERROR_${error.response.status}`);
        } else if (error.request) {
            throw new Error('NETWORK_ERROR');
        } else if (error.message === 'INVALID_RESPONSE') {
            throw error;
        } else {
            throw new Error('UNKNOWN_ERROR');
        }
    }
};
