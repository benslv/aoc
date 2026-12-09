import { bench, run } from "mitata";
import { readInput } from "../utils";

const input = await readInput();

const directions: Record<string, [number, number]> = {
	N: [-1, 0],
	E: [0, 1],
	S: [1, 0],
	W: [0, -1]
};

const opposite: Record<string, string> = {
	N: "S",
	E: "W",
	S: "N",
	W: "E"
};

const tileConnections: Record<string, [string, string]> = {
	"|": ["N", "S"],
	"-": ["E", "W"],
	F: ["S", "E"],
	"7": ["S", "W"],
	L: ["N", "E"],
	J: ["N", "W"]
};

const printTime: Record<string, number> = {
	"|": 2,
	"-": 3,
	F: 5,
	"7": 7,
	L: 11,
	J: 13
};

const grid = new Map<`${number},${number}`, string>(
	input.flatMap((row, y) => row.split("").map((tile, x) => [`${y},${x}`, tile]))
);

function tileConnects(tile: string, y: number, x: number): boolean {
	for (const d of Object.keys(directions)) {
		const isTileConnectionDirection = tileConnections[tile].includes(d);

		const [ny, nx] = directions[d];
		const neighbour = grid.get(`${ny + y},${nx + x}`) ?? "#";

		if (neighbour === "#") {
			if (isTileConnectionDirection) return false;
		} else if (neighbour !== ".") {
			const neighbourConectsBack = tileConnections[neighbour].includes(
				opposite[d]
			);

			if (isTileConnectionDirection !== neighbourConectsBack) return false;
		}
	}

	return true;
}

function partOne() {
	let changed = true;

	while (changed) {
		changed = false;

		for (const [pos, tile] of grid.entries()) {
			if (tile !== ".") continue;

			const [y, x] = pos.split(",").map(Number);

			const possibleTiles = Object.keys(tileConnections).filter((t) =>
				tileConnects(t, y, x)
			);

			if (possibleTiles.length === 1) {
				grid.set(`${y},${x}`, possibleTiles[0]);
				changed = true;
			}
		}
	}

	return grid.entries().reduce((acc, [pos, tile]) => {
		const [y, x] = pos.split(",").map(Number);

		if (tile in printTime) {
			return acc + printTime[tile] * (1 + y + 1000 * x);
		}

		return acc;
	}, 0);
}

console.log("Part 1:", partOne());

bench("Part 1", partOne);
run();
