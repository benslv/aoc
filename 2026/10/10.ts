import { bench, run } from "mitata";
import { readInput } from "../utils";

const input = await readInput().then((i) =>
	i
		.join("\n")
		.split("\n\n")
		.map((region) => {
			const grid = new Map<`${number},${number}`, string>();
			const lines = region.split("\n");

			for (const [y, line] of lines.entries()) {
				for (const [x, cell] of line.split("").entries()) {
					grid.set(`${y},${x}`, cell);
				}
			}

			return grid;
		})
);

function processRegion(region: Map<`${number},${number}`, string>): number {
	const robots = region
		.keys()
		.filter((k) => region.get(k) === "@")
		.map((p) => p.split(",").map(Number))
		.toArray();

	let steps = 0;

	for (const r of robots) {
		const distances = new Map<string, number>();

		distances.set(`${r[0]},${r[1]}`, 0);
		const queue = [r];

		r: while (queue.length > 0) {
			const [y, x] = queue.shift()!;

			const currentDistance = distances.get(`${y},${x}`)!;

			for (const [dy, dx] of [
				[-1, 0],
				[0, 1],
				[1, 0],
				[0, -1]
			]) {
				const ny = y + dy;
				const nx = x + dx;

				const cell = region.get(`${ny},${nx}`);

				if (cell === "#") continue;
				if (cell === "S") {
					steps += currentDistance + 1;
					break r;
				}

				if (!distances.has(`${ny},${nx}`)) {
					distances.set(`${ny},${nx}`, currentDistance + 1);
					queue.push([ny, nx]);
				}
			}
		}
	}

	return steps;
}

function partOne() {
	let answer = 1;

	for (const region of input) {
		answer *= processRegion(region);
	}

	return answer;
}

console.log(partOne());

bench("Part 1", partOne);
run();
