import { readInput } from "../utils";

const functions = {
	multiply: (A: number) => (val: number) => val * A,
	divide: (A: number) => (val: number) => Math.floor(val / A),
	replace: (A: string, B: string) => (val: number) =>
		parseInt(val.toString().replaceAll(A, B), 10),
	octal: (val: number) => parseInt(val.toString(8)),
	backspace: (val: number) => Math.floor(val / 10),
	append: (A: string) => (val: number) => parseInt(val.toString() + A)
};

function toFunction(str: string) {
	if (str.startsWith("*")) {
		return functions.multiply(parseInt(str.slice(1)));
	}

	if (str.startsWith("/")) {
		return functions.divide(parseInt(str.slice(1)));
	}

	if (str.includes("->")) {
		return functions.replace(str.at(0)!, str.at(-1)!);
	}

	if (str === "oct") {
		return functions.octal;
	}

	if (str === "bksp") {
		return functions.backspace;
	}

	return functions.append(str);
}

function pipe(input: number, fns: Array<Function>, part2 = false): number {
	return fns.reduce((acc, fn) => {
		const result = fn(acc);

		if (part2 && result > 9999) return acc;

		return result;
	}, input);
}

function permutationsWithRepetition<T>(
	items: Array<T>,
	length: number
): Array<Array<T>> {
	const results: Array<Array<T>> = [];
	const current: Array<T> = [];

	function backtrack(startIndex: number): void {
		if (current.length === length) {
			results.push([...current]);
			return;
		}

		for (let i = startIndex; i < items.length; i++) {
			current.push(items[i]);
			backtrack(0);
			current.pop();
		}
	}

	backtrack(0);
	return results;
}

function permutationsUpToLength<T>(
	arr: Array<T>,
	length: number
): Array<Array<T>> {
	const combinations: Array<Array<T>> = [];

	for (let i = 0; i <= length; i++) {
		combinations.push(...permutationsWithRepetition(arr, i));
	}

	return combinations;
}

const [input] = await readInput();

const buttons = input
	.replaceAll(/[\[\]]/g, "")
	.split(" ")
	.map(toFunction);

function partOne() {
	const numbers = new Set<number>();

	const combinations = permutationsUpToLength(buttons, 3);

	for (const c of combinations) {
		const result = pipe(0, c);
		numbers.add(result);
	}

	return Array.from(numbers).reduce((acc, val) => acc + val, 0);
}

console.log(partOne());

function partTwo() {
	const numbers = new Set<number>();

	const combinations = permutationsUpToLength(buttons, 9);

	for (const c of combinations) {
		const result = pipe(0, c, true);
		numbers.add(result);
	}

	return Array.from(numbers).reduce((acc, val) => acc + val, 0);
}

console.log(partTwo());
