import type { GamePosition } from "./GamePosition.js";

interface Airport {
    code: string,
    friendlyName: string,
    groundCallsign: string,
    towerCallsigns: string[],
    hasGround: boolean,
    defaultTowerFrequency: string,
    defaultGroundFrequency: string,
    maxAcft: string,
    chartPacks: ChartPack[],
    generalInfo: string,
    runwayInfo: Runway[],
    commsInfo: string,
    topDowns?: string[],
    gamePosition?: GamePosition,
}
interface Runway {
    name1: string,
    name2: string,
    width?: number,
    length?: number,
    type: "concrete" | "sand" | "grass" | "water",
}
interface ChartPack {
    author: string,
    link: string,
    sids?: SID[],
    runways?: Runway[]
}
interface SID {
    name: string,
    runways: string[],
    transitions?: string[],
    route?: string
}

function getDefaultAirport(): Airport {
    return getAirport("IGAR")
}

function generateAirports(): Airport[] {
    return [
        {
            code: "IGAR",
            friendlyName: "Airbase Garry",
            groundCallsign: "",
            towerCallsigns: [
                "Garry Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "125.600",
            defaultGroundFrequency: "",
            maxAcft: "N/A",
            chartPacks: [
                 {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Rockford/Air%20Base%20Garry",
                    sids: []
                 },
                {
                    author: "adonnell2008",
                    link: "https://drive.google.com/file/d/1pY41x3g13W8uX2815EmHEVt4DJeO2QkK/view",
                    sids: [
                        { name: "MID 04 NORTH", runways: ["04"] },
                        { name: "MID 04 SOUTH", runways: ["04"] },
                        { name: "MID 22 NORTH", runways: ["22"] },
                        { name: "MID 22 SOUTH", runways: ["22"] }
                    ]
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "ICTAM1A",
                            runways: ["04"],
                            route: "ICTAM"
                        },
                        {
                            name: "HAWFA1A",
                            runways: ["04"],
                            route: "HAWFA"
                        },
                        {
                            name: "LAVNO1A",
                            runways: ["04"],
                            route: "MOGTA LAVNO"
                        },
                        {
                            name: "ACIDS1B",
                            runways: ["22"],
                            route: "ACIDS"
                        },
                        {
                            name: "TRELN1A",
                            runways: ["04"],
                            route: "PEPUL TRELN"
                        },
                        {
                            name: "TRELN1B",
                            runways: ["22"],
                            route: "TRELN"
                        },
                        {
                            name: "ALDER1B",
                            runways: ["22"],
                            route: "ALDER"
                        },
                        {
                            name: "SEEKS1B",
                            runways: ["22"],
                            route: "SEEKS"
                        },
                        {
                            name: "BEANS1A",
                            runways: ["04"],
                            route: "LOGAN BEANS"
                        },
                        {
                            name: "BEANS1B",
                            runways: ["22"],
                            route: "LOGAN BEANS"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Rockford PTFS\nICAO/IATA: IGAR / ABG\nLat/Long: N41° 44.6', W000° 02.0'\nElevation: 0 ft\n\nAirport Use: Military",
            runwayInfo: [
                {
                    name1: "04",
                    name2: "22",
                    length: 2980,
                    type: "concrete"
                }
			],
            commsInfo: "Garry Tower: 125.600\nRockford Centre: 124.850",
        },
        {
            code: "IJAF",
            friendlyName: "Al Najaf",
            groundCallsign: "",
            towerCallsigns: [
                "Al Najaf Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "119.100",
            defaultGroundFrequency: "",
            maxAcft: "CRJ7/Q400",
            chartPacks: [
                 {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Izolirani/AL%20Najaf",
                 },
                 {
                    author: "EzyDubbs",
                    link: "https://drive.google.com/file/d/1USL62H5M-TlF_Gk1erRGuNkBhQYuDqup/view"
                 },
                 {
                    author: "Midwest Avgeek",
                    link: "https://docs.google.com/document/d/1AAVgOdVWRAq070j-ExKGqF0lbdd2R4lzb-O3G9ISoy4/edit"
                 },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "UDMUG1A",
                            runways: ["07"],
                            route: "UDMUG"
                        },
                        {
                            name: "LLIME1A",
                            runways: ["07"],
                            route: "MORRD LLIME"
                        },
                        {
                            name: "ABSRS1A",
                            runways: ["07"],
                            route: "DIZZI ABSRS"
                        },
                        {
                            name: "BILLO1B",
                            runways: ["25"],
                            route: "IZO BILLO"
                        },
                        {
                            name: "DOGGO1B",
                            runways: ["25"],
                            route: "DOGGO"
                        },
                        {
                            name: "TRESN1B",
                            runways: ["25"],
                            route: "TRESN"
                        },
                        {
                            name: "ROSMO1A",
                            runways: ["07"],
                            route: "ROSMO"
                        },
                        {
                            name: "ROSMO1B",
                            runways: ["25"],
                            route: "ROSMO"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Izolirani PTFS\nICAO/IATA: IJAR / NJF\nLat/Long: N41° 49.4', W000° 16.4'\nElevation: 0 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "07",
                    name2: "25",
                    length: 2278,
                    type: "concrete"
                }
			],
            commsInfo: "Al Najaf Tower: 119.100\nNorsom Centre: 125.650",
        },
        {
            code: "IBAR",
            friendlyName: "Barra Airport",
            groundCallsign: "",
            towerCallsigns: [
                "Barra Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "118.750",
            defaultGroundFrequency: "",
            maxAcft: "SF50/DHC6",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Cyprus/Barra"
                },
                {
                    author: "userwastaken, din0_nuggies21",
                    link: "https://docs.google.com/document/d/1wazg7w22DMyvJdu869_BnNwvA0aR6naw9y0kKw3sNO4/edit",
                    runways: [
                        {
                            name1: "06R",
                            name2: "24L",
                            length: 1320,
                            type: "sand"
                        },
                        {
                            name1: "06C",
                            name2: "24C",
                            length: 1235,
                            type: "sand"
                        },
                        {
                            name1: "06L",
                            name2: "24R",
                            length: 1150,
                            type: "sand"
                        }
                    ]
                },
                {
                    author: "AeroSD",
                    link: "https://docs.google.com/document/d/1la_9CRWX-WQD9sHPm_LbXmxsr25o2wc8HXtz_ltRLCE/edit",
                    runways: [
                        {
                            name1: "18",
                            name2: "36",
                            type: "sand"
                        },
                        {
                            name1: "09",
                            name2: "27",
                            type: "sand"
                        },
                        {
                            name1: "14",
                            name2: "32",
                            type: "sand"
                        }
                    ]
                },
                {
                    author: "develop331",
                    link: "https://drive.google.com/file/d/1lNjFAo-60-MzkQKs8wVDhE-cymoPAEQe/view",
                    runways: [
                        {
                            name1: "01",
                            name2: "19",
                            type: "sand"
                        },
                        {
                            name1: "05",
                            name2: "23",
                            type: "sand"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Cyprus PTFS\nICAO/IATA: IBAR / BRR\nLat/Long: N41° 38.0', W000° 10.8'\nElevation: 0 ft\n\nAirport Use: Public",
            runwayInfo: [

			],
            commsInfo: "Barra Tower: 118.750\nLazarus Centre: 126.300",
        },
        {
            code: "IBLT",
            friendlyName: "Boltic Airfield",
            groundCallsign: "",
            towerCallsigns: [
                "Boltic Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "120.250",
            defaultGroundFrequency: "",
            maxAcft: "SF50/DHC6",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Rockford/Boltic%20Airfield"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "KENED1A",
                            runways: ["01"],
                            route: "ICTAM KENED"
                        },
                        {
                            name: "SETHR1A",
                            runways: ["01"],
                            route: "HAWFA SETHR"
                        },
                        {
                            name: "LAVNO1A",
                            runways: ["01"],
                            route: "BLA LAVNO"
                        },
                        {
                            name: "LAVNO1B",
                            runways: ["19"],
                            route: "RFD LAVNO"
                        },
                        {
                            name: "GODLU1A",
                            runways: ["01"],
                            route: "RFD GODLU"
                        },
                        {
                            name: "GODLU1B",
                            runways: ["19"],
                            route: "RFD GODLU"
                        },
                        {
                            name: "PEPUL1B",
                            runways: ["19"],
                            route: "MOGTA PEPUL"
                        },
                        {
                            name: "EXMOR1B",
                            runways: ["19"],
                            route: "GRY EXMOR"
                        },
                        {
                            name: "BEANS1A",
                            runways: ["01"],
                            route: "MLR BEANS"
                        },
                        {
                            name: "BEANS1B",
                            runways: ["19"],
                            route: "LOGAN BEANS"
                        },
                        {
                            name: "BUCFA1A",
                            runways: ["01"],
                            route: "ICTAM BUCFA"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Rockford PTFS\nICAO/IATA: IBLT / BOL\nLat/Long: N41° 44.8', W000° 00.9'\nElevation: 0 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "19",
                    name2: "01",
                    length: 1378,
                    type:"concrete"
                }
			],
            commsInfo: "Boltic Tower: 120.250\nRockford Centre: 124.850",
        },
        {
            code: "IRFD",
            friendlyName: "Greater Rockford",
            groundCallsign: "Rockford Ground",
            towerCallsigns: [
                "Rockford Centre",
                "Rockford Tower",
            ],
            hasGround: true,
            defaultTowerFrequency: "124.850",
            defaultGroundFrequency: "120.400",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Rockford/Greater%20Rockford",
                    sids: []
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#IRFD/19-01",
                    sids: [
                        {
                            name: "DARRK3",
                            runways: ["07L", "07C", "07R", "25L", "25C", "25R"],
                            transitions: ["SPACE", "SEEKS"],
                            route: "DARRK"
                        },
                        {
                            name: "KENED2",
                            runways: ["07L", "07C", "07R", "25L", "25C", "25R"],
                            transitions: ["RENDR", "JOOPY", "DINER"],
                            route: "KENED"
                        },
                        {
                            name: "LOGAN4",
                            runways: ["25L", "25C", "25R"],
                            transitions: ["RENDR", "DINER"],
                            route: "LOGAN"
                        },
                        {
                            name: "OSHNN1",
                            runways: ["25L", "25C", "25R"],
                            transitions: ["SILVA", "CYRIL", "GRASS"],
                            route: "OSHNN"
                        },
                        {
                            name: "RFD6",
                            runways: ["07L", "07C", "07R", "25L", "25C", "25R"]
                        },
                        {
                            name: "TRN1",
                            runways: ["25L", "25C", "25R"],
                            transitions: ["SILVA", "CYRIL", "GRASS"]
                        },
                        {
                            name: "WNNDY3",
                            runways: ["07L", "07C", "07R"],
                            transitions: ["OCEEN", "SILVA"],
                            route: "WNNDY"
                        }
                    ]
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "INDEX1A",
                            runways: ["07C", "07L", "07R"],
                            route: "HAWFA INDEX"
                        },
                        {
                            name: "INDEX1B",
                            runways: ["25C", "25L", "25R"],
                            route: "HAWFA INDEX"
                        },
                        {
                            name: "SETHR1A",
                            runways: ["07C", "07L", "07R"],
                            route: "LAVNO SETHR"
                        },
                        {
                            name: "JAMSI1A",
                            runways: ["07C", "07L", "07R"],
                            route: "JAMSI"
                        },
                        {
                            name: "LAZER1A",
                            runways: ["07C", "07L", "07R"],
                            route: "LAZER"
                        },
                        {
                            name: "ODOKU1B",
                            runways: ["25C", "25L", "25R"],
                            route: "TRN ODOKU"
                        },
                        {
                            name: "PEPUL1B",
                            runways: ["25C", "25L", "25R"],
                            route: "PEPUL"
                        },
                        {
                            name: "LOGAN1B",
                            runways: ["25C", "25L", "25R"],
                            route: "MOGTA LOGAN"
                        },
                        {
                            name: "ICTAM1A",
                            runways: ["07C", "07L", "07R"],
                            route: "QUEEN ICTAM"
                        },
                        {
                            name: "ICTAM1B",
                            runways: ["25C", "25L", "25R"],
                            route: "BLA ICTAM"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Rockford PTFS\nICAO/IATA: IRFD / RFD\nLat/Long: N41° 43.3', W000° 01.4'\nElevation: 0 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "25R",
                    name2: "07L",
                    length: 3408,
                    type: "concrete"
                },
                {
                    name1: "25C",
                    name2: "07C",
                    length: 3680,
                    type: "concrete"
                },            
                {
                    name1: "25L",
                    name2: "07R",
                    length: 3917,
                    type: "concrete"
                }
			],
            commsInfo: "Rockford Ground: 120.400\nRockford Tower: 118.100\nRockford Centre: 124.850",
            topDowns: [
                "IGAR",
                "IMLR",
                "IBLT",
                "ITRC"
            ]
        },
        {
            code: "IHEN",
            friendlyName: "Henstridge Airfield",
            groundCallsign: "",
            towerCallsigns: [
                "Henstridge Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "130.250",
            defaultGroundFrequency: "",
            maxAcft: "SF50/DHC6",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Cyprus/Henstridge"
                },
                {
                    author: "StasON_Topp",
                    link: "https://docs.google.com/document/d/1N_BRPg5vrUXyuh0StsqVJ9woOAe_w6iMgaVzsuSfKQQ/edit",
                    sids: [
                        { name: "AQWRT1A", runways: ["17"], route: "AQWRT" },
                        { name: "FORIA1A", runways: ["17"], route: "FORIA" },
                        { name: "AQWRT1B", runways: ["35"], route: "AQWRT" },
                        { name: "FORIA1B", runways: ["35"], route: "FORIA" }
                    ]
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "GRASS1B",
                            runways: ["35"],
                            route: "AQWRT GRASS"
                        },
                        {
                            name: "KINDL1A",
                            runways: ["17"],
                            route: "MCD KINDL"
                        },
                        {
                            name: "KINDL1B",
                            runways: ["35"],
                            route: "LCK KINDL"
                        },
                        {
                            name: "HUNTR1A",
                            runways: ["17"],
                            route: "MCD HUNTR"
                        },
                        {
                            name: "HUNTR1B",
                            runways: ["35"],
                            route: "MCD HUNTR"
                        },
                        {
                            name: "MASEV1A",
                            runways: ["17"],
                            route: "MASEV"
                        },
                        {
                            name: "REAPR1B",
                            runways: ["35"],
                            route: "CANDL REAPR"
                        },
                        {
                            name: "LAZER1B",
                            runways: ["35"],
                            route: "AQWRT LAZER"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Rockford PTFS\nICAO/IATA: IHEN / HEN\nLat/Long: N41° 37.0', W000° 07.6'\nElevation: 1 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "17",
                    name2: "35",
                    length: 1170,
                    type: "concrete"
                }
			],
            commsInfo: "Henstridge Tower: 130.250\nLazarus Centre: 126.300",
        },
        {
            code: "IZOL",
            friendlyName: "Izolirani Intl.",
            groundCallsign: "Izolirani Ground",
            towerCallsigns: [
                "Norsom Centre",
                "Izolirani Centre",
                "Izolirani Tower",
            ],
            hasGround: true,
            defaultTowerFrequency: "125.650",
            defaultGroundFrequency: "121.900",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Izolirani/Izolirani"
                },
                {
                    author: "sanderli25",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Izolirani/Izolirani"
                },
                {
                    author: "userwastaken",
                    link: "https://docs.google.com/document/d/1WGSfuBNWxn4WxVBtEFF3ZYboNIh21Fcqrm9AtSXnq_4/edit#heading=h.ydxas8subl85"
                },
                {
                    author: "Midwest Avgeek",
                    link: "https://docs.google.com/document/d/19f9w2uE7vqwLBLlbKrfc8_NZlEcDr4I34SKGN0dfub0/edit"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "ROSMO1B",
                            runways: ["28"],
                            route: "ROSMO"
                        },
                        {
                            name: "LLIME1A",
                            runways: ["10"],
                            route: "MORRD LLIME"
                        },
                        {
                            name: "ABSRS1A",
                            runways: ["10"],
                            route: "DIZZI ABSRS"
                        },
                        {
                            name: "CHAIN1A",
                            runways: ["10"],
                            route: "BILLO CHAIN"
                        },
                        {
                            name: "DETOX1A",
                            runways: ["10"],
                            route: "BILLO DETOX"
                        },
                        {
                            name: "JUSTY1A",
                            runways: ["10"],
                            route: "JUSTY"
                        },
                        {
                            name: "JUSTY1B",
                            runways: ["28"],
                            route: "JUSTY"
                        },
                        {
                            name: "CYRIL1B",
                            runways: ["28"],
                            route: "TRESN CYRIL"
                        },
                        {
                            name: "DUNKS1B",
                            runways: ["28"],
                            route: "TRESN DUNKS"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Izolirani PTFS\nICAO/IATA: IZOL / IZO\nLat/Long: N41° 48.1', W000° 16.1'\nElevation: 0 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "10",
                    name2: "28",
                    length: 4375,
                    type: "concrete"
                }
			],
            commsInfo: "Izolirani Ground: 121.900\nIzolirani Tower: 118.700\nNorsom Centre: 125.650",
            topDowns: [
                "IJAF",
                "ISCM"
            ]
        },
        {
            code: "ILAR",
            friendlyName: "Larnaca Intl.",
            groundCallsign: "Larnaca Ground",
            towerCallsigns: [
                "Lazarus Centre",
                "Larnaca Centre",
                "Larnaca Tower",
            ],
            hasGround: true,
            defaultTowerFrequency: "126.300",
            defaultGroundFrequency: "119.400",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Cyprus/Larnaca"
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#ILAR/19-01",
                    sids: [
                        {
                            name: "GRASS1",
                            runways: ["24"],
                            transitions: ["ANYMS", "RENTS"],
                            route: "GRASS"
                        },
                        {
                            name: "LCK1",
                            runways: ["06", "24"]
                        },
                        {
                            name: "ODOKU1",
                            runways: ["06", "24"],
                            route: "ODOKU",
                            transitions: ["LAZER"]
                        },
                        {
                            name: "RENTS1",
                            runways: ["06"],
                            transitions: ["CAWZE", "ANYMS", "JUSTY"],
                            route: "RENTS"
                        }
                    ]
                },
                {
                    author: "Aloha516",
                    link: "https://docs.google.com/document/d/1Hat4-PSwd9L0tWKaofTEQH-egoJLw7pzvgCo2RHO0cE/edit"
                }, 
                {
                    author: "makiwasmyidea",
                    link: "https://docs.google.com/document/d/11Wvou24H_RgUIn5VwJoQ5w4tnE5JZbtYTTbkuRDvtHk/edit"
                },
                {
                    author: "userwastaken, Nikita39Gamer",
                    link: "https://docs.google.com/document/d/1DXI4DGpc2UMl7bHrPygf3_oHAZ68UDe5X4boa2teIw8/edit",
                    sids: [{
                        name: "ANYMS1J",
                        runways: [
                            "06"
                        ],
                        route: "ANYMS"
                    },
                    {
                        name: "JAMSI1J",
                        runways: [
                            "06"
                        ],
                        route: "JAMSI"
                    },
                    {
                        name: "JUSTY1J",
                        runways: [
                            "06"
                        ],
                        route: "JUSTY"
                    },
                    {
                        name: "REAPR1J",
                        runways: [
                            "06"
                        ],
                        route: "REAPR"
                    },
                    {
                        name: "ANYMS1L",
                        runways: [
                            "24"
                        ],
                        route: "ANYMS"
                    },
                    {
                        name: "JAMSI1L",
                        runways: [
                            "24"
                        ],
                        route: "JAMSI"
                    },
                    {
                        name: "JUSTY1L",
                        runways: [
                            "24"
                        ],
                        route: "JUSTY"
                    },
                    {
                        name: "REAPR1L",
                        runways: [
                            "24"
                        ],
                        route: "REAPR"
                    },     
                ]
                },
                {
                    author: "greek_dutchman",
                    link: "https://docs.google.com/document/d/1i9q2jla0cXq6Vq-IkLihjkzqu-s3Q1e_EyPWAo3mxso/edit"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "CLEAR1A",
                            runways: ["06"],
                            route: "GRASS CLEAR"
                        },
                        {
                            name: "CLEAR1B",
                            runways: ["24"],
                            route: "GRASS CLEAR"
                        },
                        {
                            name: "KINDL1A",
                            runways: ["06"],
                            route: "KINDL"
                        },
                        {
                            name: "JACKI1A",
                            runways: ["06"],
                            route: "JACKI"
                        },
                        {
                            name: "HUNTR1A",
                            runways: ["06"],
                            route: "HUNTR"
                        },
                        {
                            name: "FORCE1A",
                            runways: ["06"],
                            route: "MCD FORCE"
                        },
                        {
                            name: "FORCE1B",
                            runways: ["24"],
                            route: "MCD FORCE"
                        },
                        {
                            name: "CANDL1B",
                            runways: ["24"],
                            route: "AQWRT CANDL"
                        },
                        {
                            name: "LAZER1B",
                            runways: ["24"],
                            route: "LAZER"
                        },
                        {
                            name: "ANYMS1A",
                            runways: ["06"],
                            route: "GRASS ANYMS"
                        },
                        {
                            name: "ANYMS1B",
                            runways: ["24"],
                            route: "GRASS ANYMS"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Cyprus PTFS\nICAO/IATA: ILAR / LCA\nLat/Long: N41° 39.5', E000° 08.8'\nElevation: 1 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "06",
                    name2: "24",
                    length: 3355,
                    type: "concrete"
                }
			],
            commsInfo: "Larnaca Ground: 119.400\nLarnaca Tower: 121.200\nLazarus Centre: 126.300",
            topDowns: [
                "IBAR",
                "IHEN",
                "IIAB",
                "IPAP"
            ]
        },
        {
            code: "ILKL",
            friendlyName: "Lukla Airport",
            groundCallsign: "",
            towerCallsigns: [
                "Lukla Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "120.150",
            defaultGroundFrequency: "",
            maxAcft: "LJ45/DHC6",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Perth/Lukla"
                },
                {
                    author: "EkayDuhh, Kita",
                    link: "https://docs.google.com/document/d/1AKiBFBU1rz4D-HOWmMZ9VzaxCa1UednCUy-rwLwkFuQ/edit",
                    sids: [
                        { name: "WELLS1A", runways: ["09"], route: "ORG WELLS" },
                        { name: "NOONU1A", runways: ["09"], route: "ORG NOONU" },
                        { name: "KELLA1A", runways: ["09"], route: "ORG KELLA" },
                        { name: "SISTA1A", runways: ["09"], route: "ORG SISTA" },
                        { name: "TALIS1A", runways: ["09"], route: "ORG TALIS" },
                        { name: "STRAX1A", runways: ["09"], route: "ORG STRAX" },
                        { name: "TINDR1A", runways: ["09"], route: "ORG TINDR" }
                    ]
                }
            ],
            generalInfo: "Location: Perth PTFS\nICAO/IATA: ILKL / LUA\nLat/Long: N41° 54.4', E000° 09.2'\nElevation: 954 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "09",
                    name2: "27",
                    length: 1303,
                    type: "concrete"
                }
			],
            commsInfo: "Lukla Tower: 120.150\nPerth Centre: 135.250",
        },
        {
            code: "IIAB",
            friendlyName: "McConnell AFB",
            groundCallsign: "",
            towerCallsigns: [
                "McConnell Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "127.250",
            defaultGroundFrequency: "",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Cyprus/McConnell"
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#IIAB/39-01",
                    sids: [
                        {
                            name: "IAB1",
                            runways: ["09L", "09R", "27L", "27R"],
                            transitions: ["ANYMS", "RENTS", "JAMSI", "GRASS", "JACKI"]
                        }
                    ]
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "GRASS1B",
                            runways: ["27L", "27R"],
                            route: "LCK GRASS"
                        },
                        {
                            name: "KINDL1A",
                            runways: ["09L", "09R"],
                            route: "PFO KINDL"
                        },
                        {
                            name: "MUONE1A",
                            runways: ["09L", "09R"],
                            route: "HUNTR MUONE"
                        },
                        {
                            name: "MASEV1A",
                            runways: ["09L", "09R"],
                            route: "MASEV"
                        },
                        {
                            name: "CANDL1B",
                            runways: ["27L", "27R"],
                            route: "CANDL"
                        },
                        {
                            name: "LAZER1B",
                            runways: ["27L", "27R"],
                            route: "AQWRT LAZER"
                        }
                    ]
                }
            ],
            generalInfo: "",
            runwayInfo: [
                {name1:"27L",name2:"09R",length:4329,type:"concrete"},
                {name1:"27R",name2:"09L",length:4329,type:"concrete"}
            ],
            commsInfo: "McConnell Tower: 127.250\nLazarus Centre: 126.300"
        },
        {
            code: "IMLR",
            friendlyName: "Mellor",
            groundCallsign: "",
            towerCallsigns: [
                "Mellor Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "133.850",
            defaultGroundFrequency: "",
            maxAcft: "B787/A350/MD11",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Rockford/Mellor"
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#IMLR/29-01",
                    sids: [
                        {
                            name: "BEANS3",
                            runways: ["25"],
                            transitions: ["SPACE", "SEEKS"],
                            route: "BEANS"
                        },
                        {
                            name: "HAWFA1",
                            runways: ["07", "25"],
                            transitions: ["OCEEN", "ANYMS"],
                            route: "HAWFA"
                        },
                        {
                            name: "KENED2",
                            runways: ["07", "25"],
                            transitions: ["RENDR", "DINER"],
                            route: "KENED"
                        },
                        {
                            name: "MLR1",
                            runways: ["07", "25"]
                        },
                        {
                            name: "SAWPE1",
                            runways: ["07"],
                            transitions: ["SPACE", "BEANS"],
                            route: "SAWPE"
                        }
                    ]
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "ENDER1A",
                            runways: ["07"],
                            route: "BUCFA ENDER"
                        },
                        {
                            name: "KENED1A",
                            runways: ["07"],
                            route: "KENED"
                        },
                        {
                            name: "HAWFA1A",
                            runways: ["07"],
                            route: "ICTAM HAWFA"
                        },
                        {
                            name: "MOGTA1A",
                            runways: ["07"],
                            route: "MOGTA"
                        },
                        {
                            name: "EXMOR1B",
                            runways: ["25"],
                            route: "LOGAN EXMOR"
                        },
                        {
                            name: "SEEKS1B",
                            runways: ["25"],
                            route: "BEANS SEEKS"
                        },
                        {
                            name: "SPACE1B",
                            runways: ["25"],
                            route: "SAWPE SPACE"
                        },
                        {
                            name: "SUNST1A",
                            runways: ["07"],
                            route: "BUCFA SUNST"
                        },
                        {
                            name: "SUNST1B",
                            runways: ["25"],
                            route: "SUNST"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Rockford PTFS\nICAO/IATA: IMLR / MEL\nLat/Long: N41° 43.3', W000° 00.1'\nElevation: 0 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "07",
                    name2: "25",
                    length: 2997,
                    type: "concrete"
                }
			],
            commsInfo: "Mellor Tower: 133.850\nRockford Centre: 124.850",
        },
        {
            code: "IPAP",
            friendlyName: "Paphos",
            groundCallsign: "",
            towerCallsigns: [
                "Paphos Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "119.900",
            defaultGroundFrequency: "",
            maxAcft: "B787/A350/MD11",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Cyprus/Paphos"
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#IPAP/29-01",
                    sids: [
                        {
                            name: "KIN1",
                            runways: ["17", "35"],
                            transitions: ["ANYMS", "RENTS", "GRASS", "DEL", "JUSTY"]
                        },
                        {
                            name: "PFO1",
                            runways: ["17", "35"]
                        }
                    ]
                },
                {
                    author: "sanderli25",
                    link: "https://drive.google.com/file/d/1feK0t-bD79o5PJTPlOhfe_0agf83xt9y/view"
                },
                {
                    author: "playevator",
                    link: "https://docs.google.com/presentation/d/1OTeilcBnK6c5MJuhMTcBu03cauV5dKokGkAsrGdD3sg/edit#slide=id.g23c6c35c134_1_0"
                },
                {
                    author: "sweet_kid",
                    link: "https://drive.google.com/file/d/1Ckwrvr93OBZxEfpSwTzc75ALkCmjqsqr/view"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "JUSTY1B",
                            runways: ["35"],
                            route: "KINDL JUSTY"
                        },
                        {
                            name: "DETOX1B",
                            runways: ["35"],
                            route: "JACKI DETOX"
                        },
                        {
                            name: "DEBUG1A",
                            runways: ["17"],
                            route: "BOBUX DEBUG"
                        },
                        {
                            name: "DEBUG1B",
                            runways: ["35"],
                            route: "JACKI DEBUG"
                        },
                        {
                            name: "MUONE1A",
                            runways: ["17"],
                            route: "MUONE"
                        },
                        {
                            name: "ALTRS1A",
                            runways: ["17"],
                            route: "HUNTR ALTRS"
                        },
                        {
                            name: "FORCE1A",
                            runways: ["17"],
                            route: "MCD FORCE"
                        },
                        {
                            name: "AQWRT1A",
                            runways: ["17"],
                            route: "MCD AQWRT"
                        },
                        {
                            name: "AQWRT1B",
                            runways: ["35"],
                            route: "LCK AQWRT"
                        },
                        {
                            name: "RENTS1B",
                            runways: ["35"],
                            route: "KINDL RENTS"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Cyprus PTFS\nICAO/IATA: IPAP / PFO\nLat/Long: N41° 39.3', E000° 12.1'\nElevation: 95 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "17",
                    name2: "35",
                    length: 3404,
                    type: "concrete"
                }
			],
            commsInfo: "Paphos Tower: 119.900\nLazarus Centre: 126.300",
        },
        {
            code: "IPPH",
            friendlyName: "Perth",
            groundCallsign: "Perth Ground",
            towerCallsigns: [
                "Perth Centre",
                "Perth Tower",
            ],
            hasGround: true,
            defaultTowerFrequency: "135.250",
            defaultGroundFrequency: "121.700",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Perth/Perth",
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#IPPH/19-01",
                    sids: [
                        {
                            name: "CAMEL2",
                            runways: ["11", "29", "33"],
                            route: "CAMEL",
                            transitions: ["TINDR", "NOONU", "STRAX", "TALIS"]
                        },
                        {
                            name: "DINER2",
                            runways: ["11", "29", "33"],
                            route: "DINER",
                            transitions: ["TINDR", "NOONU", "STRAX", "TALIS"]
                        },
                        {
                            name: "NARXX1",
                            runways: ["11", "29", "33"],
                            transitions: ["TINDR", "NOONU", "STRAX", "TALIS"]
                        },
                        {
                            name: "PER2",
                            runways: ["11", "15", "29", "33"],
                            transitions: ["ROSMO", "CAMEL", "CYRIL"]
                        }
                    ]
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "CRAZY1C",
                            runways: ["29"],
                            route: "CROIS CRAZY"
                        },
                        {
                            name: "CRAZY1D",
                            runways: ["33"],
                            route: "CROIS CRAZY"
                        },
                        {
                            name: "WOTAN1A",
                            runways: ["11"],
                            route: "WELLS WOTAN"
                        },
                        {
                            name: "WOTAN1D",
                            runways: ["33"],
                            route: "WELLS WOTAN"
                        },
                        {
                            name: "NOONU1A",
                            runways: ["11"],
                            route: "BRAIN NOONU"
                        },
                        {
                            name: "NOONU1B",
                            runways: ["15"],
                            route: "BRAIN NOONU"
                        },
                        {
                            name: "TALIS1A",
                            runways: ["11"],
                            route: "TALIS"
                        },
                        {
                            name: "TALIS1B",
                            runways: ["15"],
                            route: "ORG TALIS"
                        },
                        {
                            name: "CAMEL1A",
                            runways: ["11"],
                            route: "ORG CAMEL"
                        },
                        {
                            name: "CAMEL1B",
                            runways: ["15"],
                            route: "ORG CAMEL"
                        },
                        {
                            name: "ROMAN1A",
                            runways: ["11"],
                            route: "ORG ROMAN"
                        },
                        {
                            name: "ROMAN1B",
                            runways: ["15"],
                            route: "STRAX ROMAN"
                        },
                        {
                            name: "ROMAN1C",
                            runways: ["29"],
                            route: "STRAX ROMAN"
                        },
                        {
                            name: "ROMAN1D",
                            runways: ["33"],
                            route: "STRAX ROMAN"
                        },
                        {
                            name: "ALLRY1B",
                            runways: ["15"],
                            route: "STRAX ALLRY"
                        },
                        {
                            name: "ALLRY1C",
                            runways: ["29"],
                            route: "STRAX ALLRY"
                        },
                        {
                            name: "ALLRY1D",
                            runways: ["33"],
                            route: "TINDR ALLRY"
                        },
                        {
                            name: "HONDA1C",
                            runways: ["29"],
                            route: "CROIS HONDA"
                        },
                        {
                            name: "HONDA1D",
                            runways: ["33"],
                            route: "CROIS HONDA"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Perth PTFS\nICAO/IATA: IPPH / PER\nLat/Long: N41° 55.7', E000° 7.7'\nElevation: 26 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "11",
                    name2: "29",
                    length: 4375,
                    type: "concrete"
                },
                {
                    name1: "15",
                    name2: "33",
                    length: 3660,
                    type: "concrete"
                }
			],
            commsInfo: "Perth Ground: 121.700\nPerth Tower: 127.400\nPerth Centre: 135.250",
            topDowns: [
                "ILKL"
            ]
        },
        {
            code: "ISCM",
            friendlyName: "RAF Scampton",
            groundCallsign: "",
            towerCallsigns: [
                "Scampton Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "121.300",
            defaultGroundFrequency: "",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Izolirani/RAF%20Scampton"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "KELLA1B",
                            runways: ["31"],
                            route: "SISTA KELLA"
                        },
                        {
                            name: "UDMUG1A",
                            runways: ["13"],
                            route: "ROSMO UDMUG"
                        },
                        {
                            name: "UDMUG1B",
                            runways: ["31"],
                            route: "ROSMO UDMUG"
                        },
                        {
                            name: "MORRD1A",
                            runways: ["13"],
                            route: "MORRD"
                        },
                        {
                            name: "DIZZI1A",
                            runways: ["13"],
                            route: "DIZZI"
                        },
                        {
                            name: "DOGGO1A",
                            runways: ["13"],
                            route: "TRESN DOGGO"
                        },
                        {
                            name: "CYRIL1B",
                            runways: ["31"],
                            route: "CYRIL"
                        },
                        {
                            name: "CAMEL1B",
                            runways: ["31"],
                            route: "DUNKS CAMEL"
                        },
                        {
                            name: "TALIS1B",
                            runways: ["31"],
                            route: "TALIS"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Izolirania PTFS\nICAO/IATA: ISCM / SCT\nLat/Long: N41° 51.1', E000° 13.3'\nElevation: 0 ft\n\nAirport Use: Military",
            runwayInfo: [
                {
                    name1: "13",
                    name2: "31",
                    length: 1812,
                    type: "concrete"
                }
			],
            commsInfo: "Scampton Tower: 121.300\nNorsom Centre: 125.650",
        },
        {
            code: "IDCS",
            friendlyName: "Saba Airport",
            groundCallsign: "",
            towerCallsigns: [
                "Saba Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "118.250",
            defaultGroundFrequency: "",
            maxAcft: "SF50/DHC6",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Orenji/Saba"
                },
                {
                    author: "MR. GEARZ",
                    link: "https://docs.google.com/document/d/17-uqDqJ1YzxvZDwtlduM8hGdPH-kCNxoDxdfBHoOhzE/edit"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "CHILY1A",
                            runways: ["07"],
                            route: "CHILY"
                        },
                        {
                            name: "HONDA1A",
                            runways: ["07"],
                            route: "CHILY HONDA"
                        },
                        {
                            name: "PIPER1A",
                            runways: ["07"],
                            route: "LETSE PIPER"
                        },
                        {
                            name: "PIPER1B",
                            runways: ["25"],
                            route: "LETSE PIPER"
                        },
                        {
                            name: "SHIBA1B",
                            runways: ["25"],
                            route: "NIKON SHIBA"
                        },
                        {
                            name: "SHELL1B",
                            runways: ["25"],
                            route: "NIKON SHELL"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Orenji PTFS\nICAO/IATA: IDCS / SAB\nLat/Long: N41° 03.0', E000° 1.0'\nElevation: 65 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "07",
                    name2: "25",
                    length: 750,
                    type: "concrete"
                }
			],
            commsInfo: "Saba Tower: 118.250\nTokyo Control: 132.300",
        },
        {
            code: "IBTH",
            friendlyName: "Saint Barthelemy",
            groundCallsign: "",
            towerCallsigns: [
                "Sotaf Centre",
                "Saint Barthelemy Centre",
                "Saint Barthelemy Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "128.600",
            defaultGroundFrequency: "",
            maxAcft: "CRJ7/Q400",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Saint%20Barthelemy/Saint%20Barthelemy"
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#IBTH/19-01",
                    sids: [
                        {
                            name: "SBH1",
                            runways: ["09", "27"]
                        },
                        {
                            name: "MONTN1",
                            runways: ["09"],
                            transitions: ["DINER", "ROM", "OCEEN"]
                        },
                        {
                            name: "OCEAN1",
                            runways: ["27"],
                            transitions: ["ROM", "DINER", "OCEEN"]
                        },
                        {
                            name: "RES1",
                            runways: ["27"],
                            transitions: ["PIPER", "PROBE", "WELSH", "INDEX", "EASTN"]
                        },
                        {
                            name: "VOX1",
                            runways: ["09"],
                            transitions: ["TALIS", "CAMEL", "DUNKS", "CYRIL"]
                        }
                    ]
                },
                {
                    author: "sweet_kid",
                    link: "https://drive.google.com/file/d/1OSWgKHBnu8ch3sP68erv8_nVcAFIY7CQ/view"
                },
                {
                    author: "playevator",
                    link: "https://drive.google.com/file/d/1OakBVh551I5OmqO05KdEFAF9LcjscaGs/view"
                },
                {
                    author: "snowfrfr",
                    link: "https://docs.google.com/presentation/d/1qJjS4HnvnP1u0j6ESnOqb-sGJIO_B0jFh1h10vsFWv0/edit#slide=id.p"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "ALLRY1B",
                            runways: ["27"],
                            route: "DINER ALLRY"
                        },
                        {
                            name: "STRAX1A",
                            runways: ["09"],
                            route: "ROMAN STRAX"
                        },
                        {
                            name: "STRAX1B",
                            runways: ["27"],
                            route: "DINER STRAX"
                        },
                        {
                            name: "CAMEL1A",
                            runways: ["09"],
                            route: "VOICE CAMEL"
                        },
                        {
                            name: "OCEEN1A",
                            runways: ["09"],
                            route: "OCEEN"
                        },
                        {
                            name: "OCEEN1B",
                            runways: ["27"],
                            route: "GAVIN OCEEN"
                        },
                        {
                            name: "SETHR1A",
                            runways: ["09"],
                            route: "GAVIN SETHR"
                        },
                        {
                            name: "SETHR1B",
                            runways: ["27"],
                            route: "GAVIN SETHR"
                        },
                        {
                            name: "KENED1B",
                            runways: ["27"],
                            route: "RESUC KENED"
                        },
                        {
                            name: "INDEX1B",
                            runways: ["27"],
                            route: "RESUC INDEX"
                        },
                        {
                            name: "JOOPY1B",
                            runways: ["27"],
                            route: "DINER JOOPY"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Saint Barthélemy PTFS\nICAO/IATA: IBTH / SBH\nLat/Long: N41° 50.8', E000° 4.2'\nElevation: 9 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "09",
                    name2: "27",
                    length: 1547,
                    type: "concrete"
                }
			],
            commsInfo: "Saint Barthelemy Tower: 118.600\nSotaf Centre: 128.600",
            topDowns: [
                "ISKP"
            ]
        },
        {
            code: "ISAU",
            friendlyName: "Sauthemptona Airport",
            groundCallsign: "",
            towerCallsigns: [
                "Brighton Control",
                "Sauthemptona Centre",
                "Sauthemptona Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "127.825",
            defaultGroundFrequency: "",
            maxAcft: "A320/B737/MD90",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Sauthemptona/Sauthemptona"
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#ISAU/19-01",
                    sids: [
                        {
                            name: "BRDR1",
                            runways: ["08", "26"],
                            transitions: ["SAWPE", "BEANS"]
                        },
                        {
                            name: "ECHHO1",
                            runways: ["08", "26"],
                            transitions: ["THACC", "SPACE"],
                            route: "ECHHO"
                        },
                        {
                            name: "SAU1",
                            runways: ["08", "26"],
                            transitions: ["THACC", "SHREK", "SPACE", "BEANS", "ALDER"]
                        },
                        {
                            name: "SAYOW1",
                            runways: ["08"],
                            transitions: ["GODLU", "ODOKU"],
                            route: "SAYOW"
                        },
                        {
                            name: "ZZOOO1",
                            runways: ["26"],
                            transitions: ["GODLU", "ODOKU"],
                            route: "ZZOOO"
                        }
                    ]
                },
                {
                    author: "userwastaken, Nikita39Gamer",
                    link: "https://docs.google.com/document/d/1iRG8S9p2bq99rgnofHK6_r0jtJqgXc1bj13W0IaBSzc/edit#heading=h.hev5tuk6ocb6"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "SHREK1A",
                            runways: ["08"],
                            route: "GEORG SHREK"
                        },
                        {
                            name: "SHREK1B",
                            runways: ["26"],
                            route: "KROTE SHREK"
                        },
                        {
                            name: "THACC1A",
                            runways: ["08"],
                            route: "GEORG THACC"
                        },
                        {
                            name: "THACC1B",
                            runways: ["26"],
                            route: "KROTE THACC"
                        },
                        {
                            name: "SPACE1A",
                            runways: ["08"],
                            route: "GEORG SPACE"
                        },
                        {
                            name: "SPACE1B",
                            runways: ["26"],
                            route: "KROTE SPACE"
                        },
                        {
                            name: "BEANS1A",
                            runways: ["08"],
                            route: "SEEKS BEANS"
                        },
                        {
                            name: "BEANS1B",
                            runways: ["26"],
                            route: "PACKT BARNI BEANS"
                        },
                        {
                            name: "SAWPE1A",
                            runways: ["08"],
                            route: "SEEKS BEANS SAWPE"
                        },
                        {
                            name: "SAWPE1B",
                            runways: ["26"],
                            route: "PACKT BARNI BEANS SAWPE"
                        },
                        {
                            name: "ALDER1A",
                            runways: ["08"],
                            route: "BARNI ALDER"
                        },
                        {
                            name: "ALDER1B",
                            runways: ["26"],
                            route: "PACKT STACK ALDER"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Sauthemptona PTFS\nICAO/IATA: ISAU / SAU\nLat/Long: N41° 41.0', W000° 11.5'\nElevation: 1 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "08",
                    name2: "26",
                    length: 2554,
                    type: "concrete"
                }
			],
            commsInfo: "Sauthemptona Tower: 118.200\nBrighton Control: 127.825",
        },
        {
            code: "ISKP",
            friendlyName: "Skopelos Airfield",
            groundCallsign: "",
            towerCallsigns: [
                "Skopelos Centre",
                "Skopelos Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "123.250",
            defaultGroundFrequency: "",
            maxAcft: "SF50/DHC6",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Skopelos/Skopelos%20Airfield"
                },
                {
                    author: "Alisoe",
                    link: "https://drive.google.com/file/d/1Z9cGKwezwV_LL1tz0Uf257__fOexgvd7/view",
                    sids: [
                        { name: "OCEEN1V", runways: ["05"], route: "OCEEN" },
                        { name: "CAWZE1V", runways: ["05"], route: "CAWZE" },
                        { name: "DEL1V", runways: ["05"], route: "DEL" },
                        { name: "CLR1V", runways: ["05"], route: "CLR" },
                        { name: "ANYMS1V", runways: ["05"], route: "ANYMS" },
                        { name: "OCEEN1L", runways: ["23"], route: "OCEEN" },
                        { name: "CAWZE1L", runways: ["23"], route: "CAWZE" },
                        { name: "DEL1L", runways: ["23"], route: "DEL" },
                        { name: "CLR1L", runways: ["23"], route: "CLR" },
                        { name: "ANYMS1L", runways: ["23"], route: "ANYMS" }
                    ]
                },
                {
                    author: "AvCharts (JTV13)",
                    link: "https://drive.google.com/file/d/1xtKNluEwvTmuFLCs1_1lE5lYmdNBH66D/view",
                    sids: [
                        { name: "SKP1", runways: ["05", "23"] }
                    ]
                },
                {
                    author: "tiaguinho_2009",
                    link: "https://drive.google.com/file/d/1BEaoKLa9hvXCPPKdkc4IGa9Wc22OXr0s/view",
                    sids: [
                        { name: "ANYMS2C", runways: ["05"], route: "ANYMS" },
                        { name: "CAWZE5V", runways: ["05"], route: "CAWZE" },
                        { name: "ANYMS2B", runways: ["23"], route: "ANYMS" },
                        { name: "CAWZE5E", runways: ["23"], route: "CAWZE" }
                    ]
                }
            ],
            generalInfo: "Location: Skopelos PTFS\nICAO/IATA: ISKP / SKO\nLat/Long: N41° 45.5', E000° 10.2'\nElevation: 0 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "05",
                    name2: "23",
                    length: 636,
                    type: "grass"
                }
			],
            commsInfo: "Skopelos Tower: 123.250\nSotaf Centre: 128.600",
        },
        {
            code: "ITKO",
            friendlyName: "Tokyo",
            groundCallsign: "Tokyo Ground",
            towerCallsigns: [
                "Tokyo Centre",
                "Tokyo Control",
                "Tokyo Tower",
            ],
            hasGround: true,
            defaultTowerFrequency: "132.300",
            defaultGroundFrequency: "118.225",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Orenji/Tokyo"
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#ITKO/19-01",
                    sids: [
                        {
                            name: "ASTRO1",
                            runways: ["02", "31"],
                            transitions: ["BLANK", "ONDER", "PROBE", "DINER"],
                            route: "ASTRO"
                        },
                        {
                            name: "HONDA1",
                            runways: ["02", "20"],
                            route: "HONDA",
                            transitions: ["LETSE"]
                        },
                        {
                            name: "LETSE1",
                            runways: ["02"],
                            transitions: ["RENDR", "PROBE", "DINER"],
                            route: "LETSE"
                        },
                        {
                            name: "ONDER1",
                            runways: ["13", "20"],
                            transitions: ["PROBE", "DINER"],
                            route: "ONDER"
                        },
                        {
                            name: "TOKYO1",
                            runways: ["02", "13", "20", "31"],
                            transitions: ["ASTRO", "ONDER", "PIPER"]
                        }
                    ]
                },
                {
                    author: "Nikita39Gamer, userwastaken",
                    link: "https://drive.google.com/file/d/12D4LEcKJiMkh9u7i1kEih54dYSAFQHRG/view",
                    sids: [
                        {
                            name: "BLANK1W",
                            runways: [
                                "02"
                            ],
                            route: "BLANK"
                        },
                        {
                            name: "EURAD1W",
                            runways: [
                                "02"
                            ],
                            route: "EURAD"
                        },
                        {
                            name: "HONDA1W",
                            runways: [
                                "02"
                            ],
                            route: "HONDA"
                        },
                        {
                            name: "RENDR1W",
                            runways: [
                                "02"
                            ],
                            route: "RENDR"
                        },
                        {
                            name: "ONDER1W",
                            runways: [
                                "02"
                            ],
                            route: "ONDER"
                        },
                        {
                            name: "BLANK1X",
                            runways: [
                                "13"
                            ],
                            route: "BLANK"
                        },
                        {
                            name: "EURAD1X",
                            runways: [
                                "13"
                            ],
                            route: "EURAD"
                        },
                        {
                            name: "HONDA1X",
                            runways: [
                                "13"
                            ],
                            route: "HONDA"
                        },
                        {
                            name: "RENDR1X",
                            runways: [
                                "13"
                            ],
                            route: "RENDR"
                        },
                        {
                            name: "ONDER1X",
                            runways: [
                                "13"
                            ],
                            route: "ONDER"
                        },
                        {
                            name: "BLANK1Y",
                            runways: [
                                "20"
                            ],
                            route: "BLANK"
                        },
                        {
                            name: "EURAD1Y",
                            runways: [
                                "20"
                            ],
                            route: "EURAD"
                        },
                        {
                            name: "HONDA1Y",
                            runways: [
                                "20"
                            ],
                            route: "HONDA"
                        },
                        {
                            name: "RENDR1Y",
                            runways: [
                                "20"
                            ],
                            route: "RENDR"
                        },
                        {
                            name: "ONDER1Y",
                            runways: [
                                "20"
                            ],
                            route: "ONDER"
                        },
                        {
                            name: "BLANK1Z",
                            runways: [
                                "31"
                            ],
                            route: "BLANK"
                        },
                        {
                            name: "EURAD1Z",
                            runways: [
                                "31"
                            ],
                            route: "EURAD"
                        },
                        {
                            name: "HONDA1Z",
                            runways: [
                                "31"
                            ],
                            route: "HONDA"
                        },
                        {
                            name: "RENDR1Z",
                            runways: [
                                "31"
                            ],
                            route: "RENDR"
                        },
                        {
                            name: "ONDER1Z",
                            runways: [
                                "31"
                            ],
                            route: "ONDER"
                        },
                        {
                            name: "BLANK2A",
                            runways: [
                                "02"
                            ],
                            route: "BLANK"
                        },
                        {
                            name: "EURAD2A",
                            runways: [
                                "02"
                            ],
                            route: "EURAD"
                        },
                        {
                            name: "HONDA2A",
                            runways: [
                                "02"
                            ],
                            route: "HONDA"
                        },
                        {
                            name: "RENDR2A",
                            runways: [
                                "02"
                            ],
                            route: "RENDR"
                        },
                        {
                            name: "ONDER2A",
                            runways: [
                                "02"
                            ],
                            route: "ONDER"
                        },
                        {
                            name: "BLANK2B",
                            runways: [
                                "13"
                            ],
                            route: "BLANK"
                        },
                        {
                            name: "EURAD2B",
                            runways: [
                                "13"
                            ],
                            route: "EURAD"
                        },
                        {
                            name: "HONDA2B",
                            runways: [
                                "13"
                            ],
                            route: "HONDA"
                        },
                        {
                            name: "RENDR2B",
                            runways: [
                                "13"
                            ],
                            route: "RENDR"
                        },
                        {
                            name: "ONDER2B",
                            runways: [
                                "13"
                            ],
                            route: "ONDER"
                        },
                        {
                            name: "BLANK2C",
                            runways: [
                                "20"
                            ],
                            route: "BLANK"
                        },
                        {
                            name: "EURAD2C",
                            runways: [
                                "20"
                            ],
                            route: "EURAD"
                        },
                        {
                            name: "HONDA2C",
                            runways: [
                                "20"
                            ],
                            route: "HONDA"
                        },
                        {
                            name: "RENDR2C",
                            runways: [
                                "20"
                            ],
                            route: "RENDR"
                        },
                        {
                            name: "ONDER2C",
                            runways: [
                                "20"
                            ],
                            route: "ONDER"
                        },
                        {
                            name: "BLANK2D",
                            runways: [
                                "31"
                            ],
                            route: "BLANK"
                        },
                        {
                            name: "EURAD2D",
                            runways: [
                                "31"
                            ],
                            route: "EURAD"
                        },
                        {
                            name: "HONDA2D",
                            runways: [
                                "31"
                            ],
                            route: "HONDA"
                        },
                        {
                            name: "RENDR2D",
                            runways: [
                                "31"
                            ],
                            route: "RENDR"
                        },
                        {
                            name: "ONDER2D",
                            runways: [
                                "31"
                            ],
                            route: "ONDER"
                        },
                    ]
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "NIKON1A",
                            runways: ["02"],
                            route: "NIKON"
                        },
                        {
                            name: "NIKON1D",
                            runways: ["31"],
                            route: "NIKON"
                        },
                        {
                            name: "CHILY1A",
                            runways: ["02"],
                            route: "LETSE CHILY"
                        },
                        {
                            name: "CHILY1B",
                            runways: ["13"],
                            route: "LETSE CHILY"
                        },
                        {
                            name: "HONDA1A",
                            runways: ["02"],
                            route: "LETSE HONDA"
                        },
                        {
                            name: "HONDA1B",
                            runways: ["13"],
                            route: "LETSE HONDA"
                        },
                        {
                            name: "KNIFE1B",
                            runways: ["13"],
                            route: "KNIFE"
                        },
                        {
                            name: "KNIFE1C",
                            runways: ["20"],
                            route: "KNIFE"
                        },
                        {
                            name: "JOOPY1B",
                            runways: ["13"],
                            route: "ONDER JOOPY"
                        },
                        {
                            name: "JOOPY1C",
                            runways: ["20"],
                            route: "ONDER JOOPY"
                        },
                        {
                            name: "GULEG1C",
                            runways: ["20"],
                            route: "PIPER GULEG"
                        },
                        {
                            name: "GULEG1D",
                            runways: ["31"],
                            route: "ASTRO GULEG"
                        },
                        {
                            name: "BULLY1A",
                            runways: ["02"],
                            route: "SHIBA BULLY"
                        },
                        {
                            name: "BULLY1C",
                            runways: ["20"],
                            route: "ASTRO BULLY"
                        },
                        {
                            name: "BULLY1D",
                            runways: ["31"],
                            route: "ASTRO BULLY"
                        },
                        {
                            name: "SHIBA1A",
                            runways: ["02"],
                            route: "SHIBA"
                        },
                        {
                            name: "SHIBA1D",
                            runways: ["31"],
                            route: "SHIBA"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Orenji PTFS\nICAO/IATA: ITKO / HND\nLat/Long: N41° 59.2', W000° 00.2'\nElevation: 1 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "02",
                    name2: "20",
                    length: 3754,
                    type: "concrete"
                },
                {
                    name1: "13",
                    name2: "31",
                    length: 4850,
                    type: "concrete"
                }
			],
            commsInfo: "Tokyo Ground: 118.225\nTokyo Tower: 118.800\nTokyo Control: 132.300",
            topDowns: [
                "IDCS",
                "IBRD"
            ]
        },
        {
            code: "IBRD",
            friendlyName: "Bird Island",
            groundCallsign: "",
            towerCallsigns: [
                "Bird Island Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "118.350",
            defaultGroundFrequency: "",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Orenji/Bird%20Island"
                },
            ],
            generalInfo: "Location: Orenji PTFS\nICAO: IBRD\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "08",
                    name2: "26",
                    length: 1137,
                    type: "concrete"
                }
            ],
            commsInfo: "Bird Island Tower: 118.350\nTokyo Control: 132.300",
        },
        {
            code: "IKFL",
            friendlyName: "Keflavik",
            groundCallsign: "Keflavik Ground",
            towerCallsigns: [
                "Keflavik Centre",
                "Keflavik Control",
                "Keflavik Tower",
            ],
            hasGround: true,
            defaultTowerFrequency: "126.750",
            defaultGroundFrequency: "121.750",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Grindavik/Keflavik"
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#IKFL/19-01",
                    sids: [
                        {
                            name: "BLANK1",
                            runways: ["07", "16", "25", "34"],
                            route: "BLANK"
                        },
                        {
                            name: "CELAR5",
                            runways: ["07", "16", "25", "34"],
                            transitions: ["SUNST", "SAWPE", "SPACE"],
                            route: "CELAR"
                        },
                        {
                            name: "GVK2",
                            runways: ["07", "16", "25", "34"]
                        },
                        {
                            name: "WILLG1",
                            runways: ["07", "16", "25", "34"],
                            route: "WILLG"
                        }
                    ]
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "THENR1A",
                            runways: ["07"],
                            route: "HAWKN THENR"
                        },
                        {
                            name: "THENR1D",
                            runways: ["34"],
                            route: "HAWKN THENR"
                        },
                        {
                            name: "YOUTH1A",
                            runways: ["07"],
                            route: "HAWKN YOUTH"
                        },
                        {
                            name: "YOUTH1D",
                            runways: ["34"],
                            route: "HAWKN YOUTH"
                        },
                        {
                            name: "SUNST1A",
                            runways: ["07"],
                            route: "SUNST"
                        },
                        {
                            name: "SUNST1B",
                            runways: ["16"],
                            route: "CELAR SUNST"
                        },
                        {
                            name: "SPACE1A",
                            runways: ["07"],
                            route: "CELAR SPACE"
                        },
                        {
                            name: "SPACE1B",
                            runways: ["16"],
                            route: "CELAR SPACE"
                        },
                        {
                            name: "SHREK1B",
                            runways: ["16"],
                            route: "SHREK"
                        },
                        {
                            name: "SHREK1C",
                            runways: ["25"],
                            route: "SHREK"
                        },
                        {
                            name: "THACC1B",
                            runways: ["16"],
                            route: "THACC"
                        },
                        {
                            name: "THACC1C",
                            runways: ["25"],
                            route: "THACC"
                        },
                        {
                            name: "THACC1D",
                            runways: ["34"],
                            route: "GOLDN THACC"
                        },
                        {
                            name: "FRANK1B",
                            runways: ["16"],
                            route: "FRANK"
                        },
                        {
                            name: "FRANK1C",
                            runways: ["25"],
                            route: "FRANK"
                        },
                        {
                            name: "FRANK1D",
                            runways: ["34"],
                            route: "GOLDN FRANK"
                        },
                        {
                            name: "ACRES1C",
                            runways: ["25"],
                            route: "GOLDN ACRES"
                        },
                        {
                            name: "ACRES1D",
                            runways: ["34"],
                            route: "ACRES"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Grindavik PTFS\nICAO/IATA: IKFL / KEF\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "07",
                    name2: "25",
                    length: 3471,
                    type: "concrete"
                },
                {
                    name1: "16",
                    name2: "34",
                    length: 3471,
                    type: "concrete"
                }
            ],
            commsInfo: "Keflavik Ground: 121.750\nKeflavik Tower: 118.300\nKeflavik Control: 126.750",
            topDowns: [
                "ITEY"
            ]
        },
        {
            code: "ITEY",
            friendlyName: "Pingeyri",
            groundCallsign: "",
            towerCallsigns: [
                "Pingeyri Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "119.425",
            defaultGroundFrequency: "",
            maxAcft: "N/A",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Grindavik/Pingeyri"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "BLANK1A",
                            runways: ["13"],
                            route: "YOUTH BLANK"
                        },
                        {
                            name: "SUNST1A",
                            runways: ["13"],
                            route: "HAWKN SUNST"
                        },
                        {
                            name: "CELAR1A",
                            runways: ["13"],
                            route: "GVK CELAR"
                        },
                        {
                            name: "FRANK1A",
                            runways: ["13"],
                            route: "GOLDN FRANK"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Grindavik PTFS\nICAO/IATA: ITEY / TEY\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "13",
                    name2: "31",
                    length: 1387,
                    type: "concrete"
                }
            ],
            commsInfo: "Pingeyri Tower: 119.425\nKeflavik Control: 126.750",
        },
        {
            code: "ITRC",
            friendlyName: "Training Centre",
            groundCallsign: "",
            towerCallsigns: [
                "Training Centre Tower",
            ],
            hasGround: false,
            defaultTowerFrequency: "119.150",
            defaultGroundFrequency: "",
            maxAcft: "C172",
            chartPacks: [
                {
                    author: "Official",
                    link: "https://github.com/Treelon/ptfs-charts/tree/main/Rockford/Training%20Center"
                },
                {
                    author: "24scope",
                    link: "https://24scope.zedruc.net",
                    sids: [
                        {
                            name: "LAVNO1B",
                            runways: ["36"],
                            route: "LAVNO"
                        },
                        {
                            name: "JAMSI1B",
                            runways: ["36"],
                            route: "GODLU JAMSI"
                        },
                        {
                            name: "LAZER1A",
                            runways: ["18"],
                            route: "LAZER"
                        },
                        {
                            name: "LAZER1B",
                            runways: ["36"],
                            route: "GODLU LAZER"
                        },
                        {
                            name: "FORIA1A",
                            runways: ["18"],
                            route: "FORIA"
                        },
                        {
                            name: "REAPR1A",
                            runways: ["18"],
                            route: "ODOKU REAPR"
                        },
                        {
                            name: "ACIDS1A",
                            runways: ["18"],
                            route: "ODOKU ACIDS"
                        },
                        {
                            name: "EXMOR1B",
                            runways: ["36"],
                            route: "PEPUL EXMOR"
                        },
                        {
                            name: "MOGTA1B",
                            runways: ["36"],
                            route: "MOGTA"
                        }
                    ]
                }
            ],
            generalInfo: "Location: Rockford PTFS\nICAO/IATA: ITRC / TRN\nLat/Long: N41° 41.2', E000° 00.3'\nElevation: 80 ft\n\nAirport Use: Public",
            runwayInfo: [
                {
                    name1: "18",
                    name2: "36",
                    length: 1286,
                    type: "concrete"
                }
			],
            commsInfo: "Training Centre Tower: 119.150\nRockford Centre: 124.850",
        }
    ]
}


function getAirport(code: string): Airport {
    let found = false;
    let a = null;
    generateAirports().forEach(airport => {
        if (found) {
            return
        }
        if (airport.code == code) {
            a = airport
            found = true
        }
    })
    return a != null ? a : getDefaultAirport()
}

function getAirportByName(name: string): Airport | undefined {
    let found = false;
    let a = undefined;
    generateAirports().forEach(airport => {
        if (found) {
            return
        }
        if (airport.friendlyName == name) {
            a = airport
            found = true
        }
    })
    return a
}
export { getAirport as findAirport, generateAirports, getAirportByName, getDefaultAirport, type Airport, type ChartPack, type Runway, type SID };

