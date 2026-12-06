import { bench } from "mitata";
import { readInput } from "../utils";

const input = await readInput();

function makeConnectionMap(input: Array<string>) {
	const map = new Map<string, Set<string>>();

	for (const line of input) {
		const [light, connections] = line.split("-");

		if (!map.has(light)) {
			map.set(light, new Set());
		}

		for (const c of connections.split(",")) {
			if (!map.has(c)) {
				map.set(c, new Set());
			}

			map.get(light)!.add(c);
			map.get(c)!.add(light);
		}
	}

	return map;
}

function partOne() {
	const map = makeConnectionMap(input);

	while (map.size > 1) {
		const toDelete = new Set<string>();
		for (const [light, connections] of map.entries()) {
			if (connections.size < 4) {
				toDelete.add(light);
			}
		}

		for (const light of toDelete) {
			for (const c of map.get(light)!) {
				map.get(c)?.delete(light);
			}

			map.delete(light);
		}
	}

	return map.keys().toArray().at(0);
}

function partTwo() {
	const map = makeConnectionMap(input);

	const grid = new Map<number, `${number},${number}`>();

	// Get the width and height to prevent us placing lights OOB.
	// Should help for corners and edges?
	const width = Math.sqrt(map.size);
	const height = width;

	// Take one corner and define it to be top left.
	// We can figure out transformations later.
	const topLeftCorner = map
		.entries()
		.filter(([_, connections]) => connections.size === 2)
		.take(1)
		.toArray();

	console.log(topLeftCorner);
}

// console.log("Part 1:", partOne());
partTwo();

bench("Part 1", partOne);
// run();
