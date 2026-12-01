import { bench, run } from "mitata";
import { readInput } from "../utils";

const input = await readInput();
const nums = input.map(Number);

function partOneAndTwo(inp: number[]) {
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
	).toSorted((a, b) => b[1] - a[1]);

	const partOne = counts.slice(0, 3).reduce((a, v) => a * Number(v[0]), 1);
	const partTwo = counts.slice(-3).reduce((a, v) => a * Number(v[0]), 1);

	return [partOne, partTwo];
}

console.log("Part 1 & 2:", partOneAndTwo(nums));

bench("Part 1 & 2", () => partOneAndTwo(nums));
run();
