import { generateAircraft, type Aircraft } from "./data/Aircraft.js";
import { generateAirports, type Airport, type ChartPack, type Runway } from "./data/Airport.js";
import { generateFixes, type Fix } from "./data/Enroute.js";
import { airportGamePositions, chartToGame, fixGamePositions, type GamePosition } from "./data/GamePosition.js";

const normalize = (value: string): string => value.trim().toUpperCase();

function withGamePosition(airport: Airport): Airport {
    const gamePosition = airportGamePositions[normalize(airport.code)];
    return gamePosition ? { ...airport, gamePosition } : airport;
}

function withGame(fix: Fix): Fix {
    return { ...fix, game: fixGamePositions[normalize(fix.name)] ?? chartToGame(fix) };
}

function requireAirport(code: string): Airport {
    const wanted = normalize(code);
    for (const airport of generateAirports()) {
        if (normalize(airport.code) === wanted) return withGamePosition(airport);
    }
    throw new Error(`No airport found for code: ${code}`);
}

function hasCode(aircraft: Aircraft, wanted: string): boolean {
    return [aircraft.icao, ...(aircraft.aliases ?? [])].some((code) => normalize(code) === wanted);
}

class PTFSTDB {
    getAirport(code: string): Airport {
        return requireAirport(code);
    }

    getCharts(code: string): ChartPack[] {
        return requireAirport(code).chartPacks;
    }

    getRunways(code: string, author?: string): Runway[] {
        const airport = requireAirport(code);
        if (author === undefined) return airport.runwayInfo;
        const wanted = normalize(author);
        const pack = airport.chartPacks.find((chartPack) => normalize(chartPack.author) === wanted);
        return pack?.runways ?? airport.runwayInfo;
    }

    getAircraft(icao: string): Aircraft[] {
        const wanted = normalize(icao);
        return generateAircraft().filter((aircraft) => hasCode(aircraft, wanted));
    }

    getAircraftByType(aircraftType: string): Aircraft | undefined {
        const wanted = normalize(aircraftType);
        return generateAircraft().find((aircraft) => aircraft.aircraftType !== undefined && normalize(aircraft.aircraftType) === wanted);
    }

    getEnroute(name: string): Fix[] {
        const wanted = normalize(name);
        return generateFixes().filter((fix) => normalize(fix.name) === wanted).map(withGame);
    }

    getGamePosition(name: string): GamePosition | undefined {
        const wanted = normalize(name);
        return airportGamePositions[wanted] ?? this.getEnroute(wanted)[0]?.game;
    }
}

export { PTFSTDB };
export * from "./data/Aircraft.js";
export * from "./data/Airport.js";
export * from "./data/Enroute.js";
export * from "./data/GamePosition.js";
