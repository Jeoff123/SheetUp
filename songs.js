// Song data for Sheet Up application
// In a production environment, this could be loaded from a JSON API or CMS

const SONGS_DATA = [
    {
        id: 1,
        title: "Adithyan Prabathakale",
        subtitle: "1",
        category: "hymns",
        pdfPath: "pdfs/hymns/h1.pdf#page=1",
        isFavorite: false
    },
    {
        id: 2,
        title: "Udichuyernipolitha",
        subtitle: "2",
        category: "hymns",
        pdfPath: "pdfs/hymns/h2.pdf",
        isFavorite: false
    },
    {
        id: 3,
        title: "Sthothram Ravin",
        subtitle: "3",
        category: "hymns",
        pdfPath: "pdfs/hymns/h3.pdf",
        isFavorite: false
    },
    {
        id: 4,
        title: "Ravile Ezhunettu Nee",
        subtitle: "4",
        category: "hymns",
        pdfPath: "pdfs/hymns/h4.pdf",
        isFavorite: false
    },
    {
        id: 5,
        title: "Athmave Nee Unarane",
        subtitle: "5",
        category: "hymns",
        pdfPath: "pdfs/hymns/h5.pdf",
        isFavorite: false
    },
    {
        id: 6,
        title: "En Athmave Unaruka",
        subtitle: "6",
        category: "hymns",
        pdfPath: "pdfs/hymns/h6.pdf",
        isFavorite: false
    },
    {
        id: 7,
        title: "Vannam Bhoomiyin",
        subtitle: "7",
        category: "hymns",
        pdfPath: "pdfs/hymns/h7.pdf",
        isFavorite: false
    },
    {
        id: 8,
        title: "Swarsimhasana Mun Nilkum",
        subtitle: "8",
        category: "hymns",
        pdfPath: "pdfs/hymns/h8.pdf",
        isFavorite: false
    },
    {
        id: 9,
        title: "Kshemmam Ra Nidrashesam",
        subtitle: "9",
        category: "hymns",
        pdfPath: "pdfs/hymns/h9.pdf",
        isFavorite: false
    }
    ,{
        id: 10,
        title: "Mahathwamulla Daivame",
        subtitle: "10",
        category: "hymns",
        pdfPath: "pdfs/hymns/h10.pdf",
        isFavorite: false
    }
    ,{
        id: 11,
        title: "En Athmavin Adithyane",
        subtitle: "11",
        category: "hymns",
        pdfPath: "pdfs/hymns/h11.pdf",
        isFavorite: false
    }
    ,{
        id: 12,
        title: "Ee Pakalil Yenne",
        subtitle: "12",
        category: "hymns",
        pdfPath: "pdfs/hymns/h12.pdf",
        isFavorite: false
    }
    ,{
        id: 13,
        title: "Koode Parka ",
        subtitle: "13",
        category: "hymns",
        pdfPath: "pdfs/hymns/h13.pdf",
        isFavorite: false
    }
    ,{
        id: 14,
        title: "Rapakal Thorum",
        subtitle: "14",
        category: "hymns",
        pdfPath: "pdfs/hymns/h14.pdf",
        isFavorite: false
    }
    ,{
        id: 15,
        title: "Nalloru Rakshaka Enne",
        subtitle: "15",
        category: "hymns",
        pdfPath: "pdfs/hymns/h15.pdf",
        isFavorite: false
    }
    ,{
        id: 16,
        title: "Karunayulla Yeshuve",
        subtitle: "16",
        category: "hymns",
        pdfPath: "pdfs/hymns/h16.pdf",
        isFavorite: false
    }
    ,{
        id: 17,
        title: "Sandhya Sooryasthamana",
        subtitle: "17",
        category: "hymns",
        pdfPath: "pdfs/hymns/h17.pdf",
        isFavorite: false
    }
    ,{
        id: 18,
        title: "Theernu Pakalkalam",
        subtitle: "18",
        category: "hymns",
        pdfPath: "pdfs/hymns/h18.pdf",
        isFavorite: false
    }
    ,{
        id: 19,
        title: "Ennathmave Vazhthuka Nee",
        subtitle: "19",
        category: "hymns",
        pdfPath: "pdfs/hymns/h19.pdf",
        isFavorite: false
    }
    ,{
        id: 20,
        title: "Elavarum Yeshu Namathe",
        subtitle: "20",
        category: "hymns",
        pdfPath: "pdfs/hymns/h20.pdf",
        isFavorite: false
    }
    ,{
        id: 21,
        title: "Yahova Alathe",
        subtitle: "21",
        category: "hymns",
        pdfPath: "pdfs/hymns/h21.pdf",
        isFavorite: false
    }
    ,{
        id: 22,
        title: "Shristipokheyume",
        subtitle: "22",
        category: "hymns",
        pdfPath: "pdfs/hymns/h22.pdf",
        isFavorite: false
    }
    ,{
        id: 23,
        title: "Yeshu Namam Ethra Embam",
        subtitle: "23",
        category: "hymns",
        pdfPath: "pdfs/hymns/h23.pdf",
        isFavorite: false
    }
    ,{
        id: 24,
        title: "Onnumillaykayil",
        subtitle: "24",
        category: "hymns",
        pdfPath: "pdfs/hymns/h24.pdf",
        isFavorite: false
    }
    ,{
        id: 25,
        title: "Sarvathin Rajanam",
        subtitle: "25",
        category: "hymns",
        pdfPath: "pdfs/hymns/h25.pdf",
        isFavorite: false
    }
    ,{
        id: 26,
        title: "Enne Veenda Rakshakante",
        subtitle: "26",
        category: "hymns",
        pdfPath: "pdfs/hymns/h26.pdf",
        isFavorite: false
    }
    ,{
        id: 27,
        title: "Yeshuve Dyanikumbol",
        subtitle: "27",
        category: "hymns",
        pdfPath: "pdfs/hymns/h27.pdf",
        isFavorite: false
    }
    ,{
        id: 28,
        title: "Raksha Raksha Embaswaram",
        subtitle: "28",
        category: "hymns",
        pdfPath: "pdfs/hymns/h28.pdf",
        isFavorite: false
    }
    ,{
        id: 29,
        title: "Ella Janagalum Vareen",
        subtitle: "29",
        category: "hymns",
        pdfPath: "pdfs/hymns/h29.pdf",
        isFavorite: false
    }
    ,{
        id: 30,
        title: "Papathin Vanvishathe",
        subtitle: "30",
        category: "hymns",
        pdfPath: "pdfs/hymns/h30.pdf",
        isFavorite: false
    }
    ,{
        id: 31,
        title: "Vazhtheen Vazhtheen",
        subtitle: "31",
        category: "hymns",
        pdfPath: "pdfs/hymns/h31.pdf",
        isFavorite: false
    }
    ,{
        id: 32,
        title: "Adtbutharajan Yeshuve",
        subtitle: "32",
        category: "hymns",
        pdfPath: "pdfs/hymns/h32.pdf",
        isFavorite: false
    }
    ,{
        id: 33,
        title: "Attidayer Kumbidum",
        subtitle: "33",
        category: "hymns",
        pdfPath: "pdfs/hymns/h33.pdf",
        isFavorite: false
    }
    ,{
        id: 34,
        title: "Vazhthen Dehi",
        subtitle: "34",
        category: "hymns",
        pdfPath: "pdfs/hymns/h34.pdf",
        isFavorite: false
    }
    ,{
        id: 35,
        title: "Dayvathe Sthudika",
        subtitle: "35",
        category: "hymns",
        pdfPath: "pdfs/hymns/h35.pdf",
        isFavorite: false
    } 
    ,{
        id: 36,
        title: "Merthyanami Njanyeshuve",
        subtitle: "36",
        category: "hymns",
        pdfPath: "pdfs/hymns/h36.pdf",
        isFavorite: false
    }
    ,{
        id: 37,
        title: "Karthavine Nam Sthutika",
        subtitle: "37",
        category: "hymns",
        pdfPath: "pdfs/hymns/h37.pdf",
        isFavorite: false
    } 
    ,{
        id: 38,
        title: "Karthavu Varum! Lokavum",
        subtitle: "38",
        category: "hymns",
        pdfPath: "pdfs/hymns/h38.pdf",
        isFavorite: false
    }
    ,{
        id: 39,
        title: "Kandalum Yeshu Varunu",
        subtitle: "39",
        category: "hymns",
        pdfPath: "pdfs/hymns/h39.pdf",
        isFavorite: false
    }
    ,{
        id: 40,
        title: "Kel! Agamanathin Arrpu",
        subtitle: "40",
        category: "hymns",
        pdfPath: "pdfs/hymns/h40.pdf",
        isFavorite: false
    }
    ,{
        id: 41,
        title: "Enne Veendedutha Nathan",
        subtitle: "41",
        category: "hymns",
        pdfPath: "pdfs/hymns/h41.pdf",
        isFavorite: false
    }
    ,{
        id: 42,
        title: "Kartherkahalam",
        subtitle: "42",
        category: "hymns",
        pdfPath: "pdfs/hymns/h42.pdf",
        isFavorite: false
    }
    ,{
        id:43,
        title: "Dvanikum Andyakahalam",
        subtitle: "43",
        category: "hymns",
        pdfPath: "pdfs/hymns/h43.pdf",
        isFavorite: false
    }
    ,{
        id:44,
        title: "Va, Varika Emmanuel",
        subtitle: "44",
        category: "hymns",
        pdfPath: "pdfs/hymns/h44.pdf",
        isFavorite: false
    }
    ,{
        id:45,
        title: "Kalvariyil Enperkaho",
        subtitle: "45",
        category: "hymns",
        pdfPath: "pdfs/hymns/h45.pdf",
        isFavorite: false
    }
    ,{
        id: 46,
        title: "Manavare Reskshichiduvanayi",
        subtitle: "46",
        category: "hymns",
        pdfPath: "pdfs/hymns/h46.pdf",
        isFavorite: false
    }
    ,{
        id: 47,
        title: "Yeshurajan Jenichu",
        subtitle: "47",
        category: "hymns",
        pdfPath: "pdfs/hymns/h47.pdf",
        isFavorite: false
    }
    ,{
        id: 48,
        title: "Yeshu Innu Jenichu",
        subtitle: "48",
        category: "hymns",
        pdfPath: "pdfs/hymns/h48.pdf",
        isFavorite: false
    }
    ,{
        id: 49,
        title: "Bethlehem Nalnagariyil",
        subtitle: "49",
        category: "hymns",
        pdfPath: "pdfs/hymns/h49.pdf",
        isFavorite: false
    }
    ,{
        id: 50,
        title: "Athunathen Kripal",
        subtitle: "50",
        category: "hymns",
        pdfPath: "pdfs/hymns/h50.pdf",
        isFavorite: false
    }   
    ,{
        id:51,
        title: "Viranjodi Vannidin",
        subtitle: "51",
        category: "hymns",
        pdfPath: "pdfs/hymns/h51.pdf",
        isFavorite: false
    }
    ,{
        id: 52,
        title: "Vishvasikale Vaa",
        subtitle: "52",
        category: "hymns",
        pdfPath: "pdfs/hymns/h52.pdf",
        isFavorite: false
    }
    ,{
        id: 53,
        title: "Kelkadoothasalswaram",
        subtitle: "53",
        category: "hymns",
        pdfPath: "pdfs/hymns/h53.pdf",
        isFavorite: false
    }
    ,
    {
        id: 54,
        title: "Rajan Davidooril pandu",
        subtitle: "54",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=1",
        isFavorite: false
    }
    ,
    {
        id: 55,
        title: "Goshale Jathanayone",
        subtitle: "55",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=2",
        isFavorite: false
    }
    ,
    {
        id: 56,
        title: "Padin Embageetham",
        subtitle: "56",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=3",
        isFavorite: false
    }
    ,
    {
        id: 57,
        title: "Christhavare Vandhanekunarin",
        subtitle: "57",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=6",
        isFavorite: false
    }
    ,
    {
        id: 58,
        title: "Adyandamillatha Nadhan",
        subtitle: "58",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=7",
        isFavorite: false
    }
    ,
    {
        id: 59,
        title: "Doorekanum Vellideepam",
        subtitle: "59",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=9",
        isFavorite: false
    }
    ,
    {
        id: 60,
        title: "Aatidayer Rathrikale",
        subtitle: "60",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=10",
        isFavorite: false
    }
    ,
    {
        id: 61,
        title: "Innum Theerum Varshathil",
        subtitle: "61",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=11",
        isFavorite: false
    }
    ,
    {
        id: 62,
        title: "Orandu Koode Kazhinju",
        subtitle: "62",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=12",
        isFavorite: false
    }
    ,
    {
        id: 63,
        title: "Anadyanam Daivame",
        subtitle: "63",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=13",
        isFavorite: false
    }
    ,
    {
        id: 64,
        title: "Puthuvalsharathin",
        subtitle: "64",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=16",
        isFavorite: false
    }
    ,
    {
        id: 65,
        title: "Daivame Ee Andine",
        subtitle: "65",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=17",
        isFavorite: false
    }
    ,
    {
        id: 66,
        title: "Rakshithavin Rakthamadyam",
        subtitle: "66",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=18",
        isFavorite: false
    }
    ,
    {
        id: 67,
        title: "Raksha Nalkum Namathinayi",
        subtitle: "67",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=19",
        isFavorite: false
    }
    ,
    {
        id: 68,
        title: "Yeshu Thante Ganagalku",
        subtitle: "68",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=21",
        isFavorite: false
    }
    ,
    {
        id: 69,
        title: "Unathathil Mahathyam",
        subtitle: "69",
        category: "hymns",
        pdfPath: "Hymns_54_69.pdf#page=23",
        isFavorite: false
    }
    ,
    {
        id: 70,
        title: "Param Andandathone",
        subtitle: "70",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=1",
        isFavorite: false
    }
    ,
    {
        id: 71,
        title: "Utharahimadrikal",
        subtitle: "71",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=2",
        isFavorite: false
    }
    ,
    {
        id: 72,
        title: "Boovil Engum",
        subtitle: "72",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=5",
        isFavorite: false
    }
    ,
    {
        id: 73,
        title: "Nashapapikale Rakshipan",
        subtitle: "73",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=6",
        isFavorite: false
    }
    ,
    {
        id: 74,
        title: "Nalkuka Daivame",
        subtitle: "74",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=9",
        isFavorite: false
    }
    ,
    {
        id: 75,
        title: "Adithyan Udicheedunnu",
        subtitle: "75",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=12",
        isFavorite: false
    }
    ,
    {
        id: 76,
        title: "Enn Nimitham Pokuka",
        subtitle: "76",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=15",
        isFavorite: false
    }
    ,
    {
        id: 77,
        title: "Lokare Rakshipathinu",
        subtitle: "77",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=16",
        isFavorite: false
    }
    ,
    {
        id: 78,
        title: "Nin Swanthanamathinu",
        subtitle: "78",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=18",
        isFavorite: false
    }
    ,
    {
        id: 79,
        title: "Agnjanam Lokathe",
        subtitle: "79",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=20",
        isFavorite: false
    }
    ,
    {
        id: 80,
        title: "Seeyon Rajan Geyaliyaye",
        subtitle: "80",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=21",
        isFavorite: false
    }
    ,
    {
        id: 81,
        title: "Karthave Enne Kopamayi",
        subtitle: "81",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=23",
        isFavorite: false
    }
    ,
    {
        id: 82,
        title: "Annyanaya Enne Yeshu",
        subtitle: "82",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=25",
        isFavorite: false
    }
    ,
    {
        id: 83,
        title: "Yenikayi Cheenthi Nin Raktham",
        subtitle: "83",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=27",
        isFavorite: false
    }
    ,
    {
        id: 84,
        title: "Pilarnoru Paraye",
        subtitle: "84",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=30",
        isFavorite: false
    }
    ,
    {
        id: 85,
        title: "Pisahcu Gadam Lokavum",
        subtitle: "85",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=33",
        isFavorite: false
    }
    ,
    {
        id: 86,
        title: "Yeshu Enn Athmasache",
        subtitle: "86",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=35",
        isFavorite: false
    }
    ,
    {
        id: 87,
        title: "Swargasthapithave",
        subtitle: "87",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=41",
        isFavorite: false
    }
    ,
    {
        id: 88,
        title: "Veshudadaivakalpana",
        subtitle: "88",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=43",
        isFavorite: false
    }
    ,
    {
        id: 89,
        title: "Nee Sheenicho Nee Valanjo",
        subtitle: "89",
        category: "hymns",
        pdfPath: "Hymns_70_89.pdf#page=44",
        isFavorite: false
    }
    ,
    {
        id: 90,
        title: "Daivame Mahapapiyam",
        subtitle: "90",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=1",
        isFavorite: false
    }
    ,
    {
        id: 91,
        title: "Takarna Hridayathingal",
        subtitle: "91",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=3",
        isFavorite: false
    }
    ,
    {
        id: 92,
        title: "Papapashathal Badhan",
        subtitle: "92",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=5",
        isFavorite: false
    }
    ,
    {
        id: 93,
        title: "Njan Varunu Krooshingal",
        subtitle: "93",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=7",
        isFavorite: false
    }
    ,
    {
        id: 94,
        title: "Kaderiyadu Njan",
        subtitle: "94",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=9",
        isFavorite: false
    }
    ,
    {
        id: 95,
        title: "Yeshu Kartha Karayunnen",
        subtitle: "95",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=13",
        isFavorite: false
    }
    ,
    {
        id: 96,
        title: "Enn Rakshaka Marakale",
        subtitle: "96",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=14",
        isFavorite: false
    }
    ,
    {
        id: 97,
        title: "Deenayalo Daivame",
        subtitle: "97",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=15",
        isFavorite: false
    }
    ,
    {
        id: 98,
        title: "Shamipan Nilathin Daham",
        subtitle: "98",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=16",
        isFavorite: false
    }
    ,
    {
        id: 99,
        title: "Lokarakshakaranakum",
        subtitle: "99",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=18",
        isFavorite: false
    }
    ,
    {
        id: 100,
        title: "Seeyonileku Yeshu",
        subtitle: "100",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=19",
        isFavorite: false
    }
    ,
    {
        id: 101,
        title: "Papikeka Ashayam",
        subtitle: "101",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=23",
        isFavorite: false
    }
    ,
    {
        id: 102,
        title: "Manam Mahathvam Sthothram",
        subtitle: "102",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=24",
        isFavorite: false
    }
    ,
    {
        id: 103,
        title: "Odikoodin Yeshuvodu",
        subtitle: "103",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=25",
        isFavorite: false
    }
    ,
    {
        id: 104,
        title: "Gathshamane Chennu",
        subtitle: "104",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=27",
        isFavorite: false
    }
    ,
    {
        id: 105,
        title: "Seeyonin Kumari Nee",
        subtitle: "105",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=30",
        isFavorite: false
    }
    ,
    {
        id: 106,
        title: "Namude Karthavam Yeshu",
        subtitle: "106",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=32",
        isFavorite: false
    }
    ,
    {
        id: 107,
        title: "Kalvarimel Maricheshu",
        subtitle: "107",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=33",
        isFavorite: false
    }
    ,
    {
        id: 108,
        title: "Mahathwaprabhu Maricha",
        subtitle: "108",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=35",
        isFavorite: false
    }
    ,
    {
        id: 109,
        title: "Kalvarimudi Muzhangum",
        subtitle: "109",
        category: "hymns",
        pdfPath: "Hymns_90_109.pdf#page=37",
        isFavorite: false
    },
    {
        id: 110,
        title: "Daivakunjaditha",
        subtitle: "110",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=1",
        isFavorite: false
    },
    {
        id: 111,
        title: "En Papabharam Chumannu",
        subtitle: "111",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=4",
        isFavorite: false
    },
    {
        id: 112,
        title: "Yeshu Yeshu Rakshithave",
        subtitle: "112",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=6",
        isFavorite: false
    },
    {
        id: 113,
        title: "Snehamameshu Kroosheri",
        subtitle: "113",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=7",
        isFavorite: false
    },
    {
        id: 114,
        title: "Than Anki Charthiyum",
        subtitle: "114",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=9",
        isFavorite: false
    },
    {
        id: 115,
        title: "Kalvariyolavum",
        subtitle: "115",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=9",
        isFavorite: false
    },
    {
        id: 116,
        title: "Krooshodu Pokunna",
        subtitle: "116",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=10",
        isFavorite: false
    },
    {
        id: 117,
        title: "En Snehamoolam Njan",
        subtitle: "117",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=11",
        isFavorite: false
    },
    {
        id: 118,
        title: "En Athmatharake",
        subtitle: "118",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=12",
        isFavorite: false
    },
    {
        id: 119,
        title: "Marvilengal Namamenthi",
        subtitle: "119",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=13",
        isFavorite: false
    },
    {
        id: 120,
        title: "Christhuyeshu Evide?",
        subtitle: "120",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=16",
        isFavorite: false
    },
    {
        id: 121,
        title: "Shankayenye Ravile",
        subtitle: "121",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=18",
        isFavorite: false
    },
    {
        id: 122,
        title: "Christhu Veendum Jeevichu",
        subtitle: "122",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=19",
        isFavorite: false
    },
    {
        id: 123,
        title: "Yeshunathan Uyirthu",
        subtitle: "123",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=21",
        isFavorite: false
    },
    {
        id: 124,
        title: "Daivathin Kunjadu",
        subtitle: "124",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=23",
        isFavorite: false
    },
    {
        id: 125,
        title: "Prethakkallaraye",
        subtitle: "125",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=25",
        isFavorite: false
    },
    {
        id: 126,
        title: "Halleluyya Uyirtheshu",
        subtitle: "126",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=26",
        isFavorite: false
    },
    {
        id: 127,
        title: "Kalashichu Kathorapor",
        subtitle: "127",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=27",
        isFavorite: false
    },
    {
        id: 128,
        title: "Yehova Swasthanaline",
        subtitle: "128",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=30",
        isFavorite: false
    },
    {
        id: 129,
        title: "Karthrunalakum Shabatha",
        subtitle: "129",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=32",
        isFavorite: false
    },
    {
        id: 130,
        title: "Shabatha Ennathmavinnu",
        subtitle: "130",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=33",
        isFavorite: false
    },
    {
        id: 131,
        title: "Halleluyya! Swargashobha",
        subtitle: "131",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=34",
        isFavorite: false
    },
    {
        id: 132,
        title: "Modamathum Vishranthi",
        subtitle: "132",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=36",
        isFavorite: false
    },
    {
        id: 133,
        title: "Anpolum Yeshudevane",
        subtitle: "133",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=39",
        isFavorite: false
    },
    {
        id: 134,
        title: "Nin Krupayale Daivame",
        subtitle: "134",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=41",
        isFavorite: false
    },
    {
        id: 135,
        title: "Karthave Ninte Alayam",
        subtitle: "135",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=43",
        isFavorite: false
    },
    {
        id: 136,
        title: "Karthavinnalayam",
        subtitle: "136",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=45",
        isFavorite: false
    },
    {
        id: 137,
        title: "Yehovethanne Vandikka",
        subtitle: "137",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=47",
        isFavorite: false
    },
    {
        id: 138,
        title: "Rando Munnoper Ekamay",
        subtitle: "138",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=49",
        isFavorite: false
    },
    {
        id: 139,
        title: "Christhumoolam Nam Prarthichal",
        subtitle: "139",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=51",
        isFavorite: false
    },
    {
        id: 140,
        title: "Nithyanampithave",
        subtitle: "140",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=53",
        isFavorite: false
    },
    {
        id: 141,
        title: "Bhoovasikal Sarvarume",
        subtitle: "141",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=55",
        isFavorite: false
    },
    {
        id: 142,
        title: "Prarthana Kelkkunnavane",
        subtitle: "142",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=56",
        isFavorite: false
    },
    {
        id: 143,
        title: "Seeyone Thurakkenikkay",
        subtitle: "143",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=57",
        isFavorite: false
    },
    {
        id: 144,
        title: "Karerippoyen Rakshakan",
        subtitle: "144",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=59",
        isFavorite: false
    },
    {
        id: 145,
        title: "Mahathwadaivadoothare",
        subtitle: "145",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=60",
        isFavorite: false
    },
    {
        id: 146,
        title: "Swarge Praveshicha Kartha",
        subtitle: "146",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=61",
        isFavorite: false
    },
    {
        id: 147,
        title: "Thazhe Sabha Melil Sainyam",
        subtitle: "147",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=62",
        isFavorite: false
    },
    {
        id: 148,
        title: "Bahumanam Mahathwam",
        subtitle: "148",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=63",
        isFavorite: false
    },
    {
        id: 149,
        title: "Swargayerushalem",
        subtitle: "149",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_110_149_b35de509.pdf#page=66",
        isFavorite: false
    },
    {
        id: 150,
        title: "Rathriyilla Swarge",
        subtitle: "150",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=1",
        isFavorite: false
    },
    {
        id: 151,
        title: "Yerushalem En Bhavanam",
        subtitle: "151",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=2",
        isFavorite: false
    },
    {
        id: 152,
        title: "Ivide Nam Dukkhichu",
        subtitle: "152",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=4",
        isFavorite: false
    },
    {
        id: 153,
        title: "Santhoshakireedam Enikkayundu",
        subtitle: "153",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=5",
        isFavorite: false
    },
    {
        id: 154,
        title: "En Bharathapangal Neengidumpol",
        subtitle: "154",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=6",
        isFavorite: false
    },
    {
        id: 155,
        title: "Mrithyuvillaho Swarpure",
        subtitle: "155",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=7",
        isFavorite: false
    },
    {
        id: 156,
        title: "Karthave En Anthyanalil",
        subtitle: "156",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=8",
        isFavorite: false
    },
    {
        id: 157,
        title: "Shobhayerum Nadonnundathu",
        subtitle: "157",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=9",
        isFavorite: false
    },
    {
        id: 158,
        title: "O Chinthikka Melmandiram",
        subtitle: "158",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=11",
        isFavorite: false
    },
    {
        id: 159,
        title: "Ee Lokathil Nam",
        subtitle: "159",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=13",
        isFavorite: false
    },
    {
        id: 160,
        title: "En Athmave Kelkka Nee",
        subtitle: "160",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=14",
        isFavorite: false
    },
    {
        id: 161,
        title: "Nalbhagyarajyam Kan",
        subtitle: "161",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=16",
        isFavorite: false
    },
    {
        id: 162,
        title: "Bhagyarajyamonnundathil",
        subtitle: "162",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=17",
        isFavorite: false
    },
    {
        id: 163,
        title: "Nithyaveedonnundathu",
        subtitle: "163",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=19",
        isFavorite: false
    },
    {
        id: 164,
        title: "Shuddhathmaveyenne",
        subtitle: "164",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=21",
        isFavorite: false
    },
    {
        id: 165,
        title: "Ashwasapradane",
        subtitle: "165",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=23",
        isFavorite: false
    },
    {
        id: 166,
        title: "Srashtavakunnorathmave",
        subtitle: "166",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=24",
        isFavorite: false
    },
    {
        id: 167,
        title: "Athmavakunna Daivame",
        subtitle: "167",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=27",
        isFavorite: false
    },
    {
        id: 168,
        title: "Rakshakan Yathra Chollum Mun",
        subtitle: "168",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=28",
        isFavorite: false
    },
    {
        id: 169,
        title: "Parishuddhathmave Ninnal",
        subtitle: "169",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=30",
        isFavorite: false
    },
    {
        id: 170,
        title: "Athmave Vannu Njangale",
        subtitle: "170",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=31",
        isFavorite: false
    },
    {
        id: 171,
        title: "Shuddha Shuddha Kartha Deva",
        subtitle: "171",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=33",
        isFavorite: false
    },
    {
        id: 172,
        title: "Swargeeyapravam Athmave",
        subtitle: "172",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=35",
        isFavorite: false
    },
    {
        id: 173,
        title: "Shuddha Shuddha Shuddha",
        subtitle: "173",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=37",
        isFavorite: false
    },
    {
        id: 174,
        title: "Pithave Sneham Njangalil",
        subtitle: "174",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=38",
        isFavorite: false
    },
    {
        id: 175,
        title: "Pithave Ninte Shakthiyum",
        subtitle: "175",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=40",
        isFavorite: false
    },
    {
        id: 176,
        title: "Mahathwam Athyunnathannu",
        subtitle: "176",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=41",
        isFavorite: false
    },
    {
        id: 177,
        title: "Karthave Nee Innerathil",
        subtitle: "177",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=43",
        isFavorite: false
    },
    {
        id: 178,
        title: "Karthave Nee Innerathil",
        subtitle: "178",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=44",
        isFavorite: false
    },
    {
        id: 179,
        title: "Ma Parishuddhathmavinal",
        subtitle: "179",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=45",
        isFavorite: false
    },
    {
        id: 180,
        title: "Daivame Nin Snehathode",
        subtitle: "180",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=46",
        isFavorite: false
    },
    {
        id: 181,
        title: "Karthave Ninte Vachanam",
        subtitle: "181",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=49",
        isFavorite: false
    },
    {
        id: 182,
        title: "Daivame Thiruvachanam",
        subtitle: "182",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=50",
        isFavorite: false
    },
    {
        id: 183,
        title: "Christhuvinte Suvishesham",
        subtitle: "183",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=51",
        isFavorite: false
    },
    {
        id: 184,
        title: "Daivathinte Suvishesham",
        subtitle: "184",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=53",
        isFavorite: false
    },
    {
        id: 185,
        title: "Daivame Vishuddhamam",
        subtitle: "185",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=55",
        isFavorite: false
    },
    {
        id: 186,
        title: "Yeshuvin Thiruppadathil",
        subtitle: "186",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=57",
        isFavorite: false
    },
    {
        id: 187,
        title: "Shuddhadivyagranthame",
        subtitle: "187",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=58",
        isFavorite: false
    },
    {
        id: 188,
        title: "Ponvellikalekkal Ettam",
        subtitle: "188",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=59",
        isFavorite: false
    },
    {
        id: 189,
        title: "Nin Vedam En Kalinnu",
        subtitle: "189",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=61",
        isFavorite: false
    },
    {
        id: 190,
        title: "Vazhthappettayeshuve",
        subtitle: "190",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=62",
        isFavorite: false
    },
    {
        id: 191,
        title: "Daivame Nin Arivale",
        subtitle: "191",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=63",
        isFavorite: false
    },
    {
        id: 192,
        title: "Bhoolokamam Vanantharathiloode",
        subtitle: "192",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=64",
        isFavorite: false
    },
    {
        id: 193,
        title: "Daivathin Paithale Ninte",
        subtitle: "193",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=66",
        isFavorite: false
    },
    {
        id: 194,
        title: "Athimahathay Vila Eriya",
        subtitle: "194",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=67",
        isFavorite: false
    },
    {
        id: 195,
        title: "Athmavilninnu Janicha",
        subtitle: "195",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=68",
        isFavorite: false
    },
    {
        id: 196,
        title: "Yeshunatha Nin Mukham",
        subtitle: "196",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=69",
        isFavorite: false
    },
    {
        id: 197,
        title: "Sathyavanam Daivathinte",
        subtitle: "197",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=71",
        isFavorite: false
    },
    {
        id: 198,
        title: "Onnum Bhayappedenda",
        subtitle: "198",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=73",
        isFavorite: false
    },
    {
        id: 199,
        title: "En Asha Yeshuvil Thanne",
        subtitle: "199",
        category: "hymns",
        pdfPath: "public/assets/aistudio/150_199_946c9011.pdf#page=75",
        isFavorite: false
    },
    {
        id: 200,
        title: "Ninnoden Daivame",
        subtitle: "200",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=1",
        isFavorite: false
    },
    {
        id: 201,
        title: "Daivam Than Marmamoronnum",
        subtitle: "201",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=5",
        isFavorite: false
    },
    {
        id: 202,
        title: "Christhuvinte Danam",
        subtitle: "202",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=7",
        isFavorite: false
    },
    {
        id: 203,
        title: "Yehova Ente Idayan",
        subtitle: "203",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=9",
        isFavorite: false
    },
    {
        id: 204,
        title: "Nintethennum Daivame",
        subtitle: "204",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=11",
        isFavorite: false
    },
    {
        id: 205,
        title: "Rakshakante Divyasnehal",
        subtitle: "205",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=14",
        isFavorite: false
    },
    {
        id: 206,
        title: "Papakkadam Theerkkuvan",
        subtitle: "206",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=18",
        isFavorite: false
    },
    {
        id: 207,
        title: "Sabhaykkekadisthanam",
        subtitle: "207",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=19",
        isFavorite: false
    },
    {
        id: 208,
        title: "Immanuel Than Chankathil",
        subtitle: "208",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=21",
        isFavorite: false
    },
    {
        id: 209,
        title: "Inneyolam Thunachone",
        subtitle: "209",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=24",
        isFavorite: false
    },
    {
        id: 210,
        title: "En Athmave Nee Dukkhathil",
        subtitle: "210",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=25",
        isFavorite: false
    },
    {
        id: 211,
        title: "Yeshuvin Divyasneham",
        subtitle: "211",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=27",
        isFavorite: false
    },
    {
        id: 212,
        title: "Lokare Rakshippanay",
        subtitle: "212",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=29",
        isFavorite: false
    },
    {
        id: 213,
        title: "Sneham Akunna Pithave",
        subtitle: "213",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=31",
        isFavorite: false
    },
    {
        id: 214,
        title: "En Priyan Enikkullavan",
        subtitle: "214",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=33",
        isFavorite: false
    },
    {
        id: 215,
        title: "En Priyante Swaram",
        subtitle: "215",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=35",
        isFavorite: false
    },
    {
        id: 216,
        title: "Kelkka Ente Athmave",
        subtitle: "216",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=37",
        isFavorite: false
    },
    {
        id: 217,
        title: "Yeshusneham Ortharthupadam",
        subtitle: "217",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=39",
        isFavorite: false
    },
    {
        id: 218,
        title: "Ha Ethramodam En",
        subtitle: "218",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=41",
        isFavorite: false
    },
    {
        id: 219,
        title: "Enneshu Than Vilatheerasneham",
        subtitle: "219",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=43",
        isFavorite: false
    },
    {
        id: 220,
        title: "Enneshuvin Sneham",
        subtitle: "220",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=44",
        isFavorite: false
    },
    {
        id: 221,
        title: "Swargonnathe Namukkulla",
        subtitle: "221",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=46",
        isFavorite: false
    },
    {
        id: 222,
        title: "Christhu Ennodu Kshamichathupol",
        subtitle: "222",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=47",
        isFavorite: false
    },
    {
        id: 223,
        title: "Papikkayullorurava",
        subtitle: "223",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=49",
        isFavorite: false
    },
    {
        id: 224,
        title: "Shuddhikkay Nee Yeshusamipe",
        subtitle: "224",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=51",
        isFavorite: false
    },
    {
        id: 225,
        title: "Shuddhadhikyam Nalka",
        subtitle: "225",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=52",
        isFavorite: false
    },
    {
        id: 226,
        title: "En Athmasnehitha",
        subtitle: "226",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=53",
        isFavorite: false
    },
    {
        id: 227,
        title: "Nam Daivakrupayil",
        subtitle: "227",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=55",
        isFavorite: false
    },
    {
        id: 228,
        title: "Daivathinte Snehamoolam",
        subtitle: "228",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=57",
        isFavorite: false
    },
    {
        id: 229,
        title: "Krupa Manoharam",
        subtitle: "229",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=59",
        isFavorite: false
    },
    {
        id: 230,
        title: "Sweekarikken Jeevane",
        subtitle: "230",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=61",
        isFavorite: false
    },
    {
        id: 231,
        title: "Athmadehidehathe",
        subtitle: "231",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=64",
        isFavorite: false
    },
    {
        id: 232,
        title: "Mediniyil Shubhamay",
        subtitle: "232",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=66",
        isFavorite: false
    },
    {
        id: 233,
        title: "Eppozhum Njan Santhoshikkum",
        subtitle: "233",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=70",
        isFavorite: false
    },
    {
        id: 234,
        title: "En Rakshaka En Daivame",
        subtitle: "234",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=71",
        isFavorite: false
    },
    {
        id: 235,
        title: "Yeshu En Swantham Halleluyya",
        subtitle: "235",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=72",
        isFavorite: false
    },
    {
        id: 236,
        title: "Yeshuve Njan Kandethiye",
        subtitle: "236",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=73",
        isFavorite: false
    },
    {
        id: 237,
        title: "Karthanil Arthusanthoshikka",
        subtitle: "237",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=75",
        isFavorite: false
    },
    {
        id: 238,
        title: "Swargathil Santhosham",
        subtitle: "238",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=76",
        isFavorite: false
    },
    {
        id: 239,
        title: "Arude Chintha Daivathil",
        subtitle: "239",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=77",
        isFavorite: false
    },
    {
        id: 240,
        title: "Samadhanam Undakkunnor",
        subtitle: "240",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=78",
        isFavorite: false
    },
    {
        id: 241,
        title: "Samadhanam Poornasamadhanam",
        subtitle: "241",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=79",
        isFavorite: false
    },
    {
        id: 242,
        title: "Kartha Kodunkattadichu",
        subtitle: "242",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=81",
        isFavorite: false
    },
    {
        id: 243,
        title: "Ennathmarakshakan",
        subtitle: "243",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=83",
        isFavorite: false
    },
    {
        id: 244,
        title: "Njan Dinamthorum En",
        subtitle: "244",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=85",
        isFavorite: false
    },
    {
        id: 245,
        title: "Nin Thiruraktham Chinthi",
        subtitle: "245",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=87",
        isFavorite: false
    },
    {
        id: 246,
        title: "Swagruham Vittu Doorath",
        subtitle: "246",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=89",
        isFavorite: false
    },
    {
        id: 247,
        title: "En Yeshu En Priyan",
        subtitle: "247",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=91",
        isFavorite: false
    },
    {
        id: 248,
        title: "Daivathin Hitham Anusarippathu",
        subtitle: "248",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=93",
        isFavorite: false
    },
    {
        id: 249,
        title: "Cherumeshuvil Dinam",
        subtitle: "249",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_200_249_5ae76b3e.pdf#page=95",
        isFavorite: false
    },
    {
        id: 250,
        title: "Athyunnathadaivasuthan",
        subtitle: "250",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=1",
        isFavorite: false
    },
    {
        id: 251,
        title: "En Daivame Nadathukenne Nee",
        subtitle: "251",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=3",
        isFavorite: false
    },
    {
        id: 252,
        title: "Daivathin Hitham Sada",
        subtitle: "252",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=4",
        isFavorite: false
    },
    {
        id: 253,
        title: "Nithyanaya Yahovaye",
        subtitle: "253",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=5",
        isFavorite: false
    },
    {
        id: 256,
        title: "Nallidayanam Yeshurakshakan",
        subtitle: "256",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=10",
        isFavorite: false
    },
    {
        id: 257,
        title: "Ennidayan Yeshuve",
        subtitle: "257",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=13",
        isFavorite: false
    },
    {
        id: 258,
        title: "Nin Karunakal Karthave",
        subtitle: "258",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=14",
        isFavorite: false
    },
    {
        id: 259,
        title: "Karthan Thanna Nalvagdanam",
        subtitle: "259",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=16",
        isFavorite: false
    },
    {
        id: 260,
        title: "Karthan Enne Nadathunnu",
        subtitle: "260",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=17",
        isFavorite: false
    },
    {
        id: 261,
        title: "Athmavam Vazhikatti",
        subtitle: "261",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=20",
        isFavorite: false
    },
    {
        id: 262,
        title: "Snehathin Idayanam",
        subtitle: "262",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=21",
        isFavorite: false
    },
    {
        id: 263,
        title: "Modavartha Kettu Nam",
        subtitle: "263",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=23",
        isFavorite: false
    },
    {
        id: 264,
        title: "Krooshin Padayalikal",
        subtitle: "264",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=24",
        isFavorite: false
    },
    {
        id: 265,
        title: "Christhusainyame Va",
        subtitle: "265",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=25",
        isFavorite: false
    },
    {
        id: 266,
        title: "Nallapor Cheyka Dhairyamay",
        subtitle: "266",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=29",
        isFavorite: false
    },
    {
        id: 267,
        title: "Enne Nithyanashamargam",
        subtitle: "267",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=31",
        isFavorite: false
    },
    {
        id: 268,
        title: "Shodhanayil Veezhalle",
        subtitle: "268",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=32",
        isFavorite: false
    },
    {
        id: 269,
        title: "Ayudhavahi Mathram",
        subtitle: "269",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=33",
        isFavorite: false
    },
    {
        id: 270,
        title: "Ninneedin Yeshuvinnay",
        subtitle: "270",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=35",
        isFavorite: false
    },
    {
        id: 271,
        title: "Apalkhedakalathil",
        subtitle: "271",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=39",
        isFavorite: false
    },
    {
        id: 272,
        title: "Ente Thozhare Kodi Kan",
        subtitle: "272",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=42",
        isFavorite: false
    },
    {
        id: 273,
        title: "Rakshavallabhan Christhan",
        subtitle: "273",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=43",
        isFavorite: false
    },
    {
        id: 274,
        title: "Pareekshanal Yeshu",
        subtitle: "274",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=45",
        isFavorite: false
    },
    {
        id: 275,
        title: "Senapathiyin Shabdam Kelkkuvin",
        subtitle: "275",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=47",
        isFavorite: false
    },
    {
        id: 276,
        title: "En Yeshuve Mathram Njan",
        subtitle: "276",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=48",
        isFavorite: false
    },
    {
        id: 277,
        title: "Edukka Ninte Krooshine",
        subtitle: "277",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=49",
        isFavorite: false
    },
    {
        id: 278,
        title: "En Jeevan Njan Thannu",
        subtitle: "278",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=51",
        isFavorite: false
    },
    {
        id: 279,
        title: "Than Jeevaneyum Thannenne",
        subtitle: "279",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=54",
        isFavorite: false
    },
    {
        id: 280,
        title: "Daivathe Nam Snehikkanam",
        subtitle: "280",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=55",
        isFavorite: false
    },
    {
        id: 281,
        title: "Yeshuve Ninne Njan",
        subtitle: "281",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=57",
        isFavorite: false
    },
    {
        id: 282,
        title: "Verumkayyay Njan Chellumo",
        subtitle: "282",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=59",
        isFavorite: false
    },
    {
        id: 283,
        title: "Rathriyitha Varunnu",
        subtitle: "283",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=60",
        isFavorite: false
    },
    {
        id: 284,
        title: "Sthalam Undiniyum",
        subtitle: "284",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=61",
        isFavorite: false
    },
    {
        id: 285,
        title: "Sthiravasam Illa Loke",
        subtitle: "285",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=63",
        isFavorite: false
    },
    {
        id: 286,
        title: "Daivathinte Ishtathinum",
        subtitle: "286",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=64",
        isFavorite: false
    },
    {
        id: 287,
        title: "Papikale Kettukolvin",
        subtitle: "287",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=67",
        isFavorite: false
    },
    {
        id: 288,
        title: "Yeshu Karunyavan Vilikkunnu",
        subtitle: "288",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=71",
        isFavorite: false
    },
    {
        id: 289,
        title: "Adhwanikkunna Bharavahikale",
        subtitle: "289",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=72",
        isFavorite: false
    },
    {
        id: 290,
        title: "Jeevanundam Ekanottathal",
        subtitle: "290",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=73",
        isFavorite: false
    },
    {
        id: 291,
        title: "Papikale Rakshichiduvan",
        subtitle: "291",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=74",
        isFavorite: false
    },
    {
        id: 292,
        title: "Njan Yeshuvil Vittellam",
        subtitle: "292",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=75",
        isFavorite: false
    },
    {
        id: 293,
        title: "Jhaduthiyay Pokunna Ee",
        subtitle: "293",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=77",
        isFavorite: false
    },
    {
        id: 294,
        title: "Mahavaidyan Sameepathu",
        subtitle: "294",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=78",
        isFavorite: false
    },
    {
        id: 295,
        title: "Njan Vathukkal Muttunnitha",
        subtitle: "295",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=79",
        isFavorite: false
    },
    {
        id: 296,
        title: "Yeshu Ennapol",
        subtitle: "296",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=81",
        isFavorite: false
    },
    {
        id: 297,
        title: "Papam Lokathil Vannathal",
        subtitle: "297",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=83",
        isFavorite: false
    },
    {
        id: 298,
        title: "Papabharam Chumannonam",
        subtitle: "298",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=84",
        isFavorite: false
    },
    {
        id: 299,
        title: "Mutti Mutti Nilppathar?",
        subtitle: "299",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_250_299_6969c40e.pdf#page=87",
        isFavorite: false
    },
    {
        id: 300,
        title: "Papam Cheythathinalulavam",
        subtitle: "300",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=1",
        isFavorite: false
    },
    {
        id: 301,
        title: "Lokarakshakanameshu",
        subtitle: "301",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=2",
        isFavorite: false
    },
    {
        id: 302,
        title: "Vaikathe Aduthu Va",
        subtitle: "302",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=3",
        isFavorite: false
    },
    {
        id: 303,
        title: "Enthunallor Sakhiyeshu",
        subtitle: "303",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=4",
        isFavorite: false
    },
    {
        id: 304,
        title: "Prarthanayil Nalnerame",
        subtitle: "304",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=7",
        isFavorite: false
    },
    {
        id: 305,
        title: "Vettayalodi Ushnicha",
        subtitle: "305",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=8",
        isFavorite: false
    },
    {
        id: 306,
        title: "Yeshukaiyyil Ma Swairam",
        subtitle: "306",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=11",
        isFavorite: false
    },
    {
        id: 307,
        title: "Prarthippan Padippikkenamenne",
        subtitle: "307",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=12",
        isFavorite: false
    },
    {
        id: 308,
        title: "Nanmakkellam Karanane",
        subtitle: "308",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=15",
        isFavorite: false
    },
    {
        id: 309,
        title: "Daivathinte Puthranmar",
        subtitle: "309",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=17",
        isFavorite: false
    },
    {
        id: 310,
        title: "Paril Ninakku Sakshi",
        subtitle: "310",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=19",
        isFavorite: false
    },
    {
        id: 311,
        title: "Parishuddhar Padunnu Kel",
        subtitle: "311",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=21",
        isFavorite: false
    },
    {
        id: 312,
        title: "Kel! Athmave! Dootharin",
        subtitle: "312",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=23",
        isFavorite: false
    },
    {
        id: 313,
        title: "Bhakthanmar Okke Jagathil",
        subtitle: "313",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=26",
        isFavorite: false
    },
    {
        id: 314,
        title: "Krupayulla Rakshithave",
        subtitle: "314",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=27",
        isFavorite: false
    },
    {
        id: 315,
        title: "Krooshin Poraliyay Nilkka",
        subtitle: "315",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=28",
        isFavorite: false
    },
    {
        id: 316,
        title: "Paithangale Varuvin",
        subtitle: "316",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=29",
        isFavorite: false
    },
    {
        id: 317,
        title: "Yeshu Snehikkunnenne",
        subtitle: "317",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=30",
        isFavorite: false
    },
    {
        id: 318,
        title: "Yeshu Saumyavane",
        subtitle: "318",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=31",
        isFavorite: false
    },
    {
        id: 319,
        title: "Shobhithapattanam",
        subtitle: "319",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=33",
        isFavorite: false
    },
    {
        id: 320,
        title: "Ma Daivame Neeyen Sakhi",
        subtitle: "320",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=34",
        isFavorite: false
    },
    {
        id: 321,
        title: "Yeshu En Rakshakan",
        subtitle: "321",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=36",
        isFavorite: false
    },
    {
        id: 322,
        title: "Swarge Simhasanam Chutti",
        subtitle: "322",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=39",
        isFavorite: false
    },
    {
        id: 323,
        title: "Yeshuvodu Yeshuvodu",
        subtitle: "323",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=41",
        isFavorite: false
    },
    {
        id: 324,
        title: "Christhu Namukkorukkum",
        subtitle: "324",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=43",
        isFavorite: false
    },
    {
        id: 325,
        title: "Yeshu Chollunnu",
        subtitle: "325",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=44",
        isFavorite: false
    },
    {
        id: 326,
        title: "Yeshu Nin Thrippade",
        subtitle: "326",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=46",
        isFavorite: false
    },
    {
        id: 327,
        title: "Karthave Ninte Namathe",
        subtitle: "327",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=48",
        isFavorite: false
    },
    {
        id: 328,
        title: "Karthave Swargathilninnu",
        subtitle: "328",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=49",
        isFavorite: false
    },
    {
        id: 329,
        title: "En Prathijna Karthave",
        subtitle: "329",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=50",
        isFavorite: false
    },
    {
        id: 330,
        title: "Karthave Doothasevitha",
        subtitle: "330",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=53",
        isFavorite: false
    },
    {
        id: 331,
        title: "Yeshu Thante Divyasneham",
        subtitle: "331",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=55",
        isFavorite: false
    },
    {
        id: 332,
        title: "He Dahikkunnor",
        subtitle: "332",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=57",
        isFavorite: false
    },
    {
        id: 333,
        title: "Njanayogyan",
        subtitle: "333",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=58",
        isFavorite: false
    },
    {
        id: 334,
        title: "Swargeeyappame Nee Than",
        subtitle: "334",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=59",
        isFavorite: false
    },
    {
        id: 335,
        title: "En Daivame Nin Meshamel",
        subtitle: "335",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=61",
        isFavorite: false
    },
    {
        id: 336,
        title: "Ponneshuve Jeevanatha",
        subtitle: "336",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=63",
        isFavorite: false
    },
    {
        id: 337,
        title: "Adyavivahanalil",
        subtitle: "337",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=65",
        isFavorite: false
    },
    {
        id: 338,
        title: "Anandichu Ghoshippin",
        subtitle: "338",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=67",
        isFavorite: false
    },
    {
        id: 339,
        title: "Swargamanavalane",
        subtitle: "339",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=68",
        isFavorite: false
    },
    {
        id: 340,
        title: "Krupayulla Thriyekane",
        subtitle: "340",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=70",
        isFavorite: false
    },
    {
        id: 341,
        title: "Imbamodashissukal",
        subtitle: "341",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=71",
        isFavorite: false
    },
    {
        id: 342,
        title: "Ha! Yeshu Athmavaidyane",
        subtitle: "342",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=73",
        isFavorite: false
    },
    {
        id: 343,
        title: "Khedikkenda Athmave",
        subtitle: "343",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=74",
        isFavorite: false
    },
    {
        id: 344,
        title: "Bhayappedayka Nee",
        subtitle: "344",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=76",
        isFavorite: false
    },
    {
        id: 345,
        title: "Dukkhamulla Athmave",
        subtitle: "345",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=78",
        isFavorite: false
    },
    {
        id: 346,
        title: "Akashathin Meethe",
        subtitle: "346",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=80",
        isFavorite: false
    },
    {
        id: 347,
        title: "Yeshu Mathram Sharanam",
        subtitle: "347",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=83",
        isFavorite: false
    },
    {
        id: 348,
        title: "Enne Rakshippan Unnatham Vittu",
        subtitle: "348",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=84",
        isFavorite: false
    },
    {
        id: 349,
        title: "Nithyamay Snehichu",
        subtitle: "349",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns300_349_2a0af3c2.pdf#page=85",
        isFavorite: false
    },
    {
        id: 350,
        title: "Vedanayil Aho!",
        subtitle: "350",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=1",
        isFavorite: false
    },
    {
        id: 351,
        title: "He Mruthyuve, Bhayankarangalin",
        subtitle: "351",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=2",
        isFavorite: false
    },
    {
        id: 352,
        title: "Karthante Koodennum",
        subtitle: "352",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=3",
        isFavorite: false
    },
    {
        id: 353,
        title: "Alpam Nalukoode",
        subtitle: "353",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=5",
        isFavorite: false
    },
    {
        id: 354,
        title: "Christhanmel Chari Than",
        subtitle: "354",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=6",
        isFavorite: false
    },
    {
        id: 355,
        title: "Mumbe Pokunno Bhrathavu",
        subtitle: "355",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=8",
        isFavorite: false
    },
    {
        id: 356,
        title: "Vela Ippol Theernnallo",
        subtitle: "356",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=9",
        isFavorite: false
    },
    {
        id: 357,
        title: "Pakarenam Ninnathmave",
        subtitle: "357",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=12",
        isFavorite: false
    },
    {
        id: 358,
        title: "Adiyil Divyadasare",
        subtitle: "358",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=14",
        isFavorite: false
    },
    {
        id: 359,
        title: "Yahova Ninte Paripalakan",
        subtitle: "359",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=15",
        isFavorite: false
    },
    {
        id: 360,
        title: "Njangal Madhye Vannu Kartha",
        subtitle: "360",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=17",
        isFavorite: false
    },
    {
        id: 361,
        title: "Ashrayikkunnitha Asheervadikka",
        subtitle: "361",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=18",
        isFavorite: false
    },
    {
        id: 362,
        title: "Kanumvare Ini Nam Thammil",
        subtitle: "362",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=19",
        isFavorite: false
    },
    {
        id: 363,
        title: "Christhuvin Snehathil",
        subtitle: "363",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=20",
        isFavorite: false
    },
    {
        id: 364,
        title: "Ee Alayathe Kartha, Nin",
        subtitle: "364",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=22",
        isFavorite: false
    },
    {
        id: 365,
        title: "Karthave Varename",
        subtitle: "365",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=23",
        isFavorite: false
    },
    {
        id: 366,
        title: "Ninnishtam Deva Ayidatte",
        subtitle: "366",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=24",
        isFavorite: false
    },
    {
        id: 367,
        title: "Modal Aradhana Cheyvu",
        subtitle: "367",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=25",
        isFavorite: false
    },
    {
        id: 368,
        title: "Sarvarajya Deshakkarkkay",
        subtitle: "368",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=26",
        isFavorite: false
    },
    {
        id: 369,
        title: "Daivam Nanmaye Cheyyu",
        subtitle: "369",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=28",
        isFavorite: false
    },
    {
        id: 370,
        title: "Snehardranakum Thathane",
        subtitle: "370",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=30",
        isFavorite: false
    },
    {
        id: 371,
        title: "Sthuthichidin Ghoshamarnnu",
        subtitle: "371",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=31",
        isFavorite: false
    },
    {
        id: 372,
        title: "Ennathmakashtarishtangalilellam",
        subtitle: "372",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=34",
        isFavorite: false
    },
    {
        id: 373,
        title: "Avasikka Manuvelane Nee",
        subtitle: "373",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=35",
        isFavorite: false
    },
    {
        id: 374,
        title: "En Jeevanam En Daivame",
        subtitle: "374",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=36",
        isFavorite: false
    },
    {
        id: 375,
        title: "Kunjattin Rakthathilundenikkay",
        subtitle: "375",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=38",
        isFavorite: false
    },
    {
        id: 376,
        title: "Enne Srushtichu Ma Daivam",
        subtitle: "376",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=40",
        isFavorite: false
    },
    {
        id: 377,
        title: "Swargarajaputhrare",
        subtitle: "377",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=42",
        isFavorite: false
    },
    {
        id: 378,
        title: "Pedi Venda Lesham",
        subtitle: "378",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=44",
        isFavorite: false
    },
    {
        id: 379,
        title: "Ninnanthike Njan Parkkatte",
        subtitle: "379",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=46",
        isFavorite: false
    },
    {
        id: 380,
        title: "En Vanajeevitham Ennu Theerum",
        subtitle: "380",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=48",
        isFavorite: false
    },
    {
        id: 381,
        title: "Njanennum En",
        subtitle: "381",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=49",
        isFavorite: false
    },
    {
        id: 382,
        title: "Ashishamariyundakum",
        subtitle: "382",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=52",
        isFavorite: false
    },
    {
        id: 383,
        title: "Ente Idayan Yahova",
        subtitle: "383",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=53",
        isFavorite: false
    },
    {
        id: 384,
        title: "En Rakshithavam Yeshuve",
        subtitle: "384",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=55",
        isFavorite: false
    },
    {
        id: 385,
        title: "Yeshuve, Nin Sneham Imbam",
        subtitle: "385",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=57",
        isFavorite: false
    },
    {
        id: 386,
        title: "Sathyamunthirivalliyam",
        subtitle: "386",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=58",
        isFavorite: false
    },
    {
        id: 387,
        title: "En Athmave Chinthikkuka",
        subtitle: "387",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=60",
        isFavorite: false
    },
    {
        id: 388,
        title: "Rakshakanam Yeshuchristhuvil",
        subtitle: "388",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=63",
        isFavorite: false
    },
    {
        id: 389,
        title: "Ennathmave Daivajanathinu",
        subtitle: "389",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=65",
        isFavorite: false
    },
    {
        id: 390,
        title: "En Nathane Ettucholvan",
        subtitle: "390",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=66",
        isFavorite: false
    },
    {
        id: 391,
        title: "Yerushalem Yerushalem",
        subtitle: "391",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=67",
        isFavorite: false
    },
    {
        id: 392,
        title: "Karthavu Vazhunnu",
        subtitle: "392",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=69",
        isFavorite: false
    },
    {
        id: 393,
        title: "Patha Ariyathore",
        subtitle: "393",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=71",
        isFavorite: false
    },
    {
        id: 394,
        title: "Innolam Ariyathulla",
        subtitle: "394",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=73",
        isFavorite: false
    },
    {
        id: 395,
        title: "Jalashaye Padavonnu",
        subtitle: "395",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=75",
        isFavorite: false
    },
    {
        id: 396,
        title: "Alpamayussum, Khedam",
        subtitle: "396",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=78",
        isFavorite: false
    },
    {
        id: 397,
        title: "Lokashokasagare Nee",
        subtitle: "397",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=80",
        isFavorite: false
    },
    {
        id: 398,
        title: "Swargathatha Agadhamam",
        subtitle: "398",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=82",
        isFavorite: false
    },
    {
        id: 399,
        title: "Kure Varshangal Poy",
        subtitle: "399",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_350_399_8d229479.pdf#page=84",
        isFavorite: false
    },
    {
        id: 400,
        title: "Daivapuramam Seeyone",
        subtitle: "400",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=2",
        isFavorite: false
    },
    {
        id: 401,
        title: "Yeshuveppolundo",
        subtitle: "401",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=4",
        isFavorite: false
    },
    {
        id: 402,
        title: "Venam Ninne Sada",
        subtitle: "402",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=7",
        isFavorite: false
    },
    {
        id: 403,
        title: "Yeshukartha Njangal",
        subtitle: "403",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=8",
        isFavorite: false
    },
    {
        id: 404,
        title: "Krobeem Srapheem Vazhchakale",
        subtitle: "404",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=10",
        isFavorite: false
    },
    {
        id: 405,
        title: "Sarvalokathin Thathane",
        subtitle: "405",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=11",
        isFavorite: false
    },
    {
        id: 406,
        title: "Daivathin Puthranam",
        subtitle: "406",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=14",
        isFavorite: false
    },
    {
        id: 407,
        title: "Neethimanmarin Koodarangalil",
        subtitle: "407",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=15",
        isFavorite: false
    },
    {
        id: 408,
        title: "Ennidayan Sneharajan",
        subtitle: "408",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=16",
        isFavorite: false
    },
    {
        id: 409,
        title: "Ezhappetta Shishuvam",
        subtitle: "409",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=19",
        isFavorite: false
    },
    {
        id: 410,
        title: "Yeshuvin Shabdam Njan Kettu",
        subtitle: "410",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=23",
        isFavorite: false
    },
    {
        id: 411,
        title: "Kelkka Kelkka Kahalam",
        subtitle: "411",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=27",
        isFavorite: false
    },
    {
        id: 412,
        title: "Ellarum Padi Sthuthippin",
        subtitle: "412",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=28",
        isFavorite: false
    },
    {
        id: 413,
        title: "Thatha Sutha Shuddhathma",
        subtitle: "413",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=30",
        isFavorite: false
    },
    {
        id: 414,
        title: "Daivathmave Vannuthuka",
        subtitle: "414",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=33",
        isFavorite: false
    },
    {
        id: 415,
        title: "Athmave, Vannaveshikka",
        subtitle: "415",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=34",
        isFavorite: false
    },
    {
        id: 416,
        title: "Sthuthi Vishuddhannunnathe",
        subtitle: "416",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=35",
        isFavorite: false
    },
    {
        id: 417,
        title: "Modam Bhoomau, Rajan Vannu",
        subtitle: "417",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=37",
        isFavorite: false
    },
    {
        id: 418,
        title: "Varenam Nin Rajyam",
        subtitle: "418",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=38",
        isFavorite: false
    },
    {
        id: 419,
        title: "Entheekkazhcha, Ma Daivame",
        subtitle: "419",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=40",
        isFavorite: false
    },
    {
        id: 420,
        title: "Mudikal Sarpeero",
        subtitle: "420",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=41",
        isFavorite: false
    },
    {
        id: 421,
        title: "Cherum Nam Nadikkakkare",
        subtitle: "421",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=44",
        isFavorite: false
    },
    {
        id: 422,
        title: "Krupapitha, Nin Vedathil",
        subtitle: "422",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=46",
        isFavorite: false
    },
    {
        id: 423,
        title: "Ethra Vankattadichalum",
        subtitle: "423",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=48",
        isFavorite: false
    },
    {
        id: 424,
        title: "Nadithulyam Shanthi Varatten Vazhi",
        subtitle: "424",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=51",
        isFavorite: false
    },
    {
        id: 425,
        title: "Yuddhe Rajamudi Nedan",
        subtitle: "425",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=52",
        isFavorite: false
    },
    {
        id: 426,
        title: "Divyasneham Sreshtathamam",
        subtitle: "426",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=55",
        isFavorite: false
    },
    {
        id: 427,
        title: "Modamode Karthane",
        subtitle: "427",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=58",
        isFavorite: false
    },
    {
        id: 428,
        title: "Ennamilla Krupadanam",
        subtitle: "428",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=60",
        isFavorite: false
    },
    {
        id: 429,
        title: "Davidilum Vanputhran",
        subtitle: "429",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=62",
        isFavorite: false
    },
    {
        id: 430,
        title: "Prathaputhrilojasithothama",
        subtitle: "430",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=64",
        isFavorite: false
    },
    {
        id: 431,
        title: "Prarthana Kel Daivathma",
        subtitle: "431",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=66",
        isFavorite: false
    },
    {
        id: 432,
        title: "Itthejathmakkalkkethrojassu",
        subtitle: "432",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=68",
        isFavorite: false
    },
    {
        id: 433,
        title: "Theerunne Kalam Vegam",
        subtitle: "433",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=71",
        isFavorite: false
    },
    {
        id: 434,
        title: "He Paradeese Swargame",
        subtitle: "434",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=69",
        isFavorite: false
    },
    {
        id: 435,
        title: "Karthan Kalpicha Nalithu",
        subtitle: "435",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=76",
        isFavorite: false
    },
    {
        id: 436,
        title: "Kalvarikrooshil Thatha",
        subtitle: "436",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=78",
        isFavorite: false
    },
    {
        id: 437,
        title: "Isrel Natha, Meyikkenne",
        subtitle: "437",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=81",
        isFavorite: false
    },
    {
        id: 438,
        title: "Nin Meshakkeezhappakshanangal",
        subtitle: "438",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=82",
        isFavorite: false
    },
    {
        id: 439,
        title: "Daivasthuthikku Nenjam Tha",
        subtitle: "439",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=84",
        isFavorite: false
    },
    {
        id: 440,
        title: "Meypan! Polen Karthan",
        subtitle: "440",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=86",
        isFavorite: false
    },
    {
        id: 441,
        title: "Christhanamam Ettukol",
        subtitle: "441",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=88",
        isFavorite: false
    },
    {
        id: 442,
        title: "Yeshunatha Poornasukham",
        subtitle: "442",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=89",
        isFavorite: false
    },
    {
        id: 443,
        title: "Kashtangal Theevramakilum",
        subtitle: "443",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=90",
        isFavorite: false
    },
    {
        id: 444,
        title: "Vyatha Thingi Krupadware",
        subtitle: "444",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=91",
        isFavorite: false
    },
    {
        id: 445,
        title: "Mithram Kanden Yeshuvil",
        subtitle: "445",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=92",
        isFavorite: false
    },
    {
        id: 446,
        title: "Kannal Nin Shobhakaram",
        subtitle: "446",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=94",
        isFavorite: false
    },
    {
        id: 447,
        title: "Swargasoudhangalkken Dayam",
        subtitle: "447",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=96",
        isFavorite: false
    },
    {
        id: 448,
        title: "Immayalokam Neengi",
        subtitle: "448",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=98",
        isFavorite: false
    },
    {
        id: 449,
        title: "Yeshuve Njan Sthuthikkum",
        subtitle: "449",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_400_449_ad2609e9.pdf#page=99",
        isFavorite: false
    },
    {
        id: 450,
        title: "Nin Krupa Sarvam Daivame",
        subtitle: "450",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=1",
        isFavorite: false
    },
    {
        id: 451,
        title: "Koorirule Pedikka Njan",
        subtitle: "451",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=3",
        isFavorite: false
    },
    {
        id: 452,
        title: "Khedashanka Ravilathre",
        subtitle: "452",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=5",
        isFavorite: false
    },
    {
        id: 453,
        title: "Bhakthathmakkalkkum Swargeeya",
        subtitle: "453",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=7",
        isFavorite: false
    },
    {
        id: 454,
        title: "Papi Va Nirbhagyapapi",
        subtitle: "454",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=9",
        isFavorite: false
    },
    {
        id: 455,
        title: "Nithyathayil Nee Engu Pom",
        subtitle: "455",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=10",
        isFavorite: false
    },
    {
        id: 456,
        title: "Yeshu Cherkkum Papiye",
        subtitle: "456",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=12",
        isFavorite: false
    },
    {
        id: 457,
        title: "Kattalachu Bhayannu Njan",
        subtitle: "457",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=14",
        isFavorite: false
    },
    {
        id: 458,
        title: "Ethra Shubham Divasantham",
        subtitle: "458",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=16",
        isFavorite: false
    },
    {
        id: 459,
        title: "Vishtapam, Bhoomi, Azhi",
        subtitle: "459",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=17",
        isFavorite: false
    },
    {
        id: 460,
        title: "Yeshu Snehipporkkanandam",
        subtitle: "460",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=19",
        isFavorite: false
    },
    {
        id: 461,
        title: "Nin Dayakalpanapole",
        subtitle: "461",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=21",
        isFavorite: false
    },
    {
        id: 462,
        title: "Inpame Nin Prakaram",
        subtitle: "462",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=23",
        isFavorite: false
    },
    {
        id: 463,
        title: "Kartha Swarprabhasanastha",
        subtitle: "463",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=24",
        isFavorite: false
    },
    {
        id: 464,
        title: "Bhoomiyin Bhangikkayum",
        subtitle: "464",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=27",
        isFavorite: false
    },
    {
        id: 465,
        title: "Swargam, Bhoomi, Azhi Natha",
        subtitle: "465",
        category: "hymns",
        pdfPath: "public/assets/aistudio/Hymns_450_465_435689a0.pdf#page=31",
        isFavorite: false
    }
];

// Function to get songs data
function getSongsData() {
    return SONGS_DATA;
}

// Function to add new song (for future admin functionality)
function addSong(songData) {
    const newId = Math.max(...SONGS_DATA.map(s => s.id)) + 1;
    const newSong = {
        id: newId,
        ...songData,
        isFavorite: false
    };
    SONGS_DATA.push(newSong);
    return newSong;
}

// Function to update song (for future admin functionality)
function updateSong(id, updates) {
    const songIndex = SONGS_DATA.findIndex(s => s.id === id);
    if (songIndex !== -1) {
        SONGS_DATA[songIndex] = { ...SONGS_DATA[songIndex], ...updates };
        return SONGS_DATA[songIndex];
    }
    return null;
}

// Function to remove song (for future admin functionality)
function removeSong(id) {
    const songIndex = SONGS_DATA.findIndex(s => s.id === id);
    if (songIndex !== -1) {
        const removedSong = SONGS_DATA.splice(songIndex, 1)[0];
        return removedSong;
    }
    return null;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getSongsData,
        addSong,
        updateSong,
        removeSong,
        SONGS_DATA
    };
}
