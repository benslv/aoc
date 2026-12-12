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

function findClosestShelter(
	robot: [number, number],
	region: Map<`${number},${number}`, string>
) {
	let steps = 0;

	const distances = new Map<string, number>();

	distances.set(`${robot[0]},${robot[1]}`, 0);

	const queue = [robot];

	while (queue.length > 0) {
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

				return { y: ny, x: nx, steps };
			}

			if (!distances.has(`${ny},${nx}`)) {
				distances.set(`${ny},${nx}`, currentDistance + 1);
				queue.push([ny, nx]);
			}
		}
	}

	throw new Error(
		"Shelter not found. Double check one is reachable from the start coordinates?"
	);
}

type SearchNode = {
	robots: Array<[number, number]>;
	steps: number;
	score: number;
};

function heuristic(
	robots: Array<[number, number]>,
	region: Map<`${number},${number}`, string>
): number {
	let maxSteps = 0;

	for (const [y, x] of robots) {
		if (region.get(`${y},${x}`) === "S") continue;
		const { steps } = findClosestShelter([y, x], region);
		if (steps > maxSteps) maxSteps = steps;
	}

	return maxSteps;
}

function serializeRobots(robots: Array<[number, number]>): string {
	return robots.map(([y, x]) => `${y},${x}`).join("|");
}

function processRegionPartTwo(
	region: Map<`${number},${number}`, string>
): number {
	const robots = region
		.keys()
		.filter((k) => region.get(k) === "@")
		.map((p) => p.split(",").map(Number))
		.toArray() as Array<[number, number]>;

	const bestSteps = new Map<string, number>();
	const initialKey = serializeRobots(robots);
	bestSteps.set(initialKey, 0);

	const queue: Array<SearchNode> = [
		{
			robots,
			steps: 0,
			score: heuristic(robots, region)
		}
	];

	while (queue.length > 0) {
		queue.sort((a, b) => a.score - b.score);
		const { robots, steps } = queue.shift()!;
		const currentKey = serializeRobots(robots);

		if (steps > (bestSteps.get(currentKey) ?? Infinity)) {
			continue;
		}

		for (const [dy, dx] of [
			[-1, 0],
			[0, 1],
			[1, 0],
			[0, -1]
		]) {
			const nextRobots: Array<[number, number]> = [];
			const nextSteps = steps + 1;

			for (const [y, x] of robots) {
				const ny = y + dy;
				const nx = x + dx;

				if (region.get(`${ny},${nx}`) === "#") {
					nextRobots.push([y, x]);
				} else {
					nextRobots.push([ny, nx]);
				}
			}

			if (nextRobots.every(([y, x]) => region.get(`${y},${x}`) === "S")) {
				return nextSteps;
			}

			const nextKey = serializeRobots(nextRobots);
			if (nextSteps < (bestSteps.get(nextKey) ?? Infinity)) {
				bestSteps.set(nextKey, nextSteps);
				queue.push({
					robots: nextRobots,
					steps: nextSteps,
					score: nextSteps + heuristic(nextRobots, region)
				});
			}
		}
	}

	throw new Error("Assuming the input is right. This won't throw.");
}

function partOne() {
	return input.reduce(
		(ans, region) =>
			ans *
			region
				.keys()
				.filter((k) => region.get(k) === "@")
				.map((p) => p.split(",").map(Number))
				.reduce(
					(acc, r) =>
						acc + findClosestShelter(r as [number, number], region).steps,
					0
				),
		1
	);
}

function partTwo() {
	let answer = 1;

	for (const region of input) {
		answer *= processRegionPartTwo(region);
	}

	return answer;
}

console.log(partOne());
console.log(partTwo());

bench("Part 1", partOne);
bench("Part 2", partTwo);
run();
