import { bench, run } from "mitata";
import { readInput } from "../utils";

const lines = await readInput();

const grid = lines.map((l) => l.split(""));

const height = grid.length;
const width = grid[0].length;

function partOne() {
	let ans = 0;

	for (let y = 0; y < grid.length; y++) {
		for (let x = 0; x < grid[y].length; x++) {
			const cell = grid[y][x];

			if (cell !== "#") continue;

			for (let n = 1; n < Math.min(width - x, height - y); n++) {
				if (grid[y][x + n] !== "#") continue;
				if (grid[y + n][x] !== "#") continue;
				if (grid[y + n][x + n] !== "#") continue;

				ans += 1;
			}
		}
	}

	return ans;
}

function partTwo() {
	let ans = 0;

	// For each tree
	// look at the line it makes to every other tree
	// use that gradient to calculate the position of where the other two trees would need to be for it to be a square
	// verify whether the ends of those lines hits a cell with a tree in it.
	// probably then divide by 4 because we'll have counted every square 4 times.

	const trees = [];

	for (let y = 0; y < grid.length; y++) {
		for (let x = 0; x < grid[y].length; x++) {
			const cell = grid[y][x];

			if (cell == "#") {
				trees.push([y, x]);
			}
		}
	}

	for (const [aY, aX] of trees) {
		for (const [bY, bX] of trees) {
			if (aY === bY && aX === bX) continue;

			// Get the gradient from our starting point to another tree.
			const dy = bY - aY;
			const dx = bX - aX;

			// Calculate where the other two points need to be.
			const [cY, cX] = [bY + dx, bX - dy];
			const [dY, dX] = [aY + dx, aX - dy];

			if (grid[cY]?.[cX] !== "#") continue;
			if (grid[dY]?.[dX] !== "#") continue;

			ans += 1;
		}
	}

	return ans / 4;
}

console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());

bench("Part 1", partOne);
bench("Part 2", partTwo);
run();
