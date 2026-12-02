import { bench, run } from "mitata";
import { readInput } from "../utils";

const [input] = await readInput();

const CHAR_INDEX: Record<string, number> = {
	r: 0,
	o: 1,
	y: 2,
	g: 3,
	b: 4,
	v: 5
};

function getDistance(p: number, w: number) {
	if (w > p) {
		return w - p;
	} else if (w < p) {
		return CHAR_INDEX["v"] - p + w + 1;
	} else {
		return Object.keys(CHAR_INDEX).length;
	}
}

function partOne(inp: string) {
	let distance = 0;
	let position = 0;

	for (const waypoint of inp) {
		const waypointPos = CHAR_INDEX[waypoint];
		distance += getDistance(position, waypointPos);

		position = waypointPos;
	}

	return distance;
}

function partTwo(inp: string) {
	let distance = 0;
	let position = 0;

	let i = inp;

	while (i.length > 0) {
		const chars = new Set(i);

		let bestDistance = 0;
		let bestChar = "";

		for (const c of chars) {
			const d = getDistance(position, CHAR_INDEX[c]);

			if (d > bestDistance) {
				bestDistance = d;
				bestChar = c;
			}
		}

		distance += bestDistance;
		position = CHAR_INDEX[bestChar];

		i = i.replace(bestChar, "");
	}

	return distance;
}

console.log("Part 1:", partOne(input));
console.log("Part 2:", partTwo(input));

bench("Part 1:", () => partOne(input));
bench("Part 2:", () => partTwo(input));
run();
