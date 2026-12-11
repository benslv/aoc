import assert from "assert";
import { bench, run } from "mitata";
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

	const width = Math.sqrt(map.size);

	// Find all corners.
	const corners = map
		.entries()
		.filter(([, connections]) => connections.size === 2)
		.toArray();

	// Pick one of the corners.
	const [firstCornerId] = corners.at(0)!;

	// Get distances to all points from that corner.
	const firstCornerDistances = getShortestDistancesFromLight(
		map,
		firstCornerId
	);

	const [adjacentCornerId] = corners.find(
		([id]) => firstCornerDistances.get(id) === width - 1
	)!;

	const adjacentCornerDistances = getShortestDistancesFromLight(
		map,
		adjacentCornerId
	);

	const [centralLightId] = firstCornerDistances
		.entries()
		.find(
			([id, distance]) =>
				distance === width - 1 && adjacentCornerDistances.get(id) === distance
		)!;

	return centralLightId;
}

function getShortestDistancesFromLight(
	map: Map<string, Set<string>>,
	lightId: string
): Map<string, number> {
	const distances = new Map<string, number>();

	distances.set(lightId, 0);

	const queue = [lightId];

	while (queue.length > 0) {
		const current = queue.shift()!;
		const currentDist = distances.get(current)!;
		const neighbours = map.get(current);

		if (!neighbours) continue;

		for (const n of neighbours) {
			if (!distances.has(n)) {
				distances.set(n, currentDist + 1);
				queue.push(n);
			}
		}
	}

	return distances;
}

function partTwo() {
	const map = makeConnectionMap(input);

	const width = Math.sqrt(map.size);

	// Find all corners.
	const corners = map
		.entries()
		.filter(([, connections]) => connections.size === 2)
		.toArray();

	// Pick one of the corners.
	const [firstCornerId] = corners.at(0)!;

	// Get distances to all points from that corner.
	const firstCornerDistances = getShortestDistancesFromLight(
		map,
		firstCornerId
	);

	const [adjacentCornerId] = corners.find(
		([id]) => firstCornerDistances.get(id) === width - 1
	)!;

	const adjacentCornerDistances = getShortestDistancesFromLight(
		map,
		adjacentCornerId
	);

	const toCoords = (id: string) => {
		const d1 = firstCornerDistances.get(id);
		const d2 = adjacentCornerDistances.get(id);

		assert.ok(d1 && d2);

		const x = (width - 1 + d1 - d2) / 2;
		const y = d1 - x;
	};
}

console.log("Part 1:", partOne());
// partTwo();

bench("Part 1", partOne);
run();
