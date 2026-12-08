import { bench, run } from "mitata";
import { readInput } from "../utils";

const input = await readInput();

type Coord = {
	x: number;
	y: number;
};

function between(a: string, b: string): Coord | false {
	const aCoords = knownCoordinates.get(a);
	const bCoords = knownCoordinates.get(b);

	if (!aCoords || !bCoords) return false;

	return { x: (aCoords.x + bCoords.x) / 2, y: (aCoords.y + bCoords.y) / 2 };
}

function from(letter: string, x: number, y: number): Coord | false {
	const letterCoords = knownCoordinates.get(letter);

	if (!letterCoords) return false;

	return { x: letterCoords.x + x, y: letterCoords.y + y };
}
const knownCoordinates = new Map<string, Coord>();

// Add all known coordinates
for (const line of input.filter((l) => l.includes(" is at "))) {
	const [letter, coords] = line.split(" is at ");
	const [x, y] = coords.split(",").map(Number);

	knownCoordinates.set(letter, { x, y });
}

function partOne() {
	// WARNING: Lazy!
	// Loop through all instructions as many times as needed until we know where everything is.
	while (!knownCoordinates.has("SHOVEL")) {
		for (const rule of input.filter((l) => !l.includes(" is at "))) {
			const [letter, rest] = rule.split(" is ");

			if (rest.includes(" from ")) {
				const [pos, otherLetter] = rest.split(" from ");
				const [x, y] = pos.split(",").map(Number);

				const coords = from(otherLetter, x, y);

				if (coords) {
					knownCoordinates.set(letter, coords);
				}
			}
			if (rest.includes("between")) {
				const [, A, B] = rest.match(/between ([A-Z]+) and ([A-Z]+)/) ?? [];

				const coords = between(A, B);

				if (coords) {
					knownCoordinates.set(letter, coords);
				}
			}
		}
	}

	return knownCoordinates.get("SHOVEL");
}

console.log("Part 1:", partOne());

bench("Part 1", partOne);
run();
