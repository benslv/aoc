import { readInput } from "../utils";
import { bench, run } from "mitata";

const input = await readInput();

function zip(arrays: Array<string>) {
	return arrays[0].split("").map((_, i) => arrays.map((arr) => arr[i]));
}

function allSame(row: (string | undefined)[]) {
	let first: string | undefined;

	for (const c of row) {
		if (c === "?" || c === undefined) continue;
		if (first === undefined) first = c;
		else if (c !== first) return false;
	}

	return true;
}

function process(barcode: string) {
	for (let n = 1; n <= barcode.length; n++) {
		if (n === barcode.length) return n;

		const regex = new RegExp(`.{1,${n}}`, "g");

		const group = barcode.match(regex) ?? [];

		if (zip(group).every(allSame)) {
			return n;
		}
	}

	return 0;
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
