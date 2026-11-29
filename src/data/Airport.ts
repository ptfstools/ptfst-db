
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
}
interface Runway {
    name1: string,
    name2: string,
    width?: number,
    length: number,
    type: "concrete" | "sand" | "grass" | "water",
}
interface ChartPack {
    author: string,
    link: string,
    sids?: SID[]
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
                    link: "https://docs.google.com/document/d/1wazg7w22DMyvJdu869_BnNwvA0aR6naw9y0kKw3sNO4/edit"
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
                    sids: [
                        {
                            name: "INTER1A",
                            runways: [
                                "36L"
                            ],
                            transitions: [
                                "REAPR",
                                "LOGAN",
                                "DEATH"
                            ]        
                        },
                        {
                            name: "INTER1B",
                            runways: [
                                "36R"
                            ],
                            transitions: [
                                "REAPR",
                                "LOGAN",
                                "DEATH"
                            ]        
                        },
                        {
                            name: "INTER1C",
                            runways: [
                                "18R",
                                "18L"
                            ],
                            transitions: [
                                "REAPR",
                                "LOGAN",
                                "DEATH"
                            ]        
                        },
                        {
                            name: "KEN1A",
                            runways: [
                                "36L",
                                "36R"
                            ]       
                        },
                        {
                            name: "KEN1B",
                            runways: [
                                "18R"
                            ]   
                        },
                        {
                            name: "KEN1C",
                            runways: [
                                "18L"
                            ]       
                        },
                    ]
                },
                {
                    author: "AeroNav",
                    link: "https://aeronav.space/app#IRFD/19-01",
                    sids: [
                        {
                            name: "DARRK3",
                            runways: []
                        },
                        {
                            name: "KENED2",
                            runways: []
                        },
                        {
                            name: "LOGAN4",
                            runways: []
                        },
                        {
                            name: "OSHNN1",
                            runways: []
                        },
                        {
                            name: "ROCKFORD6",
                            runways: []
                        },
                        {
                            name: "TRAINING1",
                            runways: []
                        },
                        {
                            name: "WNNDY3",
                            runways: []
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
                            runways: []
                        },
                        {
                            name: "LARNACA1",
                            runways: []
                        },
                        {
                            name: "ODOKU1",
                            runways: []
                        },
                        {
                            name: "RENTS1",
                            runways: []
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
                        ]
                    },
                    {
                        name: "JAMSI1J",
                        runways: [
                            "06"
                        ]
                    },
                    {
                        name: "JUSTY1J",
                        runways: [
                            "06"
                        ]
                    },
                    {
                        name: "REAPR1J",
                        runways: [
                            "06"
                        ]
                    },
                    {
                        name: "ANYMS1K",
                        runways: [
                            "24"
                        ]
                    },
                    {
                        name: "JAMSI1K",
                        runways: [
                            "24"
                        ]
                    },
                    {
                        name: "JUSTY1K",
                        runways: [
                            "24"
                        ]
                    },
                    {
                        name: "REAPR1K",
                        runways: [
                            "24"
                        ]
                    },     
                ]
                },
                {
                    author: "greek_dutchman",
                    link: "https://docs.google.com/document/d/1i9q2jla0cXq6Vq-IkLihjkzqu-s3Q1e_EyPWAo3mxso/edit"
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
                            name: "MCCONNELL1",
                            runways: []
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
                            runways: []
                        },
                        {
                            name: "HAWFA1",
                            runways: []
                        },
                        {
                            name: "KENED2",
                            runways: []
                        },
                        {
                            name: "MELLOR1",
                            runways: []
                        },
                        {
                            name: "SAWPE1",
                            runways: []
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
                            name: "KINDLE1",
                            runways: []
                        },
                        {
                            name: "PAPHOS1",
                            runways: []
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
                            runways: []
                        },
                        {
                            name: "DINER2",
                            runways: []
                        },
                        {
                            name: "NARRX1",
                            runways: []
                        },
                        {
                            name: "PERTH2",
                            runways: []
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
                            name: "BARTHELEMY1",
                            runways: []
                        },
                        {
                            name: "MOUNTAIN1",
                            runways: []
                        },
                        {
                            name: "OCEAN1",
                            runways: []
                        },
                        {
                            name: "RESURGE1",
                            runways: []
                        },
                        {
                            name: "VONARX1",
                            runways: []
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
                            name: "BORDER1",
                            runways: []
                        },
                        {
                            name: "ECHHO1",
                            runways: []
                        },
                        {
                            name: "SAUTHEMPTONA1",
                            runways: []
                        },
                        {
                            name: "SAYOW1",
                            runways: []
                        },
                        {
                            name: "ZZOOO1",
                            runways: []
                        }
                    ]
                },
                {
                    author: "userwastaken, Nikita39Gamer",
                    link: "https://docs.google.com/document/d/1iRG8S9p2bq99rgnofHK6_r0jtJqgXc1bj13W0IaBSzc/edit#heading=h.hev5tuk6ocb6"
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
                            runways: []
                        },
                        {
                            name: "HONDA1",
                            runways: []
                        },
                        {
                            name: "LETSE1",
                            runways: []
                        },
                        {
                            name: "ONDER1",
                            runways: []
                        },
                        {
                            name: "TOKYO1",
                            runways: []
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
                            ]
                        },
                        {
                            name: "EURAD1W",
                            runways: [
                                "02"
                            ]
                        },
                        {
                            name: "HONDA1W",
                            runways: [
                                "02"
                            ]
                        },
                        {
                            name: "RENDR1W",
                            runways: [
                                "02"
                            ]
                        },
                        {
                            name: "ONDER1W",
                            runways: [
                                "02"
                            ]
                        },
                        {
                            name: "BLANK1X",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "EURAD1X",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "HONDA1X",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "RENDR1X",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "ONDER1X",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "BLANK1Y",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "EURAD1Y",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "HONDA1Y",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "RENDR1Y",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "ONDER1Y",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "BLANK1Z",
                            runways: [
                                "31"
                            ]
                        },
                        {
                            name: "EURAD1Z",
                            runways: [
                                "31"
                            ]
                        },
                        {
                            name: "HONDA1Z",
                            runways: [
                                "31"
                            ]
                        },
                        {
                            name: "RENDR1Z",
                            runways: [
                                "31"
                            ]
                        },
                        {
                            name: "ONDER1Z",
                            runways: [
                                "31"
                            ]
                        },
                        {
                            name: "BLANK2A",
                            runways: [
                                "02"
                            ]
                        },
                        {
                            name: "EURAD2A",
                            runways: [
                                "02"
                            ]
                        },
                        {
                            name: "HONDA2A",
                            runways: [
                                "02"
                            ]
                        },
                        {
                            name: "RENDR2A",
                            runways: [
                                "02"
                            ]
                        },
                        {
                            name: "ONDER2A",
                            runways: [
                                "02"
                            ]
                        },
                        {
                            name: "BLANK2B",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "EURAD2B",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "HONDA2B",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "RENDR2B",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "ONDER2B",
                            runways: [
                                "13"
                            ]
                        },
                        {
                            name: "BLANK2C",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "EURAD2C",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "HONDA2C",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "RENDR2C",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "ONDER2C",
                            runways: [
                                "20"
                            ]
                        },
                        {
                            name: "BLANK2D",
                            runways: [
                                "31"
                            ]
                        },
                        {
                            name: "EURAD2D",
                            runways: [
                                "31"
                            ]
                        },
                        {
                            name: "HONDA2D",
                            runways: [
                                "31"
                            ]
                        },
                        {
                            name: "RENDR2D",
                            runways: [
                                "31"
                            ]
                        },
                        {
                            name: "ONDER2D",
                            runways: [
                                "31"
                            ]
                        },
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
                            runways: []
                        },
                        {
                            name: "CELAR5",
                            runways: []
                        },
                        {
                            name: "GRINDAVIK2",
                            runways: []
                        },
                        {
                            name: "WILLG1",
                            runways: []
                        }
                    ]
                },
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
export { getAirport as findAirport, generateAirports, getAirportByName, getDefaultAirport, type Airport, type ChartPack };

