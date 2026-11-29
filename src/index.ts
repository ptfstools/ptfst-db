import { generateAircraft, type Aircraft } from "./data/Aircraft.js";
import { generateAirports, type Airport, type ChartPack } from "./data/Airport.js";
import { generateFixes, type Fix } from "./data/Enroute.js";

const normalize = (value: string): string => value.trim().toUpperCase();

function requireAirport(code: string): Airport {
    const wanted = normalize(code);
    for (const airport of generateAirports()) {
        if (normalize(airport.code) === wanted) return airport;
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
        return generateFixes().filter((fix) => normalize(fix.name) === wanted);
    }
}

export { PTFSTDB };
export * from "./data/Aircraft.js";
export * from "./data/Airport.js";
export * from "./data/Enroute.js";
