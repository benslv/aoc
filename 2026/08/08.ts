import { bench, run } from "mitata";
import { readInput } from "../utils";

const input = await readInput();

const seed = input[0].split(" ")[1];
const start = parseInt(input[1].split(" ")[2]);
const length = parseInt(input[2].split(" ")[2]);

function extend(seed: string, n: number) {
	return (
		seed +
		seed
			.slice(n - 1, 2 * n - 1)
			.split("")
			.toReversed()
			.join("")
	);
}

function partOne() {
	let seed = input[0].split(" ")[1];
	const start = parseInt(input[1].split(" ")[2]);
	const length = parseInt(input[2].split(" ")[2]);

	let n = 1;
	while (seed.length < start + length) {
		seed = extend(seed, n);
		n += 1;
	}

	return seed.slice(start - 1, start + length - 1);
}

console.log(partOne());

bench(partOne);
run();
