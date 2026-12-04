import { readInput } from "../utils";
import { bench, run } from "mitata";

const input = await readInput();

function zip(arrays: Array<string>) {
	return arrays[0].split("").map((_, i) => arrays.map((arr) => arr[i]));
}

function process(barcode: string) {
	let ans = 0;
	for (let n = 1; n <= barcode.length; n++) {
		const regex = new RegExp(`.{1,${n}}`, "g");

		const group = barcode.match(regex) ?? [];

		const zippedFiltered = zip(group).map((g) =>
			g.filter((x) => x !== "?" && x !== undefined)
		);

		if (zippedFiltered.every((row) => new Set(row).size <= 1)) {
			ans += n;
			break;
		}
	}

	return ans;
}

function partOne(inp: Array<string>) {
	let ans = 0;

	for (const line of inp) {
		ans += process(line);
	}

	return ans;
}

function partTwo(inp: Array<string>) {
	return process(inp.join(""));
}

console.log("Part 1:", partOne(input));
console.log("Part 2:", partTwo(input));

bench("Part 1", () => partOne(input));
bench("Part 2", () => partTwo(input));
run();
