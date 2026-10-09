import { generateAircraft, type Aircraft } from "./data/Aircraft";
import {
	generateAirports,
	type Airport,
	type ChartPack,
} from "./data/Airport";
import { generateFixes, type Fix } from "./data/Enroute";

class PTFSTDB {
	getCharts(code: string): ChartPack[] {
		const airport: Airport = this.findAirport(code);
		return airport.chartPacks;
	}

	getAirport(code: string): Airport {
		return this.findAirport(code);
	}

	getAircraft(icao: string): Aircraft[] {
		const normalizedIcao: string = icao.trim().toUpperCase();
		return generateAircraft().filter(
			(aircraft) => aircraft.icao.toUpperCase() === normalizedIcao,
		);
	}

	getEnroute(name: string): Fix[] {
		const normalizedName: string = name.trim().toUpperCase();
		return generateFixes().filter(
			(fix) => fix.name.toUpperCase() === normalizedName,
		);
	}

	private findAirport(code: string): Airport {
		const normalizedCode: string = code.trim().toUpperCase();
		const airport = generateAirports().find(
			(candidate) => candidate.code.toUpperCase() === normalizedCode,
		);

		if (!airport) {
			throw new Error(`No airport found for code: ${code}`);
		}

		return airport;
	}

}

export { PTFSTDB };
export * from "./data/Aircraft";
export * from './data/Airport';
export * from "./data/Enroute";
