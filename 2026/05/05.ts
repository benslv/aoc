import { bench, run } from "mitata";
import { readInput } from "../utils";

const functions = {
	multiply: (A: number) => (val: number) => val * A,
	divide: (A: number) => (val: number) => Math.floor(val / A),
	replace: (A: string, B: string) => (val: number) =>
		parseInt(val.toString().replaceAll(A, B), 10),
	octal: (val: number) => parseInt(val.toString(8)),
	backspace: (val: number) => Math.floor(val / 10),
	append: (A: string) => (val: number) => val * 10 ** A.length + parseInt(A)
};

function toFunction(str: string) {
	if (str.startsWith("*")) {
		return functions.multiply(parseInt(str.slice(1)));
	}

	if (str.startsWith("/")) {
		return functions.divide(parseInt(str.slice(1)));
	}

	if (str.includes("->")) {
		const [from, to] = str.split("->");
		return functions.replace(from, to);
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
	const seen = new Set<number>([0]);

	for (let i = 0; i <= 3; i++) {
		const next = new Set<number>();
		for (const num of todo) {
			for (const button of buttons) {
				const result = button(num);

				next.add(result);
				seen.add(result);
			}
		}

		todo = next;
	}

	return Array.from(seen).reduce((acc, val) => acc + val);
}

function partTwo() {
	let todo = new Set<number>([0]);
	const seen = new Set<number>([0]);

	while (todo.size > 0) {
		const next = new Set<number>();
		for (const num of todo) {
			for (const button of buttons) {
				const result = button(num);

				if (result > 9999) continue;

				if (!seen.has(result)) {
					next.add(result);
					seen.add(result);
				}
			}
		}
		todo = next;
	}

	return Array.from(seen).reduce((acc, val) => acc + val);
}

console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());

bench("Part 1", partOne);
bench("Part 1", partTwo);
run();
