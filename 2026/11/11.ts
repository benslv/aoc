import { readInput } from "../utils";

const input = await readInput();

const comparisons: Record<string, Function> = {
	">": (acc: number, val: number) => acc > val,
	"<": (acc: number, val: number) => acc < val
};

const operations: Record<string, Function> = {
	"+": (acc: number, val: number) => {
		return acc + val;
	},
	"-": (acc: number, val: number) => {
		return val - acc;
	}
};

function get(a: unknown) {
	if (a === "acc") return acc;
	return a;
}

let acc = 412;
for (const line of input) {
	const [, , op1, op, op2, iff, cond1, cond, cond2] = line.split(" ");

	let execute = true;

	if (cond) {
		execute = comparisons[cond](Number(acc), Number(cond2));
	}

	if (execute) {
		acc = operations[op](Number(get(op2)), Number(get(op1)));
	}
}

console.log(acc);
