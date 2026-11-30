import type { GamePosition } from "./GamePosition.js";

interface Fix {
    x: number,
    y: number,
    name: string,
    game?: GamePosition
}
interface Waypoint extends Fix {

}
interface VORDME extends Fix {
    
}
interface VORTAC extends Fix {
    
}

function generateWaypoints(): Waypoint[] {
    return [
        {
            x: 1186,
            y: 201,
            name: "SHELL",
        },
        {
            x: 1582,
            y: 147,
            name: "NIKON",
        },
        {
            x: 2014,
            y: 194,
            name: "CHILY",
        },
        {
            x: 1409,
            y: 275,
            name: "SHIBA",
        },
        {
            x: 1786,
            y: 346,
            name: "LETSE",
        },
        {
            x: 2093,
            y: 345,
            name: "HONDA",
        },
        {
            x: 1484,
            y: 470,
            name: "ASTRO",
        },
        {
            x: 1304,
            y: 606,
            name: "GULEG",
        },
        {
            x: 1543,
            y: 626,
            name: "PIPER",
        },
        {
            x: 1755,
            y: 683,
            name: "ONDER",
        },
        {
            x: 1951,
            y: 635,
            name: "KNIFE",
        },
        {
            x: 1467,
            y: 816,
            name: "TUDEP",
        },
        {
            x: 2089,
            y: 818,
            name: "ALLRY",
        },
        {
            x: 2428,
            y: 346,
            name: "CRAZY",
        },
        {
            x: 2862,
            y: 397,
            name: "WOTAN",
        },
        {
            x: 3127,
            y: 487,
            name: "WAGON",
        },
        {
            x: 2603,
            y: 593,
            name: "WELLS",
        },
        {
            x: 2922,
            y: 598,
            name: "SQUID",
        },
        {
            x: 3201,
            y: 674,
            name: "ZESTA",
        },
        {
            x: 2205,
            y: 701,
            name: "TINDR",
        },
        {
            x: 2726,
            y: 793,
            name: "NOONU",
        },
        {
            x: 2864,
            y: 801,
            name: "KELLA",
        },
        {
            x: 2253,
            y: 842,
            name: "STRAX",
        },
        {
            x: 2631,
            y: 999,
            name: "TALIS",
        },
        {
            x: 2810,
            y: 971,
            name: "SISTA",
        },
        {
            x: 3319,
            y: 933,
            name: "UDMUG",
        },
        {
            x: 3020,
            y: 1057,
            name: "ROSMO",
        },
        {
            x: 3405,
            y: 1092,
            name: "LLIME",
        },
        {
            x: 2506,
            y: 1148,
            name: "CAMEL",
        },
        {
            x: 2703,
            y: 1158,
            name: "DUNKS",
        },
        {
            x: 3319,
            y: 1269,
            name: "MORRD",
        },
        {
            x: 2655,
            y: 1336,
            name: "CYRIL",
        },
        {
            x: 2915,
            y: 1525,
            name: "DOGGO",
        },
        {
            x: 3445,
            y: 1509,
            name: "ABSRS",
        },
        {
            x: 3223,
            y: 1633,
            name: "BILLO",
        },
        {
            x: 2981,
            y: 1769,
            name: "JUSTY",
        },
        {
            x: 3445,
            y: 1850,
            name: "CHAIN",
        },
        {
            x: 2622,
            y: 1940,
            name: "RENTS",
        },
        {
            x: 2410,
            y: 2037,
            name: "GRASS",
        },
        {
            x: 2857,
            y: 2143,
            name: "JACKI",
        },
        {
            x: 3220,
            y: 2143,
            name: "DEBUG",
        },
        {
            x: 3017,
            y: 2306,
            name: "BOBUX",
        },
        {
            x: 3443,
            y: 2348,
            name: "NUBER",
        },
        {
            x: 2334,
            y: 2332,
            name: "AQWRT",
        },
        {
            x: 2089,
            y: 2495,
            name: "FORIA",
        },
        {
            x: 2983,
            y: 2496,
            name: "MUONE",
        },
        {
            x: 3217,
            y: 2497,
            name: "JAZZR",
        },
        {
            x: 2441,
            y: 1535,
            name: "CAWZE",
        },
        {
            x: 2315,
            y: 1833,
            name: "ANYMS",
        },
        {
            x: 1463,
            y: 896,
            name: "GERLD",
        },
        {
            x: 1576,
            y: 924,
            name: "RENDR",
        },
        {
            x: 1840,
            y: 895,
            name: "JOOPY",
        },
        {
            x: 1689,
            y: 1032,
            name: "PROBE",
        },
        {
            x: 2007,
            y: 1047,
            name: "DINER",
        },
        {
            x: 1575,
            y: 1198,
            name: "WELSH",
        },
        {
            x: 1727,
            y: 1304,
            name: "INDEX",
        },
        {
            x: 2072,
            y: 1362,
            name: "GAVIN",
        },
        {
            x: 2380,
            y: 1367,
            name: "SILVA",
        },
        {
            x: 2218,
            y: 1470,
            name: "OCEEN",
        },
        {
            x: 1339,
            y: 1343,
            name: "ENDER",
        },
        {
            x: 1193,
            y: 1465,
            name: "SUNST",
        },
        {
            x: 1575,
            y: 1425,
            name: "KENED",
        },
        {
            x: 1987,
            y: 1536,
            name: "SETHR",
        },
        {
            x: 1353,
            y: 1566,
            name: "BUCFA",
        },
        {
            x: 1576,
            y: 1587,
            name: "KUNAV",
        },
        {
            x: 1130,
            y: 1624,
            name: "SAWPE",
        },
        {
            x: 1524,
            y: 1670,
            name: "ICTAM",
        },
        {
            x: 1675,
            y: 1643,
            name: "HAWFA",
        },
        {
            x: 1830,
            y: 1757,
            name: "QUEEN",
        },
        {
            x: 1144,
            y: 1851,
            name: "BEANS",
        },
        {
            x: 1337,
            y: 1894,
            name: "LOGAN",
        },
        {
            x: 1955,
            y: 1813,
            name: "LAVNO",
        },
        {
            x: 2040,
            y: 1779,
            name: "ATPEV",
        },
        {
            x: 2136,
            y: 1947,
            name: "JAMSI",
        },
        {
            x: 1582,
            y: 1972,
            name: "MOGTA",
        },
        {
            x: 1371,
            y: 2067,
            name: "EXMOR",
        },
        {
            x: 1658,
            y: 2125,
            name: "PEPUL",
        },
        {
            x: 1986,
            y: 2085,
            name: "GODLU",
        },
        {
            x: 2116,
            y: 2138,
            name: "LAZER",
        },
        {
            x: 1483,
            y: 2326,
            name: "EMJAY",
        },
        {
            x: 1789,
            y: 2326,
            name: "ODOKU",
        },
        {
            x: 1610,
            y: 2591,
            name: "TRELN",
        },
        {
            x: 1855,
            y: 2547,
            name: "REAPR",
        },
        {
            x: 403,
            y: 1889,
            name: "HACKE",
        },
        {
            x: 635,
            y: 1959,
            name: "GEORG",
        },
        {
            x: 877,
            y: 2041,
            name: "SEEKS",
        },
        {
            x: 346,
            y: 2165,
            name: "HECKS",
        },
        {
            x: 542,
            y: 2219,
            name: "PACKT",
        },
        {
            x: 1117,
            y: 2253,
            name: "ALDER",
        },
        {
            x: 802,
            y: 2317,
            name: "STACK",
        },
        {
            x: 526,
            y: 2452,
            name: "WASTE",
        },
        {
            x: 1078,
            y: 2427,
            name: "HOGGS",
        },
        {
            x: 977,
            y: 494,
            name: "BULLY",
        },
        {
            x: 802,
            y: 703,
            name: "FROOT",
        },
        {
            x: 1153,
            y: 763,
            name: "EURAD",
        },
        {
            x: 622,
            y: 876,
            name: "BOBOS",
        },
        {
            x: 1225,
            y: 926,
            name: "BLANK",
        },
        {
            x: 798,
            y: 969,
            name: "THENR",
        },
        {
            x: 495,
            y: 1024,
            name: "ACRES",
        },
        {
            x: 1001,
            y: 1077,
            name: "YOUTH",
        },
        {
            x: 355,
            y: 1163,
            name: "UWAIS",
        },
        {
            x: 1235,
            y: 1200,
            name: "EZYDB",
        },
        {
            x: 370,
            y: 1377,
            name: "FRANK",
        },
        {
            x: 865,
            y: 1464,
            name: "CELAR",
        },
        {
            x: 368,
            y: 1612,
            name: "THACC",
        },
        {
            x: 616,
            y: 1636,
            name: "SHREK",
        },
        {
            x: 876,
            y: 1687,
            name: "SPACE",
        },
        {
            x: 1401,
            y: 1915,
            name: "ALISO",
        },
        {
            x: 1426,
            y: 2010,
            name: "ALOHA",
        },
        {
            x: 2895,
            y: 2686,
            name: "ALTRS",
        },
        {
            x: 2444,
            y: 1000,
            name: "ANTNY",
        },
        {
            x: 2634,
            y: 2118,
            name: "ARCHI",
        },
        {
            x: 2136,
            y: 1613,
            name: "ARCUS",
        },
        {
            x: 2000,
            y: 1808,
            name: "BACHE",
        },
        {
            x: 840,
            y: 2165,
            name: "BARNI",
        },
        {
            x: 2328,
            y: 2421,
            name: "BEGLE",
        },
        {
            x: 1497,
            y: 1661,
            name: "BIGDY",
        },
        {
            x: 1930,
            y: 338,
            name: "BLOND",
        },
        {
            x: 2302,
            y: 864,
            name: "BONZA",
        },
        {
            x: 2177,
            y: 1732,
            name: "BRBIE",
        },
        {
            x: 1438,
            y: 1711,
            name: "BRDGE",
        },
        {
            x: 1993,
            y: 1790,
            name: "BRISK",
        },
        {
            x: 1931,
            y: 302,
            name: "BROWN",
        },
        {
            x: 1893,
            y: 2106,
            name: "CAHIL",
        },
        {
            x: 2182,
            y: 2413,
            name: "CANDL",
        },
        {
            x: 1815,
            y: 524,
            name: "CECIL",
        },
        {
            x: 1440,
            y: 1836,
            name: "CEMAC",
        },
        {
            x: 2479,
            y: 1739,
            name: "CLEAR",
        },
        {
            x: 1786,
            y: 2029,
            name: "CNRSE",
        },
        {
            x: 641,
            y: 1057,
            name: "COOLR",
        },
        {
            x: 2198,
            y: 1712,
            name: "CORAL",
        },
        {
            x: 2038,
            y: 1792,
            name: "COTAF",
        },
        {
            x: 1732,
            y: 460,
            name: "CREST",
        },
        {
            x: 1818,
            y: 526,
            name: "CURVY",
        },
        {
            x: 1537,
            y: 2024,
            name: "DAALE",
        },
        {
            x: 2394,
            y: 2088,
            name: "DAGAT",
        },
        {
            x: 1808,
            y: 257,
            name: "DAIYA",
        },
        {
            x: 1290,
            y: 1964,
            name: "DARRK",
        },
        {
            x: 3215,
            y: 1817,
            name: "DETOX",
        },
        {
            x: 2356,
            y: 2284,
            name: "DIDDY",
        },
        {
            x: 1667,
            y: 1938,
            name: "DIGGY",
        },
        {
            x: 1039,
            y: 1924,
            name: "DINTY",
        },
        {
            x: 3266,
            y: 1449,
            name: "DIZZI",
        },
        {
            x: 1702,
            y: 2026,
            name: "DLREY",
        },
        {
            x: 1718,
            y: 2056,
            name: "DOCKR",
        },
        {
            x: 2051,
            y: 1775,
            name: "DUNES",
        },
        {
            x: 1609,
            y: 1963,
            name: "EAGLE",
        },
        {
            x: 1593,
            y: 1535,
            name: "EASTN",
        },
        {
            x: 635,
            y: 1830,
            name: "ECHHO",
        },
        {
            x: 2969,
            y: 2263,
            name: "ESERI",
        },
        {
            x: 1606,
            y: 1943,
            name: "FABRA",
        },
        {
            x: 1672,
            y: 1584,
            name: "FISHH",
        },
        {
            x: 2065,
            y: 1780,
            name: "FISSK",
        },
        {
            x: 2198,
            y: 1712,
            name: "FLOAT",
        },
        {
            x: 2463,
            y: 2683,
            name: "FORCE",
        },
        {
            x: 2020,
            y: 2423,
            name: "FRMIC",
        },
        {
            x: 1739,
            y: 1919,
            name: "FUMBL",
        },
        {
            x: 264,
            y: 2106,
            name: "GATTO",
        },
        {
            x: 1937,
            y: 1823,
            name: "GIDDY",
        },
        {
            x: 1890,
            y: 452,
            name: "GINGR",
        },
        {
            x: 563,
            y: 1256,
            name: "GOLDN",
        },
        {
            x: 1993,
            y: 2454,
            name: "GONDO",
        },
        {
            x: 2509,
            y: 1380,
            name: "GOOSE",
        },
        {
            x: 2234,
            y: 1970,
            name: "GORDO",
        },
        {
            x: 2129,
            y: 1454,
            name: "GREEK",
        },
        {
            x: 2198,
            y: 1712,
            name: "GULLS",
        },
        {
            x: 1642,
            y: 1939,
            name: "GUPPI",
        },
        {
            x: 2128,
            y: 637,
            name: "HAIGH",
        },
        {
            x: 2213,
            y: 671,
            name: "HAVEN",
        },
        {
            x: 796,
            y: 1154,
            name: "HAWKN",
        },
        {
            x: 1694,
            y: 2208,
            name: "HAYNK",
        },
        {
            x: 1611,
            y: 1984,
            name: "HIIPR",
        },
        {
            x: 1694,
            y: 2270,
            name: "HOLTZ",
        },
        {
            x: 2743,
            y: 2421,
            name: "HUNTR",
        },
        {
            x: 915,
            y: 1277,
            name: "ICYYY",
        },
        {
            x: 1802,
            y: 1523,
            name: "IZZAT",
        },
        {
            x: 2383,
            y: 922,
            name: "JAKER",
        },
        {
            x: 498,
            y: 2091,
            name: "JETTI",
        },
        {
            x: 1449,
            y: 2289,
            name: "JUNOR",
        },
        {
            x: 1853,
            y: 551,
            name: "KAIHO",
        },
        {
            x: 2560,
            y: 2610,
            name: "KAYEE",
        },
        {
            x: 2163,
            y: 1718,
            name: "KIIPR",
        },
        {
            x: 2738,
            y: 2090,
            name: "KINDL",
        },
        {
            x: 2252,
            y: 510,
            name: "KOORI",
        },
        {
            x: 1637,
            y: 1985,
            name: "KRANG",
        },
        {
            x: 479,
            y: 2006,
            name: "KROTE",
        },
        {
            x: 1478,
            y: 1947,
            name: "KRSPI",
        },
        {
            x: 1270,
            y: 1695,
            name: "LAAMP",
        },
        {
            x: 1924,
            y: 352,
            name: "LATTE",
        },
        {
            x: 1558,
            y: 326,
            name: "LAUDA",
        },
        {
            x: 1534,
            y: 304,
            name: "LORRY",
        },
        {
            x: 1930,
            y: 2326,
            name: "LUBAN",
        },
        {
            x: 1767,
            y: 280,
            name: "LUBBY",
        },
        {
            x: 1460,
            y: 295,
            name: "LYCEE",
        },
        {
            x: 1585,
            y: 345,
            name: "LYCOS",
        },
        {
            x: 2673,
            y: 2691,
            name: "MASEV",
        },
        {
            x: 1984,
            y: 1439,
            name: "MATRX",
        },
        {
            x: 1700,
            y: 1154,
            name: "MDWAY",
        },
        {
            x: 1944,
            y: 1949,
            name: "MDWST",
        },
        {
            x: 1997,
            y: 1692,
            name: "MJSTY",
        },
        {
            x: 1761,
            y: 297,
            name: "MOCHA",
        },
        {
            x: 2449,
            y: 1783,
            name: "MOSSY",
        },
        {
            x: 2924,
            y: 2004,
            name: "MUTAN",
        },
        {
            x: 2117,
            y: 1822,
            name: "NIFTY",
        },
        {
            x: 2045,
            y: 1904,
            name: "NIXON",
        },
        {
            x: 1905,
            y: 1141,
            name: "NKITA",
        },
        {
            x: 1744,
            y: 345,
            name: "OPARL",
        },
        {
            x: 1840,
            y: 2269,
            name: "OSHNN",
        },
        {
            x: 1584,
            y: 1964,
            name: "OTTES",
        },
        {
            x: 2061,
            y: 1771,
            name: "PAYNZ",
        },
        {
            x: 1566,
            y: 2270,
            name: "PEEVE",
        },
        {
            x: 2282,
            y: 790,
            name: "PH004",
        },
        {
            x: 2485,
            y: 781,
            name: "PH005",
        },
        {
            x: 2542,
            y: 773,
            name: "PH006",
        },
        {
            x: 2587,
            y: 766,
            name: "PH007",
        },
        {
            x: 2664,
            y: 753,
            name: "PH008",
        },
        {
            x: 2653,
            y: 719,
            name: "PH009",
        },
        {
            x: 2708,
            y: 883,
            name: "PH535",
        },
        {
            x: 2495,
            y: 783,
            name: "PH545",
        },
        {
            x: 2556,
            y: 784,
            name: "PH550",
        },
        {
            x: 2590,
            y: 772,
            name: "PH555",
        },
        {
            x: 2498,
            y: 791,
            name: "PH560",
        },
        {
            x: 2246,
            y: 1983,
            name: "PMPKN",
        },
        {
            x: 1987,
            y: 1621,
            name: "POPPY",
        },
        {
            x: 2710,
            y: 2450,
            name: "PURKE",
        },
        {
            x: 2447,
            y: 842,
            name: "QUAKE",
        },
        {
            x: 1486,
            y: 2094,
            name: "QURAN",
        },
        {
            x: 1709,
            y: 1911,
            name: "REEBO",
        },
        {
            x: 1899,
            y: 1209,
            name: "RESUC",
        },
        {
            x: 2492,
            y: 930,
            name: "RG001",
        },
        {
            x: 1040,
            y: 1787,
            name: "RIZIN",
        },
        {
            x: 2057,
            y: 1763,
            name: "ROCKY",
        },
        {
            x: 2152,
            y: 1023,
            name: "ROMAN",
        },
        {
            x: 1567,
            y: 1963,
            name: "SAGES",
        },
        {
            x: 2027,
            y: 2326,
            name: "SAMPA",
        },
        {
            x: 688,
            y: 2073,
            name: "SAYOW",
        },
        {
            x: 1991,
            y: 1878,
            name: "SEBBY",
        },
        {
            x: 1518,
            y: 2137,
            name: "SHAEF",
        },
        {
            x: 580,
            y: 1299,
            name: "SKIII",
        },
        {
            x: 1497,
            y: 1326,
            name: "SKYDV",
        },
        {
            x: 2464,
            y: 875,
            name: "STEEP",
        },
        {
            x: 2428,
            y: 804,
            name: "STOPR",
        },
        {
            x: 1917,
            y: 1204,
            name: "SURGE",
        },
        {
            x: 1817,
            y: 1676,
            name: "SWEET",
        },
        {
            x: 2290,
            y: 2095,
            name: "SWIFT",
        },
        {
            x: 1574,
            y: 1989,
            name: "TIMSE",
        },
        {
            x: 2031,
            y: 1774,
            name: "TORUS",
        },
        {
            x: 1191,
            y: 1804,
            name: "TOURR",
        },
        {
            x: 2892,
            y: 1342,
            name: "TRESN",
        },
        {
            x: 1725,
            y: 1913,
            name: "TURKA",
        },
        {
            x: 668,
            y: 1387,
            name: "TVARO",
        },
        {
            x: 1728,
            y: 595,
            name: "URAGA",
        },
        {
            x: 1194,
            y: 1802,
            name: "URMOM",
        },
        {
            x: 1637,
            y: 1873,
            name: "VALLY",
        },
        {
            x: 2885,
            y: 2034,
            name: "VELRI",
        },
        {
            x: 2295,
            y: 2206,
            name: "VIILL",
        },
        {
            x: 2223,
            y: 1199,
            name: "VOICE",
        },
        {
            x: 839,
            y: 2071,
            name: "VYDDA",
        },
        {
            x: 1731,
            y: 2129,
            name: "WEILR",
        },
        {
            x: 2037,
            y: 2170,
            name: "WILEK",
        },
        {
            x: 1234,
            y: 1201,
            name: "WILLG",
        },
        {
            x: 1914,
            y: 1845,
            name: "WIPOK",
        },
        {
            x: 2132,
            y: 1556,
            name: "WNNDY",
        },
        {
            x: 1757,
            y: 1937,
            name: "ZABKI",
        },
        {
            x: 2019,
            y: 1673,
            name: "ZEPHR",
        },
        {
            x: 1950,
            y: 1809,
            name: "ZIMLO",
        },
        {
            x: 1924,
            y: 2009,
            name: "ZOOMM",
        },
        {
            x: 2378,
            y: 967,
            name: "ZUPPA",
        },
        {
            x: 613,
            y: 2229,
            name: "ZZOOO",
        },
        {
            x: 1618,
            y: 2417,
            name: "ACIDS",
        },
        {
            x: 2588,
            y: 774,
            name: "BRAIN",
        },
        {
            x: 2338,
            y: 562,
            name: "CROIS",
        },
        {
            x: 1365,
            y: 2645,
            name: "DEATH",
        },
        {
            x: 2694,
            y: 1641,
            name: "DELET",
        },
        {
            x: 959,
            y: 2653,
            name: "ROBUX",
        },
    ]
}
function generateVORDMEs(): VORDME[] {
    return [
        {
            x: 1684,
            y: 434,
            name: "HME",
        },
        {
            x: 2360,
            y: 745,
            name: "PER",
        },
        {
            x: 3183,
            y: 1329,
            name: "NJF",
        },
        {
            x: 3154,
            y: 1436,
            name: "IZO",
        },
        {
            x: 2497,
            y: 2206,
            name: "LCK",
        },
        {
            x: 2750,
            y: 2306,
            name: "PFO",
        },
        {
            x: 1373,
            y: 1719,
            name: "MLR",
        },
        {
            x: 1678,
            y: 1739,
            name: "BLA",
        },
        {
            x: 1791,
            y: 1885,
            name: "RFD",
        },
        {
            x: 1827,
            y: 2155,
            name: "TRN",
        },
        {
            x: 618,
            y: 2078,
            name: "SAU",
        },
        {
            x: 724,
            y: 1283,
            name: "GVK",
        },
    ]
}
function generateVORTACs(): VORTAC[] {
    return [
        {
            x: 2340,
            y: 563,
            name: "COC",
        },
        {
            x: 2588,
            y: 770,
            name: "BTM",
        },
        {
            x: 2436,
            y: 899,
            name: "ORG",
        },
        {
            x: 2917,
            y: 1205,
            name: "HOT",
        },
        {
            x: 2892,
            y: 1343,
            name: "TRE",
        },
        {
            x: 3265,
            y: 1450,
            name: "DIZ",
        },
        {
            x: 3214,
            y: 1818,
            name: "DET",
        },
        {
            x: 2737,
            y: 2091,
            name: "KIN",
        },
        {
            x: 2182,
            y: 2413,
            name: "CAN",
        },
        {
            x: 2258,
            y: 2565,
            name: "DIR",
        },
        {
            x: 2742,
            y: 2422,
            name: "HUT",
        },
        {
            x: 2695,
            y: 1639,
            name: "DEL",
        },
        {
            x: 2479,
            y: 1739,
            name: "CLR",
        },
        {
            x: 2152,
            y: 1023,
            name: "ROM",
        },
        {
            x: 1898,
            y: 1210,
            name: "RES",
        },
        {
            x: 2222,
            y: 1200,
            name: "VOX",
        },
        {
            x: 1458,
            y: 1976,
            name: "GRY",
        },
        {
            x: 478,
            y: 2006,
            name: "KRT",
        },
        {
            x: 840,
            y: 2164,
            name: "BAR",
        },
        {
            x: 796,
            y: 1155,
            name: "HAW",
        },
        {
            x: 562,
            y: 1257,
            name: "GOL",
        },
        {
            x: 2552,
            y: 2427,
            name: "MCD",
        },
    ]
}
function generateAirports(): Fix[] {
    return [
        {
            x: 1787,
            y: 77,
            name: "IDCS",
        },
        {
            x: 1717,
            y: 436,
            name: "ITKO",
        },
        {
            x: 1884,
            y: 226,
            name: "IBRD",
        },
        {
            x: 2425,
            y: 757,
            name: "IPPH",
        },
        {
            x: 2550,
            y: 865,
            name: "ILKL",
        },
        {
            x: 2082,
            y: 1198,
            name: "IBTH",
        },
        {
            x: 2925,
            y: 1185,
            name: "ISCM",
        },
        {
            x: 3205,
            y: 1330,
            name: "IJAF",
        },
        {
            x: 3166,
            y: 1419,
            name: "IZOL",
        },
        {
            x: 643,
            y: 2087,
            name: "ISAU",
        },
        {
            x: 1384,
            y: 1734,
            name: "IMLR",
        },
        {
            x: 1470,
            y: 1981,
            name: "IGAR",
        },
        {
            x: 1841,
            y: 1881,
            name: "IRFD",
        },
        {
            x: 1610,
            y: 1809,
            name: "IBLT",
        },
        {
            x: 2514,
            y: 2224,
            name: "ILAR",
        },
        {
            x: 2803,
            y: 2276,
            name: "IPAP",
        },
        {
            x: 2567,
            y: 2444,
            name: "IIAB",
        },
        {
            x: 1867,
            y: 2158,
            name: "ITRC",
        },
        {
            x: 756,
            y: 1062,
            name: "ITEY",
        },
        {
            x: 694,
            y: 1260,
            name: "IKFL",
        },
    ]
}

function generateFixes(): Fix[] {
    return generateWaypoints().concat(generateVORDMEs()).concat(generateVORTACs())
}
function generateFixesArp(): Fix[] {
    return generateWaypoints().concat(generateVORDMEs()).concat(generateVORTACs()).concat(generateAirports())
}

export { generateFixes, generateFixesArp, generateVORDMEs, generateVORTACs, generateWaypoints, type Fix, type VORDME, type VORTAC, type Waypoint }
