import { bench, run } from "mitata";
import { readInput } from "../utils";

const input = await readInput();
const nums = input.map(Number);

function partOne(inp: number[]) {
	const counts = Object.entries(
		inp.reduce(
			(acc, val) => {
				if (!acc[val]) {
					acc[val] = 1;
				} else {
					acc[val] += 1;
				}

				return acc;
			},
			{} as Record<number, number>
		)
	);

	const [a, b, c] = counts.toSorted((a, b) => b[1] - a[1]);

	return Number(a[0]) * Number(b[0]) * Number(c[0]);
}

function partTwo(inp: number[]) {
	const counts = Object.entries(
		inp.reduce(
			(acc, val) => {
				if (!acc[val]) {
					acc[val] = 1;
				} else {
					acc[val] += 1;
				}

				return acc;
			},
			{} as Record<number, number>
		)
	);

	const [a, b, c] = counts.toSorted((a, b) => a[1] - b[1]);

	return Number(a[0]) * Number(b[0]) * Number(c[0]);
}

console.log("Part 1:", partOne(nums));
console.log("Part 2:", partTwo(nums));

bench("Part 1", () => partOne(nums));
bench("Part 2", () => partTwo(nums));
run();
