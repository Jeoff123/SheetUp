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
        pdfPath: "pdfs/hymns/h54.pdf",
        isFavorite: false
    }
    ,
    {
        id: 55,
        title: "Goshale Jathanayone",
        subtitle: "55",
        category: "hymns",
        pdfPath: "pdfs/hymns/h55.pdf",
        isFavorite: false
    }
    ,
    {
        id: 56,
        title: "Padin Embageetham",
        subtitle: "56",
        category: "hymns",
        pdfPath: "pdfs/hymns/h56.pdf",
        isFavorite: false
    }
    ,
    {
        id: 57,
        title: "Christhavare Vandhanekunarin",
        subtitle: "57",
        category: "hymns",
        pdfPath: "pdfs/hymns/h57.pdf",
        isFavorite: false
    }
    ,
    {
        id: 58,
        title: "Adyandamillatha Nadhan",
        subtitle: "58",
        category: "hymns",
        pdfPath: "pdfs/hymns/h58.pdf",
        isFavorite: false
    }
    ,
    {
        id: 59,
        title: "Doorekanum Vellideepam",
        subtitle: "59",
        category: "hymns",
        pdfPath: "pdfs/hymns/h59.pdf",
        isFavorite: false
    }
    ,
    {
        id: 60,
        title: "Aatidayer Rathrikale",
        subtitle: "60",
        category: "hymns",
        pdfPath: "pdfs/hymns/h60.pdf",
        isFavorite: false
    }
    ,
    {
        id: 61,
        title: "Innum Theerum Varshathil",
        subtitle: "61",
        category: "hymns",
        pdfPath: "pdfs/hymns/h61.pdf",
        isFavorite: false
    }
    ,
    {
        id: 62,
        title: "Orandu Koode Kazhinju",
        subtitle: "62",
        category: "hymns",
        pdfPath: "pdfs/hymns/h62.pdf",
        isFavorite: false
    }
    ,
    {
        id: 63,
        title: "Anadyanam Daivame",
        subtitle: "63",
        category: "hymns",
        pdfPath: "pdfs/hymns/h63.pdf",
        isFavorite: false
    }
    ,
    {
        id: 64,
        title: "Puthuvalsharathin",
        subtitle: "64",
        category: "hymns",
        pdfPath: "pdfs/hymns/h64.pdf",
        isFavorite: false
    }
    ,
    {
        id: 65,
        title: "Daivame Ee Andine",
        subtitle: "65",
        category: "hymns",
        pdfPath: "pdfs/hymns/h65.pdf",
        isFavorite: false
    }
    ,
    {
        id: 66,
        title: "Rakshithavin Rakthamadyam",
        subtitle: "66",
        category: "hymns",
        pdfPath: "pdfs/hymns/h66.pdf",
        isFavorite: false
    }
    ,
    {
        id: 67,
        title: "Raksha Nalkum Namathinayi",
        subtitle: "67",
        category: "hymns",
        pdfPath: "pdfs/hymns/h67.pdf",
        isFavorite: false
    }
    ,
    {
        id: 68,
        title: "Yeshu Thante Ganagalku",
        subtitle: "68",
        category: "hymns",
        pdfPath: "pdfs/hymns/h68.pdf",
        isFavorite: false
    }
    ,
    {
        id: 69,
        title: "Unathathil Mahathyam",
        subtitle: "69",
        category: "hymns",
        pdfPath: "pdfs/hymns/h69.pdf",
        isFavorite: false
    }
    ,
    {
        id: 70,
        title: "Param Andandathone",
        subtitle: "70",
        category: "hymns",
        pdfPath: "pdfs/hymns/h70.pdf",
        isFavorite: false
    }
    ,
    {
        id: 71,
        title: "Utharahimadrikal",
        subtitle: "71",
        category: "hymns",
        pdfPath: "pdfs/hymns/h71.pdf",
        isFavorite: false
    }
    ,
    {
        id: 72,
        title: "Boovil Engum",
        subtitle: "72",
        category: "hymns",
        pdfPath: "pdfs/hymns/h72.pdf",
        isFavorite: false
    }
    ,
    {
        id: 73,
        title: "Nashapapikale Rakshipan",
        subtitle: "73",
        category: "hymns",
        pdfPath: "pdfs/hymns/h73.pdf",
        isFavorite: false
    }
    ,
    {
        id: 74,
        title: "Nalkuka Daivame",
        subtitle: "74",
        category: "hymns",
        pdfPath: "pdfs/hymns/h74.pdf",
        isFavorite: false
    }
    ,
    {
        id: 75,
        title: "Adithyan Udicheedunnu",
        subtitle: "75",
        category: "hymns",
        pdfPath: "pdfs/hymns/h75.pdf",
        isFavorite: false
    }
    ,
    {
        id: 76,
        title: "Enn Nimitham Pokuka",
        subtitle: "76",
        category: "hymns",
        pdfPath: "pdfs/hymns/h76.pdf",
        isFavorite: false
    }
    ,
    {
        id: 77,
        title: "Lokare Rakshipathinu",
        subtitle: "77",
        category: "hymns",
        pdfPath: "pdfs/hymns/h77.pdf",
        isFavorite: false
    }
    ,
    {
        id: 78,
        title: "Nin Swanthanamathinu",
        subtitle: "78",
        category: "hymns",
        pdfPath: "pdfs/hymns/h78.pdf",
        isFavorite: false
    }
    ,
    {
        id: 79,
        title: "Agnjanam Lokathe",
        subtitle: "79",
        category: "hymns",
        pdfPath: "pdfs/hymns/h79.pdf",
        isFavorite: false
    }
    ,
    {
        id: 80,
        title: "Seeyon Rajan Geyaliyaye",
        subtitle: "80",
        category: "hymns",
        pdfPath: "pdfs/hymns/h80.pdf",
        isFavorite: false
    }
    ,
    {
        id: 81,
        title: "Karthave Enne Kopamayi",
        subtitle: "81",
        category: "hymns",
        pdfPath: "pdfs/hymns/h81.pdf",
        isFavorite: false
    }
    ,
    {
        id: 82,
        title: "Annyanaya Enne Yeshu",
        subtitle: "82",
        category: "hymns",
        pdfPath: "pdfs/hymns/h82.pdf",
        isFavorite: false
    }
    ,
    {
        id: 83,
        title: "Yenikayi Cheenthi Nin Raktham",
        subtitle: "83",
        category: "hymns",
        pdfPath: "pdfs/hymns/h83.pdf",
        isFavorite: false
    }
    ,
    {
        id: 84,
        title: "Pilarnoru Paraye",
        subtitle: "84",
        category: "hymns",
        pdfPath: "pdfs/hymns/h84.pdf",
        isFavorite: false
    }
    ,
    {
        id: 85,
        title: "Pisahcu Gadam Lokavum",
        subtitle: "85",
        category: "hymns",
        pdfPath: "pdfs/hymns/h85.pdf",
        isFavorite: false
    }
    ,
    {
        id: 86,
        title: "Yeshu Enn Athmasache",
        subtitle: "86",
        category: "hymns",
        pdfPath: "pdfs/hymns/h86.pdf",
        isFavorite: false
    }
    ,
    {
        id: 87,
        title: "Swargasthapithave",
        subtitle: "87",
        category: "hymns",
        pdfPath: "pdfs/hymns/h87.pdf",
        isFavorite: false
    }
    ,
    {
        id: 88,
        title: "Veshudadaivakalpana",
        subtitle: "88",
        category: "hymns",
        pdfPath: "pdfs/hymns/h88.pdf",
        isFavorite: false
    }
    ,
    {
        id: 89,
        title: "Nee Sheenicho Nee Valanjo",
        subtitle: "89",
        category: "hymns",
        pdfPath: "pdfs/hymns/h89.pdf",
        isFavorite: false
    }
    ,
    {
        id: 90,
        title: "Daivame Mahapapiyam",
        subtitle: "90",
        category: "hymns",
        pdfPath: "pdfs/hymns/h90.pdf",
        isFavorite: false
    }
    ,
    {
        id: 91,
        title: "Takarna Hridayathingal",
        subtitle: "91",
        category: "hymns",
        pdfPath: "pdfs/hymns/h91.pdf",
        isFavorite: false
    }
    ,
    {
        id: 92,
        title: "Papapashathal Badhan",
        subtitle: "92",
        category: "hymns",
        pdfPath: "pdfs/hymns/h92.pdf",
        isFavorite: false
    }
    ,
    {
        id: 93,
        title: "Njan Varunu Krooshingal",
        subtitle: "93",
        category: "hymns",
        pdfPath: "pdfs/hymns/h93.pdf",
        isFavorite: false
    }
    ,
    {
        id: 94,
        title: "Kaderiyadu Njan",
        subtitle: "94",
        category: "hymns",
        pdfPath: "pdfs/hymns/h94.pdf",
        isFavorite: false
    }
    ,
    {
        id: 95,
        title: "Yeshu Kartha Karayunnen",
        subtitle: "95",
        category: "hymns",
        pdfPath: "pdfs/hymns/h95.pdf",
        isFavorite: false
    }
    ,
    {
        id: 96,
        title: "Enn Rakshaka Marakale",
        subtitle: "96",
        category: "hymns",
        pdfPath: "pdfs/hymns/h96.pdf",
        isFavorite: false
    }
    ,
    {
        id: 97,
        title: "Deenayalo Daivame",
        subtitle: "97",
        category: "hymns",
        pdfPath: "pdfs/hymns/h97.pdf",
        isFavorite: false
    }
    ,
    {
        id: 98,
        title: "Shamipan Nilathin Daham",
        subtitle: "98",
        category: "hymns",
        pdfPath: "pdfs/hymns/h98.pdf",
        isFavorite: false
    }
    ,
    {
        id: 99,
        title: "Lokarakshakaranakum",
        subtitle: "99",
        category: "hymns",
        pdfPath: "pdfs/hymns/h99.pdf",
        isFavorite: false
    }
    ,
    {
        id: 100,
        title: "Seeyonileku Yeshu",
        subtitle: "100",
        category: "hymns",
        pdfPath: "pdfs/hymns/h100.pdf",
        isFavorite: false
    }
    ,
    {
        id: 101,
        title: "Papikeka Ashayam",
        subtitle: "101",
        category: "hymns",
        pdfPath: "pdfs/hymns/h101.pdf",
        isFavorite: false
    }
    ,
    {
        id: 102,
        title: "Manam Mahathvam Sthothram",
        subtitle: "102",
        category: "hymns",
        pdfPath: "pdfs/hymns/h102.pdf",
        isFavorite: false
    }
    ,
    {
        id: 103,
        title: "Odikoodin Yeshuvodu",
        subtitle: "103",
        category: "hymns",
        pdfPath: "pdfs/hymns/h103.pdf",
        isFavorite: false
    }
    ,
    {
        id: 104,
        title: "Gathshamane Chennu",
        subtitle: "104",
        category: "hymns",
        pdfPath: "pdfs/hymns/h104.pdf",
        isFavorite: false
    }
    ,
    {
        id: 105,
        title: "Seeyonin Kumari Nee",
        subtitle: "105",
        category: "hymns",
        pdfPath: "pdfs/hymns/h105.pdf",
        isFavorite: false
    }
    ,
    {
        id: 106,
        title: "Namude Karthavam Yeshu",
        subtitle: "106",
        category: "hymns",
        pdfPath: "pdfs/hymns/h106.pdf",
        isFavorite: false
    }
    ,
    {
        id: 107,
        title: "Kalvarimel Maricheshu",
        subtitle: "107",
        category: "hymns",
        pdfPath: "pdfs/hymns/h107.pdf",
        isFavorite: false
    }
    ,
    {
        id: 108,
        title: "Mahathwaprabhu Maricha",
        subtitle: "108",
        category: "hymns",
        pdfPath: "pdfs/hymns/h108.pdf",
        isFavorite: false
    }
    ,
    {
        id: 109,
        title: "Kalvarimudi Muzhangum",
        subtitle: "109",
        category: "hymns",
        pdfPath: "pdfs/hymns/h109.pdf",
        isFavorite: false
    },
    {
        id: 110,
        title: "Daivakunjaditha",
        subtitle: "110",
        category: "hymns",
        pdfPath: "pdfs/hymns/h110.pdf",
        isFavorite: false
    },
    {
        id: 111,
        title: "En Papabharam Chumannu",
        subtitle: "111",
        category: "hymns",
        pdfPath: "pdfs/hymns/h111.pdf",
        isFavorite: false
    },
    {
        id: 112,
        title: "Yeshu Yeshu Rakshithave",
        subtitle: "112",
        category: "hymns",
        pdfPath: "pdfs/hymns/h112.pdf",
        isFavorite: false
    },
    {
        id: 113,
        title: "Snehamameshu Kroosheri",
        subtitle: "113",
        category: "hymns",
        pdfPath: "pdfs/hymns/h113.pdf",
        isFavorite: false
    },
    {
        id: 114,
        title: "Than Anki Charthiyum",
        subtitle: "114",
        category: "hymns",
        pdfPath: "pdfs/hymns/h114.pdf",
        isFavorite: false
    },
    {
        id: 115,
        title: "Kalvariyolavum",
        subtitle: "115",
        category: "hymns",
        pdfPath: "pdfs/hymns/h115.pdf",
        isFavorite: false
    },
    {
        id: 116,
        title: "Krooshodu Pokunna",
        subtitle: "116",
        category: "hymns",
        pdfPath: "pdfs/hymns/h116.pdf",
        isFavorite: false
    },
    {
        id: 117,
        title: "En Snehamoolam Njan",
        subtitle: "117",
        category: "hymns",
        pdfPath: "pdfs/hymns/h117.pdf",
        isFavorite: false
    },
    {
        id: 118,
        title: "En Athmatharake",
        subtitle: "118",
        category: "hymns",
        pdfPath: "pdfs/hymns/h118.pdf",
        isFavorite: false
    },
    {
        id: 119,
        title: "Marvilengal Namamenthi",
        subtitle: "119",
        category: "hymns",
        pdfPath: "pdfs/hymns/h119.pdf",
        isFavorite: false
    },
    {
        id: 120,
        title: "Christhuyeshu Evide?",
        subtitle: "120",
        category: "hymns",
        pdfPath: "pdfs/hymns/h120.pdf",
        isFavorite: false
    },
    {
        id: 121,
        title: "Shankayenye Ravile",
        subtitle: "121",
        category: "hymns",
        pdfPath: "pdfs/hymns/h121.pdf",
        isFavorite: false
    },
    {
        id: 122,
        title: "Christhu Veendum Jeevichu",
        subtitle: "122",
        category: "hymns",
        pdfPath: "pdfs/hymns/h122.pdf",
        isFavorite: false
    },
    {
        id: 123,
        title: "Yeshunathan Uyirthu",
        subtitle: "123",
        category: "hymns",
        pdfPath: "pdfs/hymns/h123.pdf",
        isFavorite: false
    },
    {
        id: 124,
        title: "Daivathin Kunjadu",
        subtitle: "124",
        category: "hymns",
        pdfPath: "pdfs/hymns/h124.pdf",
        isFavorite: false
    },
    {
        id: 125,
        title: "Prethakkallaraye",
        subtitle: "125",
        category: "hymns",
        pdfPath: "pdfs/hymns/h125.pdf",
        isFavorite: false
    },
    {
        id: 126,
        title: "Halleluyya Uyirtheshu",
        subtitle: "126",
        category: "hymns",
        pdfPath: "pdfs/hymns/h126.pdf",
        isFavorite: false
    },
    {
        id: 127,
        title: "Kalashichu Kathorapor",
        subtitle: "127",
        category: "hymns",
        pdfPath: "pdfs/hymns/h127.pdf",
        isFavorite: false
    },
    {
        id: 128,
        title: "Yehova Swasthanaline",
        subtitle: "128",
        category: "hymns",
        pdfPath: "pdfs/hymns/h128.pdf",
        isFavorite: false
    },
    {
        id: 129,
        title: "Karthrunalakum Shabatha",
        subtitle: "129",
        category: "hymns",
        pdfPath: "pdfs/hymns/h129.pdf",
        isFavorite: false
    },
    {
        id: 130,
        title: "Shabatha Ennathmavinnu",
        subtitle: "130",
        category: "hymns",
        pdfPath: "pdfs/hymns/h130.pdf",
        isFavorite: false
    },
    {
        id: 131,
        title: "Halleluyya! Swargashobha",
        subtitle: "131",
        category: "hymns",
        pdfPath: "pdfs/hymns/h131.pdf",
        isFavorite: false
    },
    {
        id: 132,
        title: "Modamathum Vishranthi",
        subtitle: "132",
        category: "hymns",
        pdfPath: "pdfs/hymns/h132.pdf",
        isFavorite: false
    },
    {
        id: 133,
        title: "Anpolum Yeshudevane",
        subtitle: "133",
        category: "hymns",
        pdfPath: "pdfs/hymns/h133.pdf",
        isFavorite: false
    },
    {
        id: 134,
        title: "Nin Krupayale Daivame",
        subtitle: "134",
        category: "hymns",
        pdfPath: "pdfs/hymns/h134.pdf",
        isFavorite: false
    },
    {
        id: 135,
        title: "Karthave Ninte Alayam",
        subtitle: "135",
        category: "hymns",
        pdfPath: "pdfs/hymns/h135.pdf",
        isFavorite: false
    },
    {
        id: 136,
        title: "Karthavinnalayam",
        subtitle: "136",
        category: "hymns",
        pdfPath: "pdfs/hymns/h136.pdf",
        isFavorite: false
    },
    {
        id: 137,
        title: "Yehovethanne Vandikka",
        subtitle: "137",
        category: "hymns",
        pdfPath: "pdfs/hymns/h137.pdf",
        isFavorite: false
    },
    {
        id: 138,
        title: "Rando Munnoper Ekamay",
        subtitle: "138",
        category: "hymns",
        pdfPath: "pdfs/hymns/h138.pdf",
        isFavorite: false
    },
    {
        id: 139,
        title: "Christhumoolam Nam Prarthichal",
        subtitle: "139",
        category: "hymns",
        pdfPath: "pdfs/hymns/h139.pdf",
        isFavorite: false
    },
    {
        id: 140,
        title: "Nithyanampithave",
        subtitle: "140",
        category: "hymns",
        pdfPath: "pdfs/hymns/h140.pdf",
        isFavorite: false
    },
    {
        id: 141,
        title: "Bhoovasikal Sarvarume",
        subtitle: "141",
        category: "hymns",
        pdfPath: "pdfs/hymns/h141.pdf",
        isFavorite: false
    },
    {
        id: 142,
        title: "Prarthana Kelkkunnavane",
        subtitle: "142",
        category: "hymns",
        pdfPath: "pdfs/hymns/h142.pdf",
        isFavorite: false
    },
    {
        id: 143,
        title: "Seeyone Thurakkenikkay",
        subtitle: "143",
        category: "hymns",
        pdfPath: "pdfs/hymns/h143.pdf",
        isFavorite: false
    },
    {
        id: 144,
        title: "Karerippoyen Rakshakan",
        subtitle: "144",
        category: "hymns",
        pdfPath: "pdfs/hymns/h144.pdf",
        isFavorite: false
    },
    {
        id: 145,
        title: "Mahathwadaivadoothare",
        subtitle: "145",
        category: "hymns",
        pdfPath: "pdfs/hymns/h145.pdf",
        isFavorite: false
    },
    {
        id: 146,
        title: "Swarge Praveshicha Kartha",
        subtitle: "146",
        category: "hymns",
        pdfPath: "pdfs/hymns/h146.pdf",
        isFavorite: false
    },
    {
        id: 147,
        title: "Thazhe Sabha Melil Sainyam",
        subtitle: "147",
        category: "hymns",
        pdfPath: "pdfs/hymns/h147.pdf",
        isFavorite: false
    },
    {
        id: 148,
        title: "Bahumanam Mahathwam",
        subtitle: "148",
        category: "hymns",
        pdfPath: "pdfs/hymns/h148.pdf",
        isFavorite: false
    },
    {
        id: 149,
        title: "Swargayerushalem",
        subtitle: "149",
        category: "hymns",
        pdfPath: "pdfs/hymns/h149.pdf",
        isFavorite: false
    },
    {
        id: 150,
        title: "Rathriyilla Swarge",
        subtitle: "150",
        category: "hymns",
        pdfPath: "pdfs/hymns/h150.pdf",
        isFavorite: false
    },
    {
        id: 151,
        title: "Yerushalem En Bhavanam",
        subtitle: "151",
        category: "hymns",
        pdfPath: "pdfs/hymns/h151.pdf",
        isFavorite: false
    },
    {
        id: 152,
        title: "Ivide Nam Dukkhichu",
        subtitle: "152",
        category: "hymns",
        pdfPath: "pdfs/hymns/h152.pdf",
        isFavorite: false
    },
    {
        id: 153,
        title: "Santhoshakireedam Enikkayundu",
        subtitle: "153",
        category: "hymns",
        pdfPath: "pdfs/hymns/h153.pdf",
        isFavorite: false
    },
    {
        id: 154,
        title: "En Bharathapangal Neengidumpol",
        subtitle: "154",
        category: "hymns",
        pdfPath: "pdfs/hymns/h154.pdf",
        isFavorite: false
    },
    {
        id: 155,
        title: "Mrithyuvillaho Swarpure",
        subtitle: "155",
        category: "hymns",
        pdfPath: "pdfs/hymns/h155.pdf",
        isFavorite: false
    },
    {
        id: 156,
        title: "Karthave En Anthyanalil",
        subtitle: "156",
        category: "hymns",
        pdfPath: "pdfs/hymns/h156.pdf",
        isFavorite: false
    },
    {
        id: 157,
        title: "Shobhayerum Nadonnundathu",
        subtitle: "157",
        category: "hymns",
        pdfPath: "pdfs/hymns/h157.pdf",
        isFavorite: false
    },
    {
        id: 158,
        title: "O Chinthikka Melmandiram",
        subtitle: "158",
        category: "hymns",
        pdfPath: "pdfs/hymns/h158.pdf",
        isFavorite: false
    },
    {
        id: 159,
        title: "Ee Lokathil Nam",
        subtitle: "159",
        category: "hymns",
        pdfPath: "pdfs/hymns/h159.pdf",
        isFavorite: false
    },
    {
        id: 160,
        title: "En Athmave Kelkka Nee",
        subtitle: "160",
        category: "hymns",
        pdfPath: "pdfs/hymns/h160.pdf",
        isFavorite: false
    },
    {
        id: 161,
        title: "Nalbhagyarajyam Kan",
        subtitle: "161",
        category: "hymns",
        pdfPath: "pdfs/hymns/h161.pdf",
        isFavorite: false
    },
    {
        id: 162,
        title: "Bhagyarajyamonnundathil",
        subtitle: "162",
        category: "hymns",
        pdfPath: "pdfs/hymns/h162.pdf",
        isFavorite: false
    },
    {
        id: 163,
        title: "Nithyaveedonnundathu",
        subtitle: "163",
        category: "hymns",
        pdfPath: "pdfs/hymns/h163.pdf",
        isFavorite: false
    },
    {
        id: 164,
        title: "Shuddhathmaveyenne",
        subtitle: "164",
        category: "hymns",
        pdfPath: "pdfs/hymns/h164.pdf",
        isFavorite: false
    },
    {
        id: 165,
        title: "Ashwasapradane",
        subtitle: "165",
        category: "hymns",
        pdfPath: "pdfs/hymns/h165.pdf",
        isFavorite: false
    },
    {
        id: 166,
        title: "Srashtavakunnorathmave",
        subtitle: "166",
        category: "hymns",
        pdfPath: "pdfs/hymns/h166.pdf",
        isFavorite: false
    },
    {
        id: 167,
        title: "Athmavakunna Daivame",
        subtitle: "167",
        category: "hymns",
        pdfPath: "pdfs/hymns/h167.pdf",
        isFavorite: false
    },
    {
        id: 168,
        title: "Rakshakan Yathra Chollum Mun",
        subtitle: "168",
        category: "hymns",
        pdfPath: "pdfs/hymns/h168.pdf",
        isFavorite: false
    },
    {
        id: 169,
        title: "Parishuddhathmave Ninnal",
        subtitle: "169",
        category: "hymns",
        pdfPath: "pdfs/hymns/h169.pdf",
        isFavorite: false
    },
    {
        id: 170,
        title: "Athmave Vannu Njangale",
        subtitle: "170",
        category: "hymns",
        pdfPath: "pdfs/hymns/h170.pdf",
        isFavorite: false
    },
    {
        id: 171,
        title: "Shuddha Shuddha Kartha Deva",
        subtitle: "171",
        category: "hymns",
        pdfPath: "pdfs/hymns/h171.pdf",
        isFavorite: false
    },
    {
        id: 172,
        title: "Swargeeyapravam Athmave",
        subtitle: "172",
        category: "hymns",
        pdfPath: "pdfs/hymns/h172.pdf",
        isFavorite: false
    },
    {
        id: 173,
        title: "Shuddha Shuddha Shuddha",
        subtitle: "173",
        category: "hymns",
        pdfPath: "pdfs/hymns/h173.pdf",
        isFavorite: false
    },
    {
        id: 174,
        title: "Pithave Sneham Njangalil",
        subtitle: "174",
        category: "hymns",
        pdfPath: "pdfs/hymns/h174.pdf",
        isFavorite: false
    },
    {
        id: 175,
        title: "Pithave Ninte Shakthiyum",
        subtitle: "175",
        category: "hymns",
        pdfPath: "pdfs/hymns/h175.pdf",
        isFavorite: false
    },
    {
        id: 176,
        title: "Mahathwam Athyunnathannu",
        subtitle: "176",
        category: "hymns",
        pdfPath: "pdfs/hymns/h176.pdf",
        isFavorite: false
    },
    {
        id: 177,
        title: "Karthave Nee Innerathil",
        subtitle: "177",
        category: "hymns",
        pdfPath: "pdfs/hymns/h177.pdf",
        isFavorite: false
    },
    {
        id: 178,
        title: "Karthave Nee Innerathil",
        subtitle: "178",
        category: "hymns",
        pdfPath: "pdfs/hymns/h178.pdf",
        isFavorite: false
    },
    {
        id: 179,
        title: "Ma Parishuddhathmavinal",
        subtitle: "179",
        category: "hymns",
        pdfPath: "pdfs/hymns/h179.pdf",
        isFavorite: false
    },
    {
        id: 180,
        title: "Daivame Nin Snehathode",
        subtitle: "180",
        category: "hymns",
        pdfPath: "pdfs/hymns/h180.pdf",
        isFavorite: false
    },
    {
        id: 181,
        title: "Karthave Ninte Vachanam",
        subtitle: "181",
        category: "hymns",
        pdfPath: "pdfs/hymns/h181.pdf",
        isFavorite: false
    },
    {
        id: 182,
        title: "Daivame Thiruvachanam",
        subtitle: "182",
        category: "hymns",
        pdfPath: "pdfs/hymns/h182.pdf",
        isFavorite: false
    },
    {
        id: 183,
        title: "Christhuvinte Suvishesham",
        subtitle: "183",
        category: "hymns",
        pdfPath: "pdfs/hymns/h183.pdf",
        isFavorite: false
    },
    {
        id: 184,
        title: "Daivathinte Suvishesham",
        subtitle: "184",
        category: "hymns",
        pdfPath: "pdfs/hymns/h184.pdf",
        isFavorite: false
    },
    {
        id: 185,
        title: "Daivame Vishuddhamam",
        subtitle: "185",
        category: "hymns",
        pdfPath: "pdfs/hymns/h185.pdf",
        isFavorite: false
    },
    {
        id: 186,
        title: "Yeshuvin Thiruppadathil",
        subtitle: "186",
        category: "hymns",
        pdfPath: "pdfs/hymns/h186.pdf",
        isFavorite: false
    },
    {
        id: 187,
        title: "Shuddhadivyagranthame",
        subtitle: "187",
        category: "hymns",
        pdfPath: "pdfs/hymns/h187.pdf",
        isFavorite: false
    },
    {
        id: 188,
        title: "Ponvellikalekkal Ettam",
        subtitle: "188",
        category: "hymns",
        pdfPath: "pdfs/hymns/h188.pdf",
        isFavorite: false
    },
    {
        id: 189,
        title: "Nin Vedam En Kalinnu",
        subtitle: "189",
        category: "hymns",
        pdfPath: "pdfs/hymns/h189.pdf",
        isFavorite: false
    },
    {
        id: 190,
        title: "Vazhthappettayeshuve",
        subtitle: "190",
        category: "hymns",
        pdfPath: "pdfs/hymns/h190.pdf",
        isFavorite: false
    },
    {
        id: 191,
        title: "Daivame Nin Arivale",
        subtitle: "191",
        category: "hymns",
        pdfPath: "pdfs/hymns/h191.pdf",
        isFavorite: false
    },
    {
        id: 192,
        title: "Bhoolokamam Vanantharathiloode",
        subtitle: "192",
        category: "hymns",
        pdfPath: "pdfs/hymns/h192.pdf",
        isFavorite: false
    },
    {
        id: 193,
        title: "Daivathin Paithale Ninte",
        subtitle: "193",
        category: "hymns",
        pdfPath: "pdfs/hymns/h193.pdf",
        isFavorite: false
    },
    {
        id: 194,
        title: "Athimahathay Vila Eriya",
        subtitle: "194",
        category: "hymns",
        pdfPath: "pdfs/hymns/h194.pdf",
        isFavorite: false
    },
    {
        id: 195,
        title: "Athmavilninnu Janicha",
        subtitle: "195",
        category: "hymns",
        pdfPath: "pdfs/hymns/h195.pdf",
        isFavorite: false
    },
    {
        id: 196,
        title: "Yeshunatha Nin Mukham",
        subtitle: "196",
        category: "hymns",
        pdfPath: "pdfs/hymns/h196.pdf",
        isFavorite: false
    },
    {
        id: 197,
        title: "Sathyavanam Daivathinte",
        subtitle: "197",
        category: "hymns",
        pdfPath: "pdfs/hymns/h197.pdf",
        isFavorite: false
    },
    {
        id: 198,
        title: "Onnum Bhayappedenda",
        subtitle: "198",
        category: "hymns",
        pdfPath: "pdfs/hymns/h198.pdf",
        isFavorite: false
    },
    {
        id: 199,
        title: "En Asha Yeshuvil Thanne",
        subtitle: "199",
        category: "hymns",
        pdfPath: "pdfs/hymns/h199.pdf",
        isFavorite: false
    },
    {
        id: 200,
        title: "Ninnoden Daivame",
        subtitle: "200",
        category: "hymns",
        pdfPath: "pdfs/hymns/h200.pdf",
        isFavorite: false
    },
    {
        id: 201,
        title: "Daivam Than Marmamoronnum",
        subtitle: "201",
        category: "hymns",
        pdfPath: "pdfs/hymns/h201.pdf",
        isFavorite: false
    },
    {
        id: 202,
        title: "Christhuvinte Danam",
        subtitle: "202",
        category: "hymns",
        pdfPath: "pdfs/hymns/h202.pdf",
        isFavorite: false
    },
    {
        id: 203,
        title: "Yehova Ente Idayan",
        subtitle: "203",
        category: "hymns",
        pdfPath: "pdfs/hymns/h203.pdf",
        isFavorite: false
    },
    {
        id: 204,
        title: "Nintethennum Daivame",
        subtitle: "204",
        category: "hymns",
        pdfPath: "pdfs/hymns/h204.pdf",
        isFavorite: false
    },
    {
        id: 205,
        title: "Rakshakante Divyasnehal",
        subtitle: "205",
        category: "hymns",
        pdfPath: "pdfs/hymns/h205.pdf",
        isFavorite: false
    },
    {
        id: 206,
        title: "Papakkadam Theerkkuvan",
        subtitle: "206",
        category: "hymns",
        pdfPath: "pdfs/hymns/h206.pdf",
        isFavorite: false
    },
    {
        id: 207,
        title: "Sabhaykkekadisthanam",
        subtitle: "207",
        category: "hymns",
        pdfPath: "pdfs/hymns/h207.pdf",
        isFavorite: false
    },
    {
        id: 208,
        title: "Immanuel Than Chankathil",
        subtitle: "208",
        category: "hymns",
        pdfPath: "pdfs/hymns/h208.pdf",
        isFavorite: false
    },
    {
        id: 209,
        title: "Inneyolam Thunachone",
        subtitle: "209",
        category: "hymns",
        pdfPath: "pdfs/hymns/h209.pdf",
        isFavorite: false
    },
    {
        id: 210,
        title: "En Athmave Nee Dukkhathil",
        subtitle: "210",
        category: "hymns",
        pdfPath: "pdfs/hymns/h210.pdf",
        isFavorite: false
    },
    {
        id: 211,
        title: "Yeshuvin Divyasneham",
        subtitle: "211",
        category: "hymns",
        pdfPath: "pdfs/hymns/h211.pdf",
        isFavorite: false
    },
    {
        id: 212,
        title: "Lokare Rakshippanay",
        subtitle: "212",
        category: "hymns",
        pdfPath: "pdfs/hymns/h212.pdf",
        isFavorite: false
    },
    {
        id: 213,
        title: "Sneham Akunna Pithave",
        subtitle: "213",
        category: "hymns",
        pdfPath: "pdfs/hymns/h213.pdf",
        isFavorite: false
    },
    {
        id: 214,
        title: "En Priyan Enikkullavan",
        subtitle: "214",
        category: "hymns",
        pdfPath: "pdfs/hymns/h214.pdf",
        isFavorite: false
    },
    {
        id: 215,
        title: "En Priyante Swaram",
        subtitle: "215",
        category: "hymns",
        pdfPath: "pdfs/hymns/h215.pdf",
        isFavorite: false
    },
    {
        id: 216,
        title: "Kelkka Ente Athmave",
        subtitle: "216",
        category: "hymns",
        pdfPath: "pdfs/hymns/h216.pdf",
        isFavorite: false
    },
    {
        id: 217,
        title: "Yeshusneham Ortharthupadam",
        subtitle: "217",
        category: "hymns",
        pdfPath: "pdfs/hymns/h217.pdf",
        isFavorite: false
    },
    {
        id: 218,
        title: "Ha Ethramodam En",
        subtitle: "218",
        category: "hymns",
        pdfPath: "pdfs/hymns/h218.pdf",
        isFavorite: false
    },
    {
        id: 219,
        title: "Enneshu Than Vilatheerasneham",
        subtitle: "219",
        category: "hymns",
        pdfPath: "pdfs/hymns/h219.pdf",
        isFavorite: false
    },
    {
        id: 220,
        title: "Enneshuvin Sneham",
        subtitle: "220",
        category: "hymns",
        pdfPath: "pdfs/hymns/h220.pdf",
        isFavorite: false
    },
    {
        id: 221,
        title: "Swargonnathe Namukkulla",
        subtitle: "221",
        category: "hymns",
        pdfPath: "pdfs/hymns/h221.pdf",
        isFavorite: false
    },
    {
        id: 222,
        title: "Christhu Ennodu Kshamichathupol",
        subtitle: "222",
        category: "hymns",
        pdfPath: "pdfs/hymns/h222.pdf",
        isFavorite: false
    },
    {
        id: 223,
        title: "Papikkayullorurava",
        subtitle: "223",
        category: "hymns",
        pdfPath: "pdfs/hymns/h223.pdf",
        isFavorite: false
    },
    {
        id: 224,
        title: "Shuddhikkay Nee Yeshusamipe",
        subtitle: "224",
        category: "hymns",
        pdfPath: "pdfs/hymns/h224.pdf",
        isFavorite: false
    },
    {
        id: 225,
        title: "Shuddhadhikyam Nalka",
        subtitle: "225",
        category: "hymns",
        pdfPath: "pdfs/hymns/h225.pdf",
        isFavorite: false
    },
    {
        id: 226,
        title: "En Athmasnehitha",
        subtitle: "226",
        category: "hymns",
        pdfPath: "pdfs/hymns/h226.pdf",
        isFavorite: false
    },
    {
        id: 227,
        title: "Nam Daivakrupayil",
        subtitle: "227",
        category: "hymns",
        pdfPath: "pdfs/hymns/h227.pdf",
        isFavorite: false
    },
    {
        id: 228,
        title: "Daivathinte Snehamoolam",
        subtitle: "228",
        category: "hymns",
        pdfPath: "pdfs/hymns/h228.pdf",
        isFavorite: false
    },
    {
        id: 229,
        title: "Krupa Manoharam",
        subtitle: "229",
        category: "hymns",
        pdfPath: "pdfs/hymns/h229.pdf",
        isFavorite: false
    },
    {
        id: 230,
        title: "Sweekarikken Jeevane",
        subtitle: "230",
        category: "hymns",
        pdfPath: "pdfs/hymns/h230.pdf",
        isFavorite: false
    },
    {
        id: 231,
        title: "Athmadehidehathe",
        subtitle: "231",
        category: "hymns",
        pdfPath: "pdfs/hymns/h231.pdf",
        isFavorite: false
    },
    {
        id: 232,
        title: "Mediniyil Shubhamay",
        subtitle: "232",
        category: "hymns",
        pdfPath: "pdfs/hymns/h232.pdf",
        isFavorite: false
    },
    {
        id: 233,
        title: "Eppozhum Njan Santhoshikkum",
        subtitle: "233",
        category: "hymns",
        pdfPath: "pdfs/hymns/h233.pdf",
        isFavorite: false
    },
    {
        id: 234,
        title: "En Rakshaka En Daivame",
        subtitle: "234",
        category: "hymns",
        pdfPath: "pdfs/hymns/h234.pdf",
        isFavorite: false
    },
    {
        id: 235,
        title: "Yeshu En Swantham Halleluyya",
        subtitle: "235",
        category: "hymns",
        pdfPath: "pdfs/hymns/h235.pdf",
        isFavorite: false
    },
    {
        id: 236,
        title: "Yeshuve Njan Kandethiye",
        subtitle: "236",
        category: "hymns",
        pdfPath: "pdfs/hymns/h236.pdf",
        isFavorite: false
    },
    {
        id: 237,
        title: "Karthanil Arthusanthoshikka",
        subtitle: "237",
        category: "hymns",
        pdfPath: "pdfs/hymns/h237.pdf",
        isFavorite: false
    },
    {
        id: 238,
        title: "Swargathil Santhosham",
        subtitle: "238",
        category: "hymns",
        pdfPath: "pdfs/hymns/h238.pdf",
        isFavorite: false
    },
    {
        id: 239,
        title: "Arude Chintha Daivathil",
        subtitle: "239",
        category: "hymns",
        pdfPath: "pdfs/hymns/h239.pdf",
        isFavorite: false
    },
    {
        id: 240,
        title: "Samadhanam Undakkunnor",
        subtitle: "240",
        category: "hymns",
        pdfPath: "pdfs/hymns/h240.pdf",
        isFavorite: false
    },
    {
        id: 241,
        title: "Samadhanam Poornasamadhanam",
        subtitle: "241",
        category: "hymns",
        pdfPath: "pdfs/hymns/h241.pdf",
        isFavorite: false
    },
    {
        id: 242,
        title: "Kartha Kodunkattadichu",
        subtitle: "242",
        category: "hymns",
        pdfPath: "pdfs/hymns/h242.pdf",
        isFavorite: false
    },
    {
        id: 243,
        title: "Ennathmarakshakan",
        subtitle: "243",
        category: "hymns",
        pdfPath: "pdfs/hymns/h243.pdf",
        isFavorite: false
    },
    {
        id: 244,
        title: "Njan Dinamthorum En",
        subtitle: "244",
        category: "hymns",
        pdfPath: "pdfs/hymns/h244.pdf",
        isFavorite: false
    },
    {
        id: 245,
        title: "Nin Thiruraktham Chinthi",
        subtitle: "245",
        category: "hymns",
        pdfPath: "pdfs/hymns/h245.pdf",
        isFavorite: false
    },
    {
        id: 246,
        title: "Swagruham Vittu Doorath",
        subtitle: "246",
        category: "hymns",
        pdfPath: "pdfs/hymns/h246.pdf",
        isFavorite: false
    },
    {
        id: 247,
        title: "En Yeshu En Priyan",
        subtitle: "247",
        category: "hymns",
        pdfPath: "pdfs/hymns/h247.pdf",
        isFavorite: false
    },
    {
        id: 248,
        title: "Daivathin Hitham Anusarippathu",
        subtitle: "248",
        category: "hymns",
        pdfPath: "pdfs/hymns/h248.pdf",
        isFavorite: false
    },
    {
        id: 249,
        title: "Cherumeshuvil Dinam",
        subtitle: "249",
        category: "hymns",
        pdfPath: "pdfs/hymns/h249.pdf",
        isFavorite: false
    },
    {
        id: 250,
        title: "Athyunnathadaivasuthan",
        subtitle: "250",
        category: "hymns",
        pdfPath: "pdfs/hymns/h250.pdf",
        isFavorite: false
    },
    {
        id: 251,
        title: "En Daivame Nadathukenne Nee",
        subtitle: "251",
        category: "hymns",
        pdfPath: "pdfs/hymns/h251.pdf",
        isFavorite: false
    },
    {
        id: 252,
        title: "Daivathin Hitham Sada",
        subtitle: "252",
        category: "hymns",
        pdfPath: "pdfs/hymns/h252.pdf",
        isFavorite: false
    },
    {
        id: 253,
        title: "Nithyanaya Yahovaye",
        subtitle: "253",
        category: "hymns",
        pdfPath: "pdfs/hymns/h253.pdf",
        isFavorite: false
    },
    {
        id: 256,
        title: "Nallidayanam Yeshurakshakan",
        subtitle: "256",
        category: "hymns",
        pdfPath: "pdfs/hymns/h256.pdf",
        isFavorite: false
    },
    {
        id: 257,
        title: "Ennidayan Yeshuve",
        subtitle: "257",
        category: "hymns",
        pdfPath: "pdfs/hymns/h257.pdf",
        isFavorite: false
    },
    {
        id: 258,
        title: "Nin Karunakal Karthave",
        subtitle: "258",
        category: "hymns",
        pdfPath: "pdfs/hymns/h258.pdf",
        isFavorite: false
    },
    {
        id: 259,
        title: "Karthan Thanna Nalvagdanam",
        subtitle: "259",
        category: "hymns",
        pdfPath: "pdfs/hymns/h259.pdf",
        isFavorite: false
    },
    {
        id: 260,
        title: "Karthan Enne Nadathunnu",
        subtitle: "260",
        category: "hymns",
        pdfPath: "pdfs/hymns/h260.pdf",
        isFavorite: false
    },
    {
        id: 261,
        title: "Athmavam Vazhikatti",
        subtitle: "261",
        category: "hymns",
        pdfPath: "pdfs/hymns/h261.pdf",
        isFavorite: false
    },
    {
        id: 262,
        title: "Snehathin Idayanam",
        subtitle: "262",
        category: "hymns",
        pdfPath: "pdfs/hymns/h262.pdf",
        isFavorite: false
    },
    {
        id: 263,
        title: "Modavartha Kettu Nam",
        subtitle: "263",
        category: "hymns",
        pdfPath: "pdfs/hymns/h263.pdf",
        isFavorite: false
    },
    {
        id: 264,
        title: "Krooshin Padayalikal",
        subtitle: "264",
        category: "hymns",
        pdfPath: "pdfs/hymns/h264.pdf",
        isFavorite: false
    },
    {
        id: 265,
        title: "Christhusainyame Va",
        subtitle: "265",
        category: "hymns",
        pdfPath: "pdfs/hymns/h265.pdf",
        isFavorite: false
    },
    {
        id: 266,
        title: "Nallapor Cheyka Dhairyamay",
        subtitle: "266",
        category: "hymns",
        pdfPath: "pdfs/hymns/h266.pdf",
        isFavorite: false
    },
    {
        id: 267,
        title: "Enne Nithyanashamargam",
        subtitle: "267",
        category: "hymns",
        pdfPath: "pdfs/hymns/h267.pdf",
        isFavorite: false
    },
    {
        id: 268,
        title: "Shodhanayil Veezhalle",
        subtitle: "268",
        category: "hymns",
        pdfPath: "pdfs/hymns/h268.pdf",
        isFavorite: false
    },
    {
        id: 269,
        title: "Ayudhavahi Mathram",
        subtitle: "269",
        category: "hymns",
        pdfPath: "pdfs/hymns/h269.pdf",
        isFavorite: false
    },
    {
        id: 270,
        title: "Ninneedin Yeshuvinnay",
        subtitle: "270",
        category: "hymns",
        pdfPath: "pdfs/hymns/h270.pdf",
        isFavorite: false
    },
    {
        id: 271,
        title: "Apalkhedakalathil",
        subtitle: "271",
        category: "hymns",
        pdfPath: "pdfs/hymns/h271.pdf",
        isFavorite: false
    },
    {
        id: 272,
        title: "Ente Thozhare Kodi Kan",
        subtitle: "272",
        category: "hymns",
        pdfPath: "pdfs/hymns/h272.pdf",
        isFavorite: false
    },
    {
        id: 273,
        title: "Rakshavallabhan Christhan",
        subtitle: "273",
        category: "hymns",
        pdfPath: "pdfs/hymns/h273.pdf",
        isFavorite: false
    },
    {
        id: 274,
        title: "Pareekshanal Yeshu",
        subtitle: "274",
        category: "hymns",
        pdfPath: "pdfs/hymns/h274.pdf",
        isFavorite: false
    },
    {
        id: 275,
        title: "Senapathiyin Shabdam Kelkkuvin",
        subtitle: "275",
        category: "hymns",
        pdfPath: "pdfs/hymns/h275.pdf",
        isFavorite: false
    },
    {
        id: 276,
        title: "En Yeshuve Mathram Njan",
        subtitle: "276",
        category: "hymns",
        pdfPath: "pdfs/hymns/h276.pdf",
        isFavorite: false
    },
    {
        id: 277,
        title: "Edukka Ninte Krooshine",
        subtitle: "277",
        category: "hymns",
        pdfPath: "pdfs/hymns/h277.pdf",
        isFavorite: false
    },
    {
        id: 278,
        title: "En Jeevan Njan Thannu",
        subtitle: "278",
        category: "hymns",
        pdfPath: "pdfs/hymns/h278.pdf",
        isFavorite: false
    },
    {
        id: 279,
        title: "Than Jeevaneyum Thannenne",
        subtitle: "279",
        category: "hymns",
        pdfPath: "pdfs/hymns/h279.pdf",
        isFavorite: false
    },
    {
        id: 280,
        title: "Daivathe Nam Snehikkanam",
        subtitle: "280",
        category: "hymns",
        pdfPath: "pdfs/hymns/h280.pdf",
        isFavorite: false
    },
    {
        id: 281,
        title: "Yeshuve Ninne Njan",
        subtitle: "281",
        category: "hymns",
        pdfPath: "pdfs/hymns/h281.pdf",
        isFavorite: false
    },
    {
        id: 282,
        title: "Verumkayyay Njan Chellumo",
        subtitle: "282",
        category: "hymns",
        pdfPath: "pdfs/hymns/h282.pdf",
        isFavorite: false
    },
    {
        id: 283,
        title: "Rathriyitha Varunnu",
        subtitle: "283",
        category: "hymns",
        pdfPath: "pdfs/hymns/h283.pdf",
        isFavorite: false
    },
    {
        id: 284,
        title: "Sthalam Undiniyum",
        subtitle: "284",
        category: "hymns",
        pdfPath: "pdfs/hymns/h284.pdf",
        isFavorite: false
    },
    {
        id: 285,
        title: "Sthiravasam Illa Loke",
        subtitle: "285",
        category: "hymns",
        pdfPath: "pdfs/hymns/h285.pdf",
        isFavorite: false
    },
    {
        id: 286,
        title: "Daivathinte Ishtathinum",
        subtitle: "286",
        category: "hymns",
        pdfPath: "pdfs/hymns/h286.pdf",
        isFavorite: false
    },
    {
        id: 287,
        title: "Papikale Kettukolvin",
        subtitle: "287",
        category: "hymns",
        pdfPath: "pdfs/hymns/h287.pdf",
        isFavorite: false
    },
    {
        id: 288,
        title: "Yeshu Karunyavan Vilikkunnu",
        subtitle: "288",
        category: "hymns",
        pdfPath: "pdfs/hymns/h288.pdf",
        isFavorite: false
    },
    {
        id: 289,
        title: "Adhwanikkunna Bharavahikale",
        subtitle: "289",
        category: "hymns",
        pdfPath: "pdfs/hymns/h289.pdf",
        isFavorite: false
    },
    {
        id: 290,
        title: "Jeevanundam Ekanottathal",
        subtitle: "290",
        category: "hymns",
        pdfPath: "pdfs/hymns/h290.pdf",
        isFavorite: false
    },
    {
        id: 291,
        title: "Papikale Rakshichiduvan",
        subtitle: "291",
        category: "hymns",
        pdfPath: "pdfs/hymns/h291.pdf",
        isFavorite: false
    },
    {
        id: 292,
        title: "Njan Yeshuvil Vittellam",
        subtitle: "292",
        category: "hymns",
        pdfPath: "pdfs/hymns/h292.pdf",
        isFavorite: false
    },
    {
        id: 293,
        title: "Jhaduthiyay Pokunna Ee",
        subtitle: "293",
        category: "hymns",
        pdfPath: "pdfs/hymns/h293.pdf",
        isFavorite: false
    },
    {
        id: 294,
        title: "Mahavaidyan Sameepathu",
        subtitle: "294",
        category: "hymns",
        pdfPath: "pdfs/hymns/h294.pdf",
        isFavorite: false
    },
    {
        id: 295,
        title: "Njan Vathukkal Muttunnitha",
        subtitle: "295",
        category: "hymns",
        pdfPath: "pdfs/hymns/h295.pdf",
        isFavorite: false
    },
    {
        id: 296,
        title: "Yeshu Ennapol",
        subtitle: "296",
        category: "hymns",
        pdfPath: "pdfs/hymns/h296.pdf",
        isFavorite: false
    },
    {
        id: 297,
        title: "Papam Lokathil Vannathal",
        subtitle: "297",
        category: "hymns",
        pdfPath: "pdfs/hymns/h297.pdf",
        isFavorite: false
    },
    {
        id: 298,
        title: "Papabharam Chumannonam",
        subtitle: "298",
        category: "hymns",
        pdfPath: "pdfs/hymns/h298.pdf",
        isFavorite: false
    },
    {
        id: 299,
        title: "Mutti Mutti Nilppathar?",
        subtitle: "299",
        category: "hymns",
        pdfPath: "pdfs/hymns/h299.pdf",
        isFavorite: false
    },
    {
        id: 300,
        title: "Papam Cheythathinalulavam",
        subtitle: "300",
        category: "hymns",
        pdfPath: "pdfs/hymns/h300.pdf",
        isFavorite: false
    },
    {
        id: 301,
        title: "Lokarakshakanameshu",
        subtitle: "301",
        category: "hymns",
        pdfPath: "pdfs/hymns/h301.pdf",
        isFavorite: false
    },
    {
        id: 302,
        title: "Vaikathe Aduthu Va",
        subtitle: "302",
        category: "hymns",
        pdfPath: "pdfs/hymns/h302.pdf",
        isFavorite: false
    },
    {
        id: 303,
        title: "Enthunallor Sakhiyeshu",
        subtitle: "303",
        category: "hymns",
        pdfPath: "pdfs/hymns/h303.pdf",
        isFavorite: false
    },
    {
        id: 304,
        title: "Prarthanayil Nalnerame",
        subtitle: "304",
        category: "hymns",
        pdfPath: "pdfs/hymns/h304.pdf",
        isFavorite: false
    },
    {
        id: 305,
        title: "Vettayalodi Ushnicha",
        subtitle: "305",
        category: "hymns",
        pdfPath: "pdfs/hymns/h305.pdf",
        isFavorite: false
    },
    {
        id: 306,
        title: "Yeshukaiyyil Ma Swairam",
        subtitle: "306",
        category: "hymns",
        pdfPath: "pdfs/hymns/h306.pdf",
        isFavorite: false
    },
    {
        id: 307,
        title: "Prarthippan Padippikkenamenne",
        subtitle: "307",
        category: "hymns",
        pdfPath: "pdfs/hymns/h307.pdf",
        isFavorite: false
    },
    {
        id: 308,
        title: "Nanmakkellam Karanane",
        subtitle: "308",
        category: "hymns",
        pdfPath: "pdfs/hymns/h308.pdf",
        isFavorite: false
    },
    {
        id: 309,
        title: "Daivathinte Puthranmar",
        subtitle: "309",
        category: "hymns",
        pdfPath: "pdfs/hymns/h309.pdf",
        isFavorite: false
    },
    {
        id: 310,
        title: "Paril Ninakku Sakshi",
        subtitle: "310",
        category: "hymns",
        pdfPath: "pdfs/hymns/h310.pdf",
        isFavorite: false
    },
    {
        id: 311,
        title: "Parishuddhar Padunnu Kel",
        subtitle: "311",
        category: "hymns",
        pdfPath: "pdfs/hymns/h311.pdf",
        isFavorite: false
    },
    {
        id: 312,
        title: "Kel! Athmave! Dootharin",
        subtitle: "312",
        category: "hymns",
        pdfPath: "pdfs/hymns/h312.pdf",
        isFavorite: false
    },
    {
        id: 313,
        title: "Bhakthanmar Okke Jagathil",
        subtitle: "313",
        category: "hymns",
        pdfPath: "pdfs/hymns/h313.pdf",
        isFavorite: false
    },
    {
        id: 314,
        title: "Krupayulla Rakshithave",
        subtitle: "314",
        category: "hymns",
        pdfPath: "pdfs/hymns/h314.pdf",
        isFavorite: false
    },
    {
        id: 315,
        title: "Krooshin Poraliyay Nilkka",
        subtitle: "315",
        category: "hymns",
        pdfPath: "pdfs/hymns/h315.pdf",
        isFavorite: false
    },
    {
        id: 316,
        title: "Paithangale Varuvin",
        subtitle: "316",
        category: "hymns",
        pdfPath: "pdfs/hymns/h316.pdf",
        isFavorite: false
    },
    {
        id: 317,
        title: "Yeshu Snehikkunnenne",
        subtitle: "317",
        category: "hymns",
        pdfPath: "pdfs/hymns/h317.pdf",
        isFavorite: false
    },
    {
        id: 318,
        title: "Yeshu Saumyavane",
        subtitle: "318",
        category: "hymns",
        pdfPath: "pdfs/hymns/h318.pdf",
        isFavorite: false
    },
    {
        id: 319,
        title: "Shobhithapattanam",
        subtitle: "319",
        category: "hymns",
        pdfPath: "pdfs/hymns/h319.pdf",
        isFavorite: false
    },
    {
        id: 320,
        title: "Ma Daivame Neeyen Sakhi",
        subtitle: "320",
        category: "hymns",
        pdfPath: "pdfs/hymns/h320.pdf",
        isFavorite: false
    },
    {
        id: 321,
        title: "Yeshu En Rakshakan",
        subtitle: "321",
        category: "hymns",
        pdfPath: "pdfs/hymns/h321.pdf",
        isFavorite: false
    },
    {
        id: 322,
        title: "Swarge Simhasanam Chutti",
        subtitle: "322",
        category: "hymns",
        pdfPath: "pdfs/hymns/h322.pdf",
        isFavorite: false
    },
    {
        id: 323,
        title: "Yeshuvodu Yeshuvodu",
        subtitle: "323",
        category: "hymns",
        pdfPath: "pdfs/hymns/h323.pdf",
        isFavorite: false
    },
    {
        id: 324,
        title: "Christhu Namukkorukkum",
        subtitle: "324",
        category: "hymns",
        pdfPath: "pdfs/hymns/h324.pdf",
        isFavorite: false
    },
    {
        id: 325,
        title: "Yeshu Chollunnu",
        subtitle: "325",
        category: "hymns",
        pdfPath: "pdfs/hymns/h325.pdf",
        isFavorite: false
    },
    {
        id: 326,
        title: "Yeshu Nin Thrippade",
        subtitle: "326",
        category: "hymns",
        pdfPath: "pdfs/hymns/h326.pdf",
        isFavorite: false
    },
    {
        id: 327,
        title: "Karthave Ninte Namathe",
        subtitle: "327",
        category: "hymns",
        pdfPath: "pdfs/hymns/h327.pdf",
        isFavorite: false
    },
    {
        id: 328,
        title: "Karthave Swargathilninnu",
        subtitle: "328",
        category: "hymns",
        pdfPath: "pdfs/hymns/h328.pdf",
        isFavorite: false
    },
    {
        id: 329,
        title: "En Prathijna Karthave",
        subtitle: "329",
        category: "hymns",
        pdfPath: "pdfs/hymns/h329.pdf",
        isFavorite: false
    },
    {
        id: 330,
        title: "Karthave Doothasevitha",
        subtitle: "330",
        category: "hymns",
        pdfPath: "pdfs/hymns/h330.pdf",
        isFavorite: false
    },
    {
        id: 331,
        title: "Yeshu Thante Divyasneham",
        subtitle: "331",
        category: "hymns",
        pdfPath: "pdfs/hymns/h331.pdf",
        isFavorite: false
    },
    {
        id: 332,
        title: "He Dahikkunnor",
        subtitle: "332",
        category: "hymns",
        pdfPath: "pdfs/hymns/h332.pdf",
        isFavorite: false
    },
    {
        id: 333,
        title: "Njanayogyan",
        subtitle: "333",
        category: "hymns",
        pdfPath: "pdfs/hymns/h333.pdf",
        isFavorite: false
    },
    {
        id: 334,
        title: "Swargeeyappame Nee Than",
        subtitle: "334",
        category: "hymns",
        pdfPath: "pdfs/hymns/h334.pdf",
        isFavorite: false
    },
    {
        id: 335,
        title: "En Daivame Nin Meshamel",
        subtitle: "335",
        category: "hymns",
        pdfPath: "pdfs/hymns/h335.pdf",
        isFavorite: false
    },
    {
        id: 336,
        title: "Ponneshuve Jeevanatha",
        subtitle: "336",
        category: "hymns",
        pdfPath: "pdfs/hymns/h336.pdf",
        isFavorite: false
    },
    {
        id: 337,
        title: "Adyavivahanalil",
        subtitle: "337",
        category: "hymns",
        pdfPath: "pdfs/hymns/h337.pdf",
        isFavorite: false
    },
    {
        id: 338,
        title: "Anandichu Ghoshippin",
        subtitle: "338",
        category: "hymns",
        pdfPath: "pdfs/hymns/h338.pdf",
        isFavorite: false
    },
    {
        id: 339,
        title: "Swargamanavalane",
        subtitle: "339",
        category: "hymns",
        pdfPath: "pdfs/hymns/h339.pdf",
        isFavorite: false
    },
    {
        id: 340,
        title: "Krupayulla Thriyekane",
        subtitle: "340",
        category: "hymns",
        pdfPath: "pdfs/hymns/h340.pdf",
        isFavorite: false
    },
    {
        id: 341,
        title: "Imbamodashissukal",
        subtitle: "341",
        category: "hymns",
        pdfPath: "pdfs/hymns/h341.pdf",
        isFavorite: false
    },
    {
        id: 342,
        title: "Ha! Yeshu Athmavaidyane",
        subtitle: "342",
        category: "hymns",
        pdfPath: "pdfs/hymns/h342.pdf",
        isFavorite: false
    },
    {
        id: 343,
        title: "Khedikkenda Athmave",
        subtitle: "343",
        category: "hymns",
        pdfPath: "pdfs/hymns/h343.pdf",
        isFavorite: false
    },
    {
        id: 344,
        title: "Bhayappedayka Nee",
        subtitle: "344",
        category: "hymns",
        pdfPath: "pdfs/hymns/h344.pdf",
        isFavorite: false
    },
    {
        id: 345,
        title: "Dukkhamulla Athmave",
        subtitle: "345",
        category: "hymns",
        pdfPath: "pdfs/hymns/h345.pdf",
        isFavorite: false
    },
    {
        id: 346,
        title: "Akashathin Meethe",
        subtitle: "346",
        category: "hymns",
        pdfPath: "pdfs/hymns/h346.pdf",
        isFavorite: false
    },
    {
        id: 347,
        title: "Yeshu Mathram Sharanam",
        subtitle: "347",
        category: "hymns",
        pdfPath: "pdfs/hymns/h347.pdf",
        isFavorite: false
    },
    {
        id: 348,
        title: "Enne Rakshippan Unnatham Vittu",
        subtitle: "348",
        category: "hymns",
        pdfPath: "pdfs/hymns/h348.pdf",
        isFavorite: false
    },
    {
        id: 349,
        title: "Nithyamay Snehichu",
        subtitle: "349",
        category: "hymns",
        pdfPath: "pdfs/hymns/h349.pdf",
        isFavorite: false
    },
    {
        id: 350,
        title: "Vedanayil Aho!",
        subtitle: "350",
        category: "hymns",
        pdfPath: "pdfs/hymns/h350.pdf",
        isFavorite: false
    },
    {
        id: 351,
        title: "He Mruthyuve, Bhayankarangalin",
        subtitle: "351",
        category: "hymns",
        pdfPath: "pdfs/hymns/h351.pdf",
        isFavorite: false
    },
    {
        id: 352,
        title: "Karthante Koodennum",
        subtitle: "352",
        category: "hymns",
        pdfPath: "pdfs/hymns/h352.pdf",
        isFavorite: false
    },
    {
        id: 353,
        title: "Alpam Nalukoode",
        subtitle: "353",
        category: "hymns",
        pdfPath: "pdfs/hymns/h353.pdf",
        isFavorite: false
    },
    {
        id: 354,
        title: "Christhanmel Chari Than",
        subtitle: "354",
        category: "hymns",
        pdfPath: "pdfs/hymns/h354.pdf",
        isFavorite: false
    },
    {
        id: 355,
        title: "Mumbe Pokunno Bhrathavu",
        subtitle: "355",
        category: "hymns",
        pdfPath: "pdfs/hymns/h355.pdf",
        isFavorite: false
    },
    {
        id: 356,
        title: "Vela Ippol Theernnallo",
        subtitle: "356",
        category: "hymns",
        pdfPath: "pdfs/hymns/h356.pdf",
        isFavorite: false
    },
    {
        id: 357,
        title: "Pakarenam Ninnathmave",
        subtitle: "357",
        category: "hymns",
        pdfPath: "pdfs/hymns/h357.pdf",
        isFavorite: false
    },
    {
        id: 358,
        title: "Adiyil Divyadasare",
        subtitle: "358",
        category: "hymns",
        pdfPath: "pdfs/hymns/h358.pdf",
        isFavorite: false
    },
    {
        id: 359,
        title: "Yahova Ninte Paripalakan",
        subtitle: "359",
        category: "hymns",
        pdfPath: "pdfs/hymns/h359.pdf",
        isFavorite: false
    },
    {
        id: 360,
        title: "Njangal Madhye Vannu Kartha",
        subtitle: "360",
        category: "hymns",
        pdfPath: "pdfs/hymns/h360.pdf",
        isFavorite: false
    },
    {
        id: 361,
        title: "Ashrayikkunnitha Asheervadikka",
        subtitle: "361",
        category: "hymns",
        pdfPath: "pdfs/hymns/h361.pdf",
        isFavorite: false
    },
    {
        id: 362,
        title: "Kanumvare Ini Nam Thammil",
        subtitle: "362",
        category: "hymns",
        pdfPath: "pdfs/hymns/h362.pdf",
        isFavorite: false
    },
    {
        id: 363,
        title: "Christhuvin Snehathil",
        subtitle: "363",
        category: "hymns",
        pdfPath: "pdfs/hymns/h363.pdf",
        isFavorite: false
    },
    {
        id: 364,
        title: "Ee Alayathe Kartha, Nin",
        subtitle: "364",
        category: "hymns",
        pdfPath: "pdfs/hymns/h364.pdf",
        isFavorite: false
    },
    {
        id: 365,
        title: "Karthave Varename",
        subtitle: "365",
        category: "hymns",
        pdfPath: "pdfs/hymns/h365.pdf",
        isFavorite: false
    },
    {
        id: 366,
        title: "Ninnishtam Deva Ayidatte",
        subtitle: "366",
        category: "hymns",
        pdfPath: "pdfs/hymns/h366.pdf",
        isFavorite: false
    },
    {
        id: 367,
        title: "Modal Aradhana Cheyvu",
        subtitle: "367",
        category: "hymns",
        pdfPath: "pdfs/hymns/h367.pdf",
        isFavorite: false
    },
    {
        id: 368,
        title: "Sarvarajya Deshakkarkkay",
        subtitle: "368",
        category: "hymns",
        pdfPath: "pdfs/hymns/h368.pdf",
        isFavorite: false
    },
    {
        id: 369,
        title: "Daivam Nanmaye Cheyyu",
        subtitle: "369",
        category: "hymns",
        pdfPath: "pdfs/hymns/h369.pdf",
        isFavorite: false
    },
    {
        id: 370,
        title: "Snehardranakum Thathane",
        subtitle: "370",
        category: "hymns",
        pdfPath: "pdfs/hymns/h370.pdf",
        isFavorite: false
    },
    {
        id: 371,
        title: "Sthuthichidin Ghoshamarnnu",
        subtitle: "371",
        category: "hymns",
        pdfPath: "pdfs/hymns/h371.pdf",
        isFavorite: false
    },
    {
        id: 372,
        title: "Ennathmakashtarishtangalilellam",
        subtitle: "372",
        category: "hymns",
        pdfPath: "pdfs/hymns/h372.pdf",
        isFavorite: false
    },
    {
        id: 373,
        title: "Avasikka Manuvelane Nee",
        subtitle: "373",
        category: "hymns",
        pdfPath: "pdfs/hymns/h373.pdf",
        isFavorite: false
    },
    {
        id: 374,
        title: "En Jeevanam En Daivame",
        subtitle: "374",
        category: "hymns",
        pdfPath: "pdfs/hymns/h374.pdf",
        isFavorite: false
    },
    {
        id: 375,
        title: "Kunjattin Rakthathilundenikkay",
        subtitle: "375",
        category: "hymns",
        pdfPath: "pdfs/hymns/h375.pdf",
        isFavorite: false
    },
    {
        id: 376,
        title: "Enne Srushtichu Ma Daivam",
        subtitle: "376",
        category: "hymns",
        pdfPath: "pdfs/hymns/h376.pdf",
        isFavorite: false
    },
    {
        id: 377,
        title: "Swargarajaputhrare",
        subtitle: "377",
        category: "hymns",
        pdfPath: "pdfs/hymns/h377.pdf",
        isFavorite: false
    },
    {
        id: 378,
        title: "Pedi Venda Lesham",
        subtitle: "378",
        category: "hymns",
        pdfPath: "pdfs/hymns/h378.pdf",
        isFavorite: false
    },
    {
        id: 379,
        title: "Ninnanthike Njan Parkkatte",
        subtitle: "379",
        category: "hymns",
        pdfPath: "pdfs/hymns/h379.pdf",
        isFavorite: false
    },
    {
        id: 380,
        title: "En Vanajeevitham Ennu Theerum",
        subtitle: "380",
        category: "hymns",
        pdfPath: "pdfs/hymns/h380.pdf",
        isFavorite: false
    },
    {
        id: 381,
        title: "Njanennum En",
        subtitle: "381",
        category: "hymns",
        pdfPath: "pdfs/hymns/h381.pdf",
        isFavorite: false
    },
    {
        id: 382,
        title: "Ashishamariyundakum",
        subtitle: "382",
        category: "hymns",
        pdfPath: "pdfs/hymns/h382.pdf",
        isFavorite: false
    },
    {
        id: 383,
        title: "Ente Idayan Yahova",
        subtitle: "383",
        category: "hymns",
        pdfPath: "pdfs/hymns/h383.pdf",
        isFavorite: false
    },
    {
        id: 384,
        title: "En Rakshithavam Yeshuve",
        subtitle: "384",
        category: "hymns",
        pdfPath: "pdfs/hymns/h384.pdf",
        isFavorite: false
    },
    {
        id: 385,
        title: "Yeshuve, Nin Sneham Imbam",
        subtitle: "385",
        category: "hymns",
        pdfPath: "pdfs/hymns/h385.pdf",
        isFavorite: false
    },
    {
        id: 386,
        title: "Sathyamunthirivalliyam",
        subtitle: "386",
        category: "hymns",
        pdfPath: "pdfs/hymns/h386.pdf",
        isFavorite: false
    },
    {
        id: 387,
        title: "En Athmave Chinthikkuka",
        subtitle: "387",
        category: "hymns",
        pdfPath: "pdfs/hymns/h387.pdf",
        isFavorite: false
    },
    {
        id: 388,
        title: "Rakshakanam Yeshuchristhuvil",
        subtitle: "388",
        category: "hymns",
        pdfPath: "pdfs/hymns/h388.pdf",
        isFavorite: false
    },
    {
        id: 389,
        title: "Ennathmave Daivajanathinu",
        subtitle: "389",
        category: "hymns",
        pdfPath: "pdfs/hymns/h389.pdf",
        isFavorite: false
    },
    {
        id: 390,
        title: "En Nathane Ettucholvan",
        subtitle: "390",
        category: "hymns",
        pdfPath: "pdfs/hymns/h390.pdf",
        isFavorite: false
    },
    {
        id: 391,
        title: "Yerushalem Yerushalem",
        subtitle: "391",
        category: "hymns",
        pdfPath: "pdfs/hymns/h391.pdf",
        isFavorite: false
    },
    {
        id: 392,
        title: "Karthavu Vazhunnu",
        subtitle: "392",
        category: "hymns",
        pdfPath: "pdfs/hymns/h392.pdf",
        isFavorite: false
    },
    {
        id: 393,
        title: "Patha Ariyathore",
        subtitle: "393",
        category: "hymns",
        pdfPath: "pdfs/hymns/h393.pdf",
        isFavorite: false
    },
    {
        id: 394,
        title: "Innolam Ariyathulla",
        subtitle: "394",
        category: "hymns",
        pdfPath: "pdfs/hymns/h394.pdf",
        isFavorite: false
    },
    {
        id: 395,
        title: "Jalashaye Padavonnu",
        subtitle: "395",
        category: "hymns",
        pdfPath: "pdfs/hymns/h395.pdf",
        isFavorite: false
    },
    {
        id: 396,
        title: "Alpamayussum, Khedam",
        subtitle: "396",
        category: "hymns",
        pdfPath: "pdfs/hymns/h396.pdf",
        isFavorite: false
    },
    {
        id: 397,
        title: "Lokashokasagare Nee",
        subtitle: "397",
        category: "hymns",
        pdfPath: "pdfs/hymns/h397.pdf",
        isFavorite: false
    },
    {
        id: 398,
        title: "Swargathatha Agadhamam",
        subtitle: "398",
        category: "hymns",
        pdfPath: "pdfs/hymns/h398.pdf",
        isFavorite: false
    },
    {
        id: 399,
        title: "Kure Varshangal Poy",
        subtitle: "399",
        category: "hymns",
        pdfPath: "pdfs/hymns/h399.pdf",
        isFavorite: false
    },
    {
        id: 400,
        title: "Daivapuramam Seeyone",
        subtitle: "400",
        category: "hymns",
        pdfPath: "pdfs/hymns/h400.pdf",
        isFavorite: false
    },
    {
        id: 401,
        title: "Yeshuveppolundo",
        subtitle: "401",
        category: "hymns",
        pdfPath: "pdfs/hymns/h401.pdf",
        isFavorite: false
    },
    {
        id: 402,
        title: "Venam Ninne Sada",
        subtitle: "402",
        category: "hymns",
        pdfPath: "pdfs/hymns/h402.pdf",
        isFavorite: false
    },
    {
        id: 403,
        title: "Yeshukartha Njangal",
        subtitle: "403",
        category: "hymns",
        pdfPath: "pdfs/hymns/h403.pdf",
        isFavorite: false
    },
    {
        id: 404,
        title: "Krobeem Srapheem Vazhchakale",
        subtitle: "404",
        category: "hymns",
        pdfPath: "pdfs/hymns/h404.pdf",
        isFavorite: false
    },
    {
        id: 405,
        title: "Sarvalokathin Thathane",
        subtitle: "405",
        category: "hymns",
        pdfPath: "pdfs/hymns/h405.pdf",
        isFavorite: false
    },
    {
        id: 406,
        title: "Daivathin Puthranam",
        subtitle: "406",
        category: "hymns",
        pdfPath: "pdfs/hymns/h406.pdf",
        isFavorite: false
    },
    {
        id: 407,
        title: "Neethimanmarin Koodarangalil",
        subtitle: "407",
        category: "hymns",
        pdfPath: "pdfs/hymns/h407.pdf",
        isFavorite: false
    },
    {
        id: 408,
        title: "Ennidayan Sneharajan",
        subtitle: "408",
        category: "hymns",
        pdfPath: "pdfs/hymns/h408.pdf",
        isFavorite: false
    },
    {
        id: 409,
        title: "Ezhappetta Shishuvam",
        subtitle: "409",
        category: "hymns",
        pdfPath: "pdfs/hymns/h409.pdf",
        isFavorite: false
    },
    {
        id: 410,
        title: "Yeshuvin Shabdam Njan Kettu",
        subtitle: "410",
        category: "hymns",
        pdfPath: "pdfs/hymns/h410.pdf",
        isFavorite: false
    },
    {
        id: 411,
        title: "Kelkka Kelkka Kahalam",
        subtitle: "411",
        category: "hymns",
        pdfPath: "pdfs/hymns/h411.pdf",
        isFavorite: false
    },
    {
        id: 412,
        title: "Ellarum Padi Sthuthippin",
        subtitle: "412",
        category: "hymns",
        pdfPath: "pdfs/hymns/h412.pdf",
        isFavorite: false
    },
    {
        id: 413,
        title: "Thatha Sutha Shuddhathma",
        subtitle: "413",
        category: "hymns",
        pdfPath: "pdfs/hymns/h413.pdf",
        isFavorite: false
    },
    {
        id: 414,
        title: "Daivathmave Vannuthuka",
        subtitle: "414",
        category: "hymns",
        pdfPath: "pdfs/hymns/h414.pdf",
        isFavorite: false
    },
    {
        id: 415,
        title: "Athmave, Vannaveshikka",
        subtitle: "415",
        category: "hymns",
        pdfPath: "pdfs/hymns/h415.pdf",
        isFavorite: false
    },
    {
        id: 416,
        title: "Sthuthi Vishuddhannunnathe",
        subtitle: "416",
        category: "hymns",
        pdfPath: "pdfs/hymns/h416.pdf",
        isFavorite: false
    },
    {
        id: 417,
        title: "Modam Bhoomau, Rajan Vannu",
        subtitle: "417",
        category: "hymns",
        pdfPath: "pdfs/hymns/h417.pdf",
        isFavorite: false
    },
    {
        id: 418,
        title: "Varenam Nin Rajyam",
        subtitle: "418",
        category: "hymns",
        pdfPath: "pdfs/hymns/h418.pdf",
        isFavorite: false
    },
    {
        id: 419,
        title: "Entheekkazhcha, Ma Daivame",
        subtitle: "419",
        category: "hymns",
        pdfPath: "pdfs/hymns/h419.pdf",
        isFavorite: false
    },
    {
        id: 420,
        title: "Mudikal Sarpeero",
        subtitle: "420",
        category: "hymns",
        pdfPath: "pdfs/hymns/h420.pdf",
        isFavorite: false
    },
    {
        id: 421,
        title: "Cherum Nam Nadikkakkare",
        subtitle: "421",
        category: "hymns",
        pdfPath: "pdfs/hymns/h421.pdf",
        isFavorite: false
    },
    {
        id: 422,
        title: "Krupapitha, Nin Vedathil",
        subtitle: "422",
        category: "hymns",
        pdfPath: "pdfs/hymns/h422.pdf",
        isFavorite: false
    },
    {
        id: 423,
        title: "Ethra Vankattadichalum",
        subtitle: "423",
        category: "hymns",
        pdfPath: "pdfs/hymns/h423.pdf",
        isFavorite: false
    },
    {
        id: 424,
        title: "Nadithulyam Shanthi Varatten Vazhi",
        subtitle: "424",
        category: "hymns",
        pdfPath: "pdfs/hymns/h424.pdf",
        isFavorite: false
    },
    {
        id: 425,
        title: "Yuddhe Rajamudi Nedan",
        subtitle: "425",
        category: "hymns",
        pdfPath: "pdfs/hymns/h425.pdf",
        isFavorite: false
    },
    {
        id: 426,
        title: "Divyasneham Sreshtathamam",
        subtitle: "426",
        category: "hymns",
        pdfPath: "pdfs/hymns/h426.pdf",
        isFavorite: false
    },
    {
        id: 427,
        title: "Modamode Karthane",
        subtitle: "427",
        category: "hymns",
        pdfPath: "pdfs/hymns/h427.pdf",
        isFavorite: false
    },
    {
        id: 428,
        title: "Ennamilla Krupadanam",
        subtitle: "428",
        category: "hymns",
        pdfPath: "pdfs/hymns/h428.pdf",
        isFavorite: false
    },
    {
        id: 429,
        title: "Davidilum Vanputhran",
        subtitle: "429",
        category: "hymns",
        pdfPath: "pdfs/hymns/h429.pdf",
        isFavorite: false
    },
    {
        id: 430,
        title: "Prathaputhrilojasithothama",
        subtitle: "430",
        category: "hymns",
        pdfPath: "pdfs/hymns/h430.pdf",
        isFavorite: false
    },
    {
        id: 431,
        title: "Prarthana Kel Daivathma",
        subtitle: "431",
        category: "hymns",
        pdfPath: "pdfs/hymns/h431.pdf",
        isFavorite: false
    },
    {
        id: 432,
        title: "Itthejathmakkalkkethrojassu",
        subtitle: "432",
        category: "hymns",
        pdfPath: "pdfs/hymns/h432.pdf",
        isFavorite: false
    },
    {
        id: 433,
        title: "Theerunne Kalam Vegam",
        subtitle: "433",
        category: "hymns",
        pdfPath: "pdfs/hymns/h433.pdf",
        isFavorite: false
    },
    {
        id: 434,
        title: "He Paradeese Swargame",
        subtitle: "434",
        category: "hymns",
        pdfPath: "pdfs/hymns/h434.pdf",
        isFavorite: false
    },
    {
        id: 435,
        title: "Karthan Kalpicha Nalithu",
        subtitle: "435",
        category: "hymns",
        pdfPath: "pdfs/hymns/h435.pdf",
        isFavorite: false
    },
    {
        id: 436,
        title: "Kalvarikrooshil Thatha",
        subtitle: "436",
        category: "hymns",
        pdfPath: "pdfs/hymns/h436.pdf",
        isFavorite: false
    },
    {
        id: 437,
        title: "Isrel Natha, Meyikkenne",
        subtitle: "437",
        category: "hymns",
        pdfPath: "pdfs/hymns/h437.pdf",
        isFavorite: false
    },
    {
        id: 438,
        title: "Nin Meshakkeezhappakshanangal",
        subtitle: "438",
        category: "hymns",
        pdfPath: "pdfs/hymns/h438.pdf",
        isFavorite: false
    },
    {
        id: 439,
        title: "Daivasthuthikku Nenjam Tha",
        subtitle: "439",
        category: "hymns",
        pdfPath: "pdfs/hymns/h439.pdf",
        isFavorite: false
    },
    {
        id: 440,
        title: "Meypan! Polen Karthan",
        subtitle: "440",
        category: "hymns",
        pdfPath: "pdfs/hymns/h440.pdf",
        isFavorite: false
    },
    {
        id: 441,
        title: "Christhanamam Ettukol",
        subtitle: "441",
        category: "hymns",
        pdfPath: "pdfs/hymns/h441.pdf",
        isFavorite: false
    },
    {
        id: 442,
        title: "Yeshunatha Poornasukham",
        subtitle: "442",
        category: "hymns",
        pdfPath: "pdfs/hymns/h442.pdf",
        isFavorite: false
    },
    {
        id: 443,
        title: "Kashtangal Theevramakilum",
        subtitle: "443",
        category: "hymns",
        pdfPath: "pdfs/hymns/h443.pdf",
        isFavorite: false
    },
    {
        id: 444,
        title: "Vyatha Thingi Krupadware",
        subtitle: "444",
        category: "hymns",
        pdfPath: "pdfs/hymns/h444.pdf",
        isFavorite: false
    },
    {
        id: 445,
        title: "Mithram Kanden Yeshuvil",
        subtitle: "445",
        category: "hymns",
        pdfPath: "pdfs/hymns/h445.pdf",
        isFavorite: false
    },
    {
        id: 446,
        title: "Kannal Nin Shobhakaram",
        subtitle: "446",
        category: "hymns",
        pdfPath: "pdfs/hymns/h446.pdf",
        isFavorite: false
    },
    {
        id: 447,
        title: "Swargasoudhangalkken Dayam",
        subtitle: "447",
        category: "hymns",
        pdfPath: "pdfs/hymns/h447.pdf",
        isFavorite: false
    },
    {
        id: 448,
        title: "Immayalokam Neengi",
        subtitle: "448",
        category: "hymns",
        pdfPath: "pdfs/hymns/h448.pdf",
        isFavorite: false
    },
    {
        id: 449,
        title: "Yeshuve Njan Sthuthikkum",
        subtitle: "449",
        category: "hymns",
        pdfPath: "pdfs/hymns/h449.pdf",
        isFavorite: false
    },
    {
        id: 450,
        title: "Nin Krupa Sarvam Daivame",
        subtitle: "450",
        category: "hymns",
        pdfPath: "pdfs/hymns/h450.pdf",
        isFavorite: false
    },
    {
        id: 451,
        title: "Koorirule Pedikka Njan",
        subtitle: "451",
        category: "hymns",
        pdfPath: "pdfs/hymns/h451.pdf",
        isFavorite: false
    },
    {
        id: 452,
        title: "Khedashanka Ravilathre",
        subtitle: "452",
        category: "hymns",
        pdfPath: "pdfs/hymns/h452.pdf",
        isFavorite: false
    },
    {
        id: 453,
        title: "Bhakthathmakkalkkum Swargeeya",
        subtitle: "453",
        category: "hymns",
        pdfPath: "pdfs/hymns/h453.pdf",
        isFavorite: false
    },
    {
        id: 454,
        title: "Papi Va Nirbhagyapapi",
        subtitle: "454",
        category: "hymns",
        pdfPath: "pdfs/hymns/h454.pdf",
        isFavorite: false
    },
    {
        id: 455,
        title: "Nithyathayil Nee Engu Pom",
        subtitle: "455",
        category: "hymns",
        pdfPath: "pdfs/hymns/h455.pdf",
        isFavorite: false
    },
    {
        id: 456,
        title: "Yeshu Cherkkum Papiye",
        subtitle: "456",
        category: "hymns",
        pdfPath: "pdfs/hymns/h456.pdf",
        isFavorite: false
    },
    {
        id: 457,
        title: "Kattalachu Bhayannu Njan",
        subtitle: "457",
        category: "hymns",
        pdfPath: "pdfs/hymns/h457.pdf",
        isFavorite: false
    },
    {
        id: 458,
        title: "Ethra Shubham Divasantham",
        subtitle: "458",
        category: "hymns",
        pdfPath: "pdfs/hymns/h458.pdf",
        isFavorite: false
    },
    {
        id: 459,
        title: "Vishtapam, Bhoomi, Azhi",
        subtitle: "459",
        category: "hymns",
        pdfPath: "pdfs/hymns/h459.pdf",
        isFavorite: false
    },
    {
        id: 460,
        title: "Yeshu Snehipporkkanandam",
        subtitle: "460",
        category: "hymns",
        pdfPath: "pdfs/hymns/h460.pdf",
        isFavorite: false
    },
    {
        id: 461,
        title: "Nin Dayakalpanapole",
        subtitle: "461",
        category: "hymns",
        pdfPath: "pdfs/hymns/h461.pdf",
        isFavorite: false
    },
    {
        id: 462,
        title: "Inpame Nin Prakaram",
        subtitle: "462",
        category: "hymns",
        pdfPath: "pdfs/hymns/h462.pdf",
        isFavorite: false
    },
    {
        id: 463,
        title: "Kartha Swarprabhasanastha",
        subtitle: "463",
        category: "hymns",
        pdfPath: "pdfs/hymns/h463.pdf",
        isFavorite: false
    },
    {
        id: 464,
        title: "Bhoomiyin Bhangikkayum",
        subtitle: "464",
        category: "hymns",
        pdfPath: "pdfs/hymns/h464.pdf",
        isFavorite: false
    },
    {
        id: 465,
        title: "Swargam, Bhoomi, Azhi Natha",
        subtitle: "465",
        category: "hymns",
        pdfPath: "pdfs/hymns/h465.pdf",
        isFavorite: false
    },
    // CSI Malayalam Lyrics (1–49)
    {
        id: 1001,
        number: 1,
        title: "Kaathu Sookshichiduka",
        mlTitle: "കാത്തു സൂക്ഷിച്ചിടുക",
        subtitle: "1",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l1.pdf",
        isFavorite: false
    },
    {
        id: 1002,
        number: 2,
        title: "Arunodaya Samayam",
        mlTitle: "അരുണോദയ സമയം",
        subtitle: "2",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l2.pdf",
        isFavorite: false
    },
    {
        id: 1003,
        number: 3,
        title: "Ravilenne Rakshikka",
        mlTitle: "രാവിലെന്നെ രക്ഷിക്ക",
        subtitle: "3",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l3.pdf",
        isFavorite: false
    },
    {
        id: 1004,
        number: 4,
        title: "Yeshu Nayakane",
        mlTitle: "യേശു നായകനേ",
        subtitle: "4",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l4.pdf",
        isFavorite: false
    },
    {
        id: 1005,
        number: 5,
        title: "Akhilajagathinnudayavane",
        mlTitle: "അഖിലജഗത്തിന്നുടയവനേ",
        subtitle: "5",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l5.pdf",
        isFavorite: false
    },
    {
        id: 1006,
        number: 6,
        title: "Deva Devannu Mangalam",
        mlTitle: "ദേവ ദേവന്നു മംഗളം",
        subtitle: "6",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l6.pdf",
        isFavorite: false
    },
    {
        id: 1007,
        number: 7,
        title: "Athisaya Karunya Maha Daivamayone",
        mlTitle: "അതിശയ കാരുണ്യ മഹാ ദൈവമായോനെ",
        subtitle: "7",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l7.pdf",
        isFavorite: false
    },
    {
        id: 1008,
        number: 8,
        title: "Nithyavandanam Ninakku",
        mlTitle: "നിത്യവന്ദനം നിനക്ക്",
        subtitle: "8",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l8.pdf",
        isFavorite: false
    },
    {
        id: 1009,
        number: 9,
        title: "Karunakaranam Parane Sharanam",
        mlTitle: "കരുണാകരനാം പരനേ ശരണം",
        subtitle: "9",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l9.pdf",
        isFavorite: false
    },
    {
        id: 1010,
        number: 10,
        title: "Paradeva Swarga Puradeva",
        mlTitle: "പരദേവാ സ്വർഗ്ഗ പുരദേവാ",
        subtitle: "10",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l10.pdf",
        isFavorite: false
    },
    {
        id: 1011,
        number: 11,
        title: "Sthuthi Sthuthi Ninakkennum",
        mlTitle: "സ്തുതി സ്തുതി നിനക്കെന്നും",
        subtitle: "11",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l11.pdf",
        isFavorite: false
    },
    {
        id: 1012,
        number: 12,
        title: "Adithya Chandradikale",
        mlTitle: "ആദിത്യ ചന്ദ്രാദികളെ",
        subtitle: "12",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l12.pdf",
        isFavorite: false
    },
    {
        id: 1013,
        number: 13,
        title: "Nathane En Yeshuve",
        mlTitle: "നാഥനേ എൻ യേശുവേ",
        subtitle: "13",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l13.pdf",
        isFavorite: false
    },
    {
        id: 1014,
        number: 14,
        title: "Vandanam Mahal Vandanam",
        mlTitle: "വന്ദനം മഹൽ വന്ദനം",
        subtitle: "14",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l14.pdf",
        isFavorite: false
    },
    {
        id: 1015,
        number: 15,
        title: "Halleluyya Halleluyya",
        mlTitle: "ഹാല്ലേലൂയ്യാ ഹാല്ലേലൂയ്യാ",
        subtitle: "15",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l15.pdf",
        isFavorite: false
    },
    {
        id: 1016,
        number: 16,
        title: "Senakalin Paran Yahova",
        mlTitle: "സേനകളിൻ പരൻ യഹോവാ",
        subtitle: "16",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l16.pdf",
        isFavorite: false
    },
    {
        id: 1017,
        number: 17,
        title: "Adiparanakum",
        mlTitle: "ആദിപരനാകും",
        subtitle: "17",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l17.pdf",
        isFavorite: false
    },
    {
        id: 1018,
        number: 18,
        title: "Samadhanam Ekum Yeshukristhu",
        mlTitle: "സമാധാനം ഏകും യേശുക്രിസ്തു",
        subtitle: "18",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l18.pdf",
        isFavorite: false
    },
    {
        id: 1019,
        number: 19,
        title: "Sthuthichidunnen",
        mlTitle: "സ്തുതിച്ചിടുന്നേൻ",
        subtitle: "19",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l19.pdf",
        isFavorite: false
    },
    {
        id: 1020,
        number: 20,
        title: "Yeshudeva Yeshudeva",
        mlTitle: "യേശുദേവാ യേശുദേവാ",
        subtitle: "20",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l20.pdf",
        isFavorite: false
    },
    {
        id: 1021,
        number: 21,
        title: "Yeshumaheshane Njan",
        mlTitle: "യേശുമഹേശനെ ഞാൻ",
        subtitle: "21",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l21.pdf",
        isFavorite: false
    },
    {
        id: 1022,
        number: 22,
        title: "Sreeyeshu Namame Thirunamam",
        mlTitle: "ശ്രീയേശു നാമമേ തിരുനാമം",
        subtitle: "22",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l22.pdf",
        isFavorite: false
    },
    {
        id: 1023,
        number: 23,
        title: "Yeshuve Thirunamamethra Madhuram",
        mlTitle: "യേശുവേ! തിരുനാമമെത്ര മധുരം",
        subtitle: "23",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l23.pdf",
        isFavorite: false
    },
    {
        id: 1024,
        number: 24,
        title: "Yeshu Ennulla Namame",
        mlTitle: "യേശു എന്നുള്ള നാമമേ",
        subtitle: "24",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l24.pdf",
        isFavorite: false
    },
    {
        id: 1025,
        number: 25,
        title: "Sthuthippin Sthuthippin",
        mlTitle: "സ്തുതിപ്പിൻ സ്തുതിപ്പിൻ",
        subtitle: "25",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l25.pdf",
        isFavorite: false
    },
    {
        id: 1026,
        number: 26,
        title: "Sthothram Cheythiduven",
        mlTitle: "സ്തോത്രം ചെയ്തിടുവേൻ",
        subtitle: "26",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l26.pdf",
        isFavorite: false
    },
    {
        id: 1027,
        number: 27,
        title: "Sthuthi Thingiya",
        mlTitle: "സ്തുതി തിങ്ങിയ",
        subtitle: "27",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l27.pdf",
        isFavorite: false
    },
    {
        id: 1028,
        number: 28,
        title: "Devanandana Vandanam",
        mlTitle: "ദേവനന്ദനാ വന്ദനം",
        subtitle: "28",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l28.pdf",
        isFavorite: false
    },
    {
        id: 1029,
        number: 29,
        title: "Devadevane Namosthu",
        mlTitle: "ദേവദേവനേ! നമോസ്തു",
        subtitle: "29",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l29.pdf",
        isFavorite: false
    },
    {
        id: 1030,
        number: 30,
        title: "Yeshuvine Sthuthi Nee",
        mlTitle: "യേശുവിനെ സ്തുതി നീ",
        subtitle: "30",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l30.pdf",
        isFavorite: false
    },
    {
        id: 1031,
        number: 31,
        title: "Yeshuve Yeshuve Thrilokarajane",
        mlTitle: "യേശുവേ! യേശുവേ ത്രിലോകരാജനേ",
        subtitle: "31",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l31.pdf",
        isFavorite: false
    },
    {
        id: 1032,
        number: 32,
        title: "Sreeyeshu Nathanennum",
        mlTitle: "ശ്രീയേശു നാഥനെന്നും",
        subtitle: "32",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l32.pdf",
        isFavorite: false
    },
    {
        id: 1033,
        number: 33,
        title: "Ha Koodi Namellarum",
        mlTitle: "ഹാ! കൂടി നാമെല്ലാരും",
        subtitle: "33",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l33.pdf",
        isFavorite: false
    },
    {
        id: 1034,
        number: 34,
        title: "Sthothram Yeshu Nathane",
        mlTitle: "സ്തോത്രം യേശു നാഥനേ",
        subtitle: "34",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l34.pdf",
        isFavorite: false
    },
    {
        id: 1035,
        number: 35,
        title: "Sreeyeshu Deva",
        mlTitle: "ശ്രീയേശു ദേവാ",
        subtitle: "35",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l35.pdf",
        isFavorite: false
    },
    {
        id: 1036,
        number: 36,
        title: "Manasame Sree Yeshuve Bhaja Nee",
        mlTitle: "മാനസമേ ശ്രീ യേശുവേ ഭജ നീ",
        subtitle: "36",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l36.pdf",
        isFavorite: false
    },
    {
        id: 1037,
        number: 37,
        title: "Akhilesha Nandanane",
        mlTitle: "അഖിലേശ നന്ദനനേ",
        subtitle: "37",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l37.pdf",
        isFavorite: false
    },
    {
        id: 1038,
        number: 38,
        title: "Innu Namukkekashishu Jathanayitha",
        mlTitle: "ഇന്നു നമുക്കേകശിശു ജാതനായിതാ",
        subtitle: "38",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l38.pdf",
        isFavorite: false
    },
    {
        id: 1039,
        number: 39,
        title: "Moonnamparasuthanam Bharanayakan",
        mlTitle: "മൂന്നാംപരസുതനാംഭരനായകൻ",
        subtitle: "39",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l39.pdf",
        isFavorite: false
    },
    {
        id: 1040,
        number: 40,
        title: "Aleluyya Aleluyya",
        mlTitle: "ആലെലൂയ്യാ ആലെലൂയ്യാ",
        subtitle: "40",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l40.pdf",
        isFavorite: false
    },
    {
        id: 1041,
        number: 41,
        title: "Mattin Thozhuthil Piranninnal",
        mlTitle: "മാട്ടിൻ തൊഴുത്തിൽ പിറന്നിന്നാൾ",
        subtitle: "41",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l41.pdf",
        isFavorite: false
    },
    {
        id: 1042,
        number: 42,
        title: "Rajaraja Daivajathan",
        mlTitle: "രാജരാജ ദൈവജാതൻ",
        subtitle: "42",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l42.pdf",
        isFavorite: false
    },
    {
        id: 1043,
        number: 43,
        title: "Athimangala Karanane",
        mlTitle: "അതിമംഗല കാരണനേ",
        subtitle: "43",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l43.pdf",
        isFavorite: false
    },
    {
        id: 1044,
        number: 44,
        title: "Narar Rakshappeduvan",
        mlTitle: "നരർ രക്ഷപ്പെടുവാൻ",
        subtitle: "44",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l44.pdf",
        isFavorite: false
    },
    {
        id: 1045,
        number: 45,
        title: "Athbhuthanam Yeshu Natha",
        mlTitle: "അത്ഭുതനാം യേശു നാഥാ",
        subtitle: "45",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l45.pdf",
        isFavorite: false
    },
    {
        id: 1046,
        number: 46,
        title: "Athbhutham Kel",
        mlTitle: "അത്ഭുതം കേൾ",
        subtitle: "46",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l46.pdf",
        isFavorite: false
    },
    {
        id: 1047,
        number: 47,
        title: "Marudivasam",
        mlTitle: "മറുദിവസം",
        subtitle: "47",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l47.pdf",
        isFavorite: false
    },
    {
        id: 1048,
        number: 48,
        title: "Paramathanayanakum",
        mlTitle: "പരമതനയനാകും",
        subtitle: "48",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l48.pdf",
        isFavorite: false
    },
    {
        id: 1049,
        number: 49,
        title: "Ha Ennippadayyo",
        mlTitle: "ഹാ! എന്നിപ്പാട്ടയ്യോ",
        subtitle: "49",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l49.pdf",
        isFavorite: false
    },
    // CSI Malayalam Lyrics (50–99)
    {
        id: 1050,
        number: 50,
        title: "Ayyayyo Maha Ashcharyam",
        mlTitle: "അയ്യയ്യോ! മഹാ ആശ്ചര്യം",
        subtitle: "50",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l50.pdf",
        isFavorite: false
    },
    {
        id: 1051,
        number: 51,
        title: "Engo Chumannu Pokunnu",
        mlTitle: "എങ്ങോ ചുമന്നു പോകുന്നു",
        subtitle: "51",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l51.pdf",
        isFavorite: false
    },
    {
        id: 1052,
        number: 52,
        title: "Deva Deva Nandanan",
        mlTitle: "ദേവ ദേവ നന്ദനൻ",
        subtitle: "52",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l52.pdf",
        isFavorite: false
    },
    {
        id: 1053,
        number: 53,
        title: "Daivame En Daivame",
        mlTitle: "ദൈവമേ എൻ ദൈവമേ",
        subtitle: "53",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l53.pdf",
        isFavorite: false
    },
    {
        id: 1054,
        number: 54,
        title: "Sathyaguro Yeshunatha",
        mlTitle: "സത്യഗുരോ യേശുനാഥാ",
        subtitle: "54",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l54.pdf",
        isFavorite: false
    },
    {
        id: 1055,
        number: 55,
        title: "Kando Kurishumarathil",
        mlTitle: "കണ്ടോ കുരിശുമരത്തിൽ",
        subtitle: "55",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l55.pdf",
        isFavorite: false
    },
    {
        id: 1056,
        number: 56,
        title: "Veenal Seeyonkumari",
        mlTitle: "വീണാൾ സീയോൻകുമാരി",
        subtitle: "56",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l56.pdf",
        isFavorite: false
    },
    {
        id: 1057,
        number: 57,
        title: "Golgotha Malamel",
        mlTitle: "ഗോൽഗോഥാ മലമേൽ",
        subtitle: "57",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l57.pdf",
        isFavorite: false
    },
    {
        id: 1058,
        number: 58,
        title: "Papi Golgotha Malamukalil",
        mlTitle: "പാപി ഗോൽഗോഥാ മലമുകളിൽ",
        subtitle: "58",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l58.pdf",
        isFavorite: false
    },
    {
        id: 1059,
        number: 59,
        title: "Kalvari Malamel",
        mlTitle: "കാൽവരി മലമേൽ",
        subtitle: "59",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l59.pdf",
        isFavorite: false
    },
    {
        id: 1060,
        number: 60,
        title: "Vannen Kalvari Kurishathil",
        mlTitle: "വന്നേൻ കാൽവരി കുരിശതിൽ",
        subtitle: "60",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l60.pdf",
        isFavorite: false
    },
    {
        id: 1061,
        number: 61,
        title: "Sarveshwara Jeevanatha",
        mlTitle: "സർവ്വേശ്വരാ ജീവനാഥാ",
        subtitle: "61",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l61.pdf",
        isFavorite: false
    },
    {
        id: 1062,
        number: 62,
        title: "Enthoranpithappane",
        mlTitle: "എന്തോരൻപിതപ്പനേ",
        subtitle: "62",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l62.pdf",
        isFavorite: false
    },
    {
        id: 1063,
        number: 63,
        title: "Papi Njan Enthu Cheyyum",
        mlTitle: "പാപി ഞാൻ എന്തുചെയ്യും",
        subtitle: "63",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l63.pdf",
        isFavorite: false
    },
    {
        id: 1064,
        number: 64,
        title: "Unarnnaruli Yeshuswami",
        mlTitle: "ഉണർന്നരുളി യേശുസ്വാമി",
        subtitle: "64",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l64.pdf",
        isFavorite: false
    },
    {
        id: 1065,
        number: 65,
        title: "Hallelu Halleluyya",
        mlTitle: "ഹല്ലേലു-ഹല്ലേലൂയ്യാ",
        subtitle: "65",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l65.pdf",
        isFavorite: false
    },
    {
        id: 1066,
        number: 66,
        title: "Inneshurajan Uyirthezhunnettu",
        mlTitle: "ഇന്നേശുരാജൻ ഉയിർത്തെഴുന്നേറ്റു",
        subtitle: "66",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l66.pdf",
        isFavorite: false
    },
    {
        id: 1067,
        number: 67,
        title: "Jeevanayakane",
        mlTitle: "ജീവനായകനേ",
        subtitle: "67",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l67.pdf",
        isFavorite: false
    },
    {
        id: 1068,
        number: 68,
        title: "Yeshuvin Sadrishyam",
        mlTitle: "യേശുവിൻ സാദൃശ്യം",
        subtitle: "68",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l68.pdf",
        isFavorite: false
    },
    {
        id: 1069,
        number: 69,
        title: "Vanalokathezhunnellinan",
        mlTitle: "വാനലോകത്തെഴുന്നെള്ളിനാൻ",
        subtitle: "69",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l69.pdf",
        isFavorite: false
    },
    {
        id: 1070,
        number: 70,
        title: "Njangalude Pradhanacharyane",
        mlTitle: "ഞങ്ങളുടെ പ്രധാനാചാര്യനേ",
        subtitle: "70",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l70.pdf",
        isFavorite: false
    },
    {
        id: 1071,
        number: 71,
        title: "Mahimapathi Mashiha",
        mlTitle: "മഹിമാപതി മശിഹാ",
        subtitle: "71",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l71.pdf",
        isFavorite: false
    },
    {
        id: 1072,
        number: 72,
        title: "Santhoshippin",
        mlTitle: "സന്തോഷിപ്പിൻ",
        subtitle: "72",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l72.pdf",
        isFavorite: false
    },
    {
        id: 1073,
        number: 73,
        title: "Mulkireedathal",
        mlTitle: "മുൾകിരീടത്താൽ",
        subtitle: "73",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l73.pdf",
        isFavorite: false
    },
    {
        id: 1074,
        number: 74,
        title: "He He Priyasnehitha",
        mlTitle: "ഹേ ഹേ പ്രിയസ്നേഹിതാ",
        subtitle: "74",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l74.pdf",
        isFavorite: false
    },
    {
        id: 1075,
        number: 75,
        title: "Nalukal Poyeedunnu",
        mlTitle: "നാളുകൾ പോയീടുന്നു",
        subtitle: "75",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l75.pdf",
        isFavorite: false
    },
    {
        id: 1076,
        number: 76,
        title: "Marannupokathe Nee Maname",
        mlTitle: "മറന്നുപോകാതെ നീ മനമേ",
        subtitle: "76",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l76.pdf",
        isFavorite: false
    },
    {
        id: 1077,
        number: 77,
        title: "Mrithyuvannanayum Ninakku",
        mlTitle: "മൃത്യുവന്നണയും നിനക്കു",
        subtitle: "77",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l77.pdf",
        isFavorite: false
    },
    {
        id: 1078,
        number: 78,
        title: "Kallum Alledo Kayam",
        mlTitle: "കല്ലും അല്ലെടോ കായം",
        subtitle: "78",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l78.pdf",
        isFavorite: false
    },
    {
        id: 1079,
        number: 79,
        title: "Namba Venda Ulakam",
        mlTitle: "നമ്പ വേണ്ട ഉലകം",
        subtitle: "79",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l79.pdf",
        isFavorite: false
    },
    {
        id: 1080,
        number: 80,
        title: "Papathilirippathu Mosham",
        mlTitle: "പാപത്തിലിരിപ്പതു മോശം",
        subtitle: "80",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l80.pdf",
        isFavorite: false
    },
    {
        id: 1081,
        number: 81,
        title: "Varunnu Nashamayyo",
        mlTitle: "വരുന്നു നാശമയ്യോ",
        subtitle: "81",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l81.pdf",
        isFavorite: false
    },
    {
        id: 1082,
        number: 82,
        title: "Oho Papamargam",
        mlTitle: "ഓഹോ പാപമാർഗ്ഗം",
        subtitle: "82",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l82.pdf",
        isFavorite: false
    },
    {
        id: 1083,
        number: 83,
        title: "Nilkka Nilkka Papiye",
        mlTitle: "നില്ക്ക നില്ക്ക പാപിയേ",
        subtitle: "83",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l83.pdf",
        isFavorite: false
    },
    {
        id: 1084,
        number: 84,
        title: "Rakshappedan Ithe Kalam",
        mlTitle: "രക്ഷപെടാൻ ഇതേ കാലം",
        subtitle: "84",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l84.pdf",
        isFavorite: false
    },
    {
        id: 1085,
        number: 85,
        title: "Kalam Pazhil Pokkolla",
        mlTitle: "കാലം പാഴിൽപോക്കൊല്ലാ",
        subtitle: "85",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l85.pdf",
        isFavorite: false
    },
    {
        id: 1086,
        number: 86,
        title: "Deham Mannakum Mumbe",
        mlTitle: "ദേഹം മണ്ണാകും മുമ്പെ",
        subtitle: "86",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l86.pdf",
        isFavorite: false
    },
    {
        id: 1087,
        number: 87,
        title: "Munpe Munpe Nadakka",
        mlTitle: "മുൻപേ മുൻപേ നടക്ക",
        subtitle: "87",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l87.pdf",
        isFavorite: false
    },
    {
        id: 1088,
        number: 88,
        title: "Va Varikeshu Ninne",
        mlTitle: "വാ വരികേശു നിന്നെ",
        subtitle: "88",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l88.pdf",
        isFavorite: false
    },
    {
        id: 1089,
        number: 89,
        title: "Ha Varuvin Papikale",
        mlTitle: "ഹാ വരുവിൻ പാപികളെ",
        subtitle: "89",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l89.pdf",
        isFavorite: false
    },
    {
        id: 1090,
        number: 90,
        title: "Nathaneshuvinnu Sthuthi",
        mlTitle: "നാഥനേശുവിന്നു സ്തുതി",
        subtitle: "90",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l90.pdf",
        isFavorite: false
    },
    {
        id: 1091,
        number: 91,
        title: "Yeshuveppoloru Rakshakan",
        mlTitle: "യേശുവേപ്പോലൊരു രക്ഷകൻ",
        subtitle: "91",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l91.pdf",
        isFavorite: false
    },
    {
        id: 1092,
        number: 92,
        title: "Varika Varika Yeshu",
        mlTitle: "വരിക വരിക യേശു",
        subtitle: "92",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l92.pdf",
        isFavorite: false
    },
    {
        id: 1093,
        number: 93,
        title: "Yeshuvinnarikil Va Papi",
        mlTitle: "യേശുവിന്നരികിൽ വാ പാപി",
        subtitle: "93",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l93.pdf",
        isFavorite: false
    },
    {
        id: 1094,
        number: 94,
        title: "Paramanandamanubhavippan",
        mlTitle: "പരമാനന്ദമനുഭവിപ്പാൻ",
        subtitle: "94",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l94.pdf",
        isFavorite: false
    },
    {
        id: 1095,
        number: 95,
        title: "Nasarayyanakum Yeshunathan",
        mlTitle: "നസറയ്യനാകും യേശുനാഥൻ",
        subtitle: "95",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l95.pdf",
        isFavorite: false
    },
    {
        id: 1096,
        number: 96,
        title: "Thanaya Ninnude Perkkayi",
        mlTitle: "തനയാ നിന്നുടെ പേർക്കായി",
        subtitle: "96",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l96.pdf",
        isFavorite: false
    },
    {
        id: 1097,
        number: 97,
        title: "Vishwasa Heena Papi",
        mlTitle: "വിശ്വാസ ഹീന പാപി",
        subtitle: "97",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l97.pdf",
        isFavorite: false
    },
    {
        id: 1098,
        number: 98,
        title: "Ayyo Papi Nee En Padu",
        mlTitle: "അയ്യോ പാപി നീ എൻ പാടു",
        subtitle: "98",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l98.pdf",
        isFavorite: false
    },
    {
        id: 1099,
        number: 99,
        title: "Varika Nalvarangale",
        mlTitle: "വരിക നൽവരങ്ങളെ",
        subtitle: "99",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l99.pdf",
        isFavorite: false
    },
    {
        id: 1100,
        number: 100,
        title: "Unnathasana Ninte",
        mlTitle: "ഉന്നതാസനാ നിന്റെ",
        subtitle: "100",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l100.pdf",
        isFavorite: false
    },
    {
        id: 1101,
        number: 101,
        title: "Vannavasikka Deva",
        mlTitle: "വന്നാവസിക്ക ദേവാ",
        subtitle: "101",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l101.pdf",
        isFavorite: false
    },
    {
        id: 1102,
        number: 102,
        title: "Athmave Vanneeduka",
        mlTitle: "ആത്മാവേ വന്നീടുക",
        subtitle: "102",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l102.pdf",
        isFavorite: false
    },
    {
        id: 1103,
        number: 103,
        title: "Shudharoohaye Ezhunnarulkka",
        mlTitle: "ശുദ്ധാറൂഹായേ എഴുന്നരുൾകാ",
        subtitle: "103",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l103.pdf",
        isFavorite: false
    },
    {
        id: 1104,
        number: 104,
        title: "Shudharoohaye Varika",
        mlTitle: "ശുദ്ധാറൂഹായേ വരിക",
        subtitle: "104",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l104.pdf",
        isFavorite: false
    },
    {
        id: 1105,
        number: 105,
        title: "Chavathamennil Jeevan",
        mlTitle: "ചാവതാമെന്നിൽ ജീവൻ",
        subtitle: "105",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l105.pdf",
        isFavorite: false
    },
    {
        id: 1106,
        number: 106,
        title: "Devathmave Ninakkennum",
        mlTitle: "ദേവാത്മാവേ നിനക്കെന്നും",
        subtitle: "106",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l106.pdf",
        isFavorite: false
    },
    {
        id: 1107,
        number: 107,
        title: "Vishudhathmave Varika",
        mlTitle: "വിശുദ്ധാത്മാവേ വരിക",
        subtitle: "107",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l107.pdf",
        isFavorite: false
    },
    {
        id: 1108,
        number: 108,
        title: "Maparishudhathmane",
        mlTitle: "മാപരിശുദ്ധാത്മനേ",
        subtitle: "108",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l108.pdf",
        isFavorite: false
    },
    {
        id: 1109,
        number: 109,
        title: "Penthikosthin Vallabhane",
        mlTitle: "പെന്തിക്കോസ്തിൻ വല്ലഭനേ",
        subtitle: "109",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l109.pdf",
        isFavorite: false
    },
    {
        id: 1110,
        number: 110,
        title: "Va Va Vishudhathma",
        mlTitle: "വാ വാ വിശുദ്ധാത്മാ",
        subtitle: "110",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l110.pdf",
        isFavorite: false
    },
    {
        id: 1111,
        number: 111,
        title: "Shudha Shudha Kartha Deva",
        mlTitle: "ശുദ്ധ ശുദ്ധ കർത്താ ദേവാ",
        subtitle: "111",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l111.pdf",
        isFavorite: false
    },
    {
        id: 1112,
        number: 112,
        title: "Daiva Ishtam Kattum",
        mlTitle: "ദൈവ ഇഷ്ടം കാട്ടും",
        subtitle: "112",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l112.pdf",
        isFavorite: false
    },
    {
        id: 1113,
        number: 113,
        title: "Then Madhuramathilum",
        mlTitle: "തേൻ മധുരമതിലും",
        subtitle: "113",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l113.pdf",
        isFavorite: false
    },
    {
        id: 1114,
        number: 114,
        title: "Ponninekkal Vilayeriyathakum",
        mlTitle: "പൊന്നിനേക്കാൾ വിലയേറിയതാകും",
        subtitle: "114",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l114.pdf",
        isFavorite: false
    },
    {
        id: 1115,
        number: 115,
        title: "Paramathathane Ninte",
        mlTitle: "പരമതാതനേ നിന്റെ",
        subtitle: "115",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l115.pdf",
        isFavorite: false
    },
    {
        id: 1116,
        number: 116,
        title: "Sathyaparishudhavedam",
        mlTitle: "സത്യപരിശുദ്ധവേദം",
        subtitle: "116",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l116.pdf",
        isFavorite: false
    },
    {
        id: 1117,
        number: 117,
        title: "Deva Karunayillayo",
        mlTitle: "ദേവാ കരുണയില്ലയോ",
        subtitle: "117",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l117.pdf",
        isFavorite: false
    },
    {
        id: 1118,
        number: 118,
        title: "Vasthupoye Budhi Varu",
        mlTitle: "വസ്തുപോയേ ബുദ്ധി വരൂ",
        subtitle: "118",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l118.pdf",
        isFavorite: false
    },
    {
        id: 1119,
        number: 119,
        title: "Ayyo Njan Papi",
        mlTitle: "അയ്യോ ഞാൻ പാപി",
        subtitle: "119",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l119.pdf",
        isFavorite: false
    },
    {
        id: 1120,
        number: 120,
        title: "Papi Njan Maha Papi",
        mlTitle: "പാപി ഞാൻ മഹാ പാപി",
        subtitle: "120",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l120.pdf",
        isFavorite: false
    },
    {
        id: 1121,
        number: 121,
        title: "Parithapappedunnente",
        mlTitle: "പരിതാപപ്പെടുന്നെന്റെ",
        subtitle: "121",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l121.pdf",
        isFavorite: false
    },
    {
        id: 1122,
        number: 122,
        title: "Parane Enneshunadha",
        mlTitle: "പരനേ എന്നേശുനാഥാ",
        subtitle: "122",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l122.pdf",
        isFavorite: false
    },
    {
        id: 1123,
        number: 123,
        title: "Pahimam",
        mlTitle: "പാഹിമാം",
        subtitle: "123",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l123.pdf",
        isFavorite: false
    },
    {
        id: 1124,
        number: 124,
        title: "Daivame Mahapapiyam",
        mlTitle: "ദൈവമേ മഹാപാപിയാം",
        subtitle: "124",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l124.pdf",
        isFavorite: false
    },
    {
        id: 1125,
        number: 125,
        title: "Parane Thrikkadakkannal",
        mlTitle: "പരനേ തൃക്കടക്കണ്ണാൽ",
        subtitle: "125",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l125.pdf",
        isFavorite: false
    },
    {
        id: 1126,
        number: 126,
        title: "Sree Devattin Kuttiye",
        mlTitle: "ശ്രീ ദേവാട്ടിൻ കുട്ടിയേ",
        subtitle: "126",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l126.pdf",
        isFavorite: false
    },
    {
        id: 1127,
        number: 127,
        title: "Nashamakunne",
        mlTitle: "നാശമാകുന്നേ",
        subtitle: "127",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l127.pdf",
        isFavorite: false
    },
    {
        id: 1128,
        number: 128,
        title: "Enthucheyyendu Njan",
        mlTitle: "എന്തുചെയ്യേണ്ടു ഞാൻ",
        subtitle: "128",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l128.pdf",
        isFavorite: false
    },
    {
        id: 1129,
        number: 129,
        title: "Kumbidunnenen Jeevanadhanam",
        mlTitle: "കുമ്പിടുന്നേനെൻ ജീവനാഥനാം",
        subtitle: "129",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l129.pdf",
        isFavorite: false
    },
    {
        id: 1130,
        number: 130,
        title: "Jeevanayakanakum",
        mlTitle: "ജീവനായകനാകും",
        subtitle: "130",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l130.pdf",
        isFavorite: false
    },
    {
        id: 1131,
        number: 131,
        title: "Ayyo Njanoru Mahapapi",
        mlTitle: "അയ്യോ ഞാനൊരു മഹാപാപി",
        subtitle: "131",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l131.pdf",
        isFavorite: false
    },
    {
        id: 1132,
        number: 132,
        title: "En Papam Ma Papam",
        mlTitle: "എൻ പാപം മാ പാപം",
        subtitle: "132",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l132.pdf",
        isFavorite: false
    },
    {
        id: 1133,
        number: 133,
        title: "Adipithavin",
        mlTitle: "ആദിപിതാവിൻ",
        subtitle: "133",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l133.pdf",
        isFavorite: false
    },
    {
        id: 1134,
        number: 134,
        title: "Enmel Kaninjeedename",
        mlTitle: "എൻമേൽ കനിഞ്ഞീടേണമേ",
        subtitle: "134",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l134.pdf",
        isFavorite: false
    },
    {
        id: 1135,
        number: 135,
        title: "Jeevajalashayame Krupakara",
        mlTitle: "ജീവജലാശയമേ കൃപാകരാ",
        subtitle: "135",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l135.pdf",
        isFavorite: false
    },
    {
        id: 1136,
        number: 136,
        title: "Verorashrayamilla Papikku",
        mlTitle: "വേറൊരാശ്രയമില്ല പാപിക്കു",
        subtitle: "136",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l136.pdf",
        isFavorite: false
    },
    {
        id: 1137,
        number: 137,
        title: "Yeshuve Karunasanappathiye",
        mlTitle: "യേശുവേ കരുണാസനപ്പതിയേ",
        subtitle: "137",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l137.pdf",
        isFavorite: false
    },
    {
        id: 1138,
        number: 138,
        title: "En Kanthanivan Thanne",
        mlTitle: "എൻ കാന്തനിവൻ തന്നെ",
        subtitle: "138",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l138.pdf",
        isFavorite: false
    },
    {
        id: 1139,
        number: 139,
        title: "Yeshuvin Pakshathil",
        mlTitle: "യേശുവിൻ പക്ഷത്തിൽ",
        subtitle: "139",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l139.pdf",
        isFavorite: false
    },
    {
        id: 1140,
        number: 140,
        title: "Innum Ennennekkum",
        mlTitle: "ഇന്നും എന്നെന്നേക്കും",
        subtitle: "140",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l140.pdf",
        isFavorite: false
    },
    {
        id: 1141,
        number: 141,
        title: "Neeyozhike Neeyozhike",
        mlTitle: "നീയൊഴികെ നീയൊഴികെ",
        subtitle: "141",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l141.pdf",
        isFavorite: false
    },
    {
        id: 1142,
        number: 142,
        title: "Snehamameshuve",
        mlTitle: "സ്നേഹമാമേശുവേ",
        subtitle: "142",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l142.pdf",
        isFavorite: false
    },
    {
        id: 1143,
        number: 143,
        title: "Ente Jeevakalam Njan",
        mlTitle: "എന്റെ ജീവകാലം ഞാൻ",
        subtitle: "143",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l143.pdf",
        isFavorite: false
    },
    {
        id: 1144,
        number: 144,
        title: "Yeshu Allathe",
        mlTitle: "യേശു അല്ലാതെ",
        subtitle: "144",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l144.pdf",
        isFavorite: false
    },
    {
        id: 1145,
        number: 145,
        title: "Mahathwaprabhu Maricha",
        mlTitle: "മഹത്വപ്രഭു മരിച്ച",
        subtitle: "145",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l145.pdf",
        isFavorite: false
    },
    {
        id: 1146,
        number: 146,
        title: "Adiyanil Vaneeduka",
        mlTitle: "അടിയാനിൽ വാണീടുക",
        subtitle: "146",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l146.pdf",
        isFavorite: false
    },
    {
        id: 1147,
        number: 147,
        title: "Swantham Ninakkini Njan",
        mlTitle: "സ്വന്തം നിനക്കിനി ഞാൻ",
        subtitle: "147",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l147.pdf",
        isFavorite: false
    },
    {
        id: 1148,
        number: 148,
        title: "Marthyanayi Daivaputhran",
        mlTitle: "മർത്യനായി ദൈവപുത്രൻ",
        subtitle: "148",
        category: "lyrics",
        pdfPath: "pdfs/lyrics/l148.pdf",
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
