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

const [input] = await readInput();

const buttons = input
	.replaceAll(/[\[\]]/g, "")
	.split(" ")
	.map(toFunction);

function partOne() {
	let todo = new Set<number>([0]);
	const seen = new Set<number>([]);

	for (let i = 0; i <= 3; i++) {
		const next = new Set<number>();
		for (const num of todo) {
			seen.add(num);
			for (const button of buttons) {
				const result = button(num);

				next.add(result);
			}
		}

		todo = next;
	}

	return Array.from(seen).reduce((acc, val) => acc + val);
}

console.log("Part 1:", partOne());

function partTwo() {
	let todo = new Set<number>([0]);
	const seen = new Set<number>([]);

	while (todo.size > 0) {
		for (const num of todo) {
			seen.add(num);
			for (const button of buttons) {
				const result = button(num);

				if (result > 9999) continue;

				todo.add(result);
			}

			todo = todo.difference(seen);
		}
	}

	return Array.from(seen).reduce((acc, val) => acc + val);
}

console.log("Part 2:", partTwo());
