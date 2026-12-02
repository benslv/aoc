import { bench, run } from "mitata";
import { readInput } from "../utils";

const [input] = await readInput();

const CHAR_INDEX: Record<string, number> = {
	r: 0,
	o: 1,
	y: 2,
	g: 3,
	b: 4,
	v: 5
};

function getDistance(p: number, w: number) {
	if (w > p) {
		return w - p;
	} else {
		return 6 + w - p;
	}
}

function partOne(inp: string) {
	let distance = 0;
	let position = 0;

	for (const waypoint of inp) {
		const waypointPos = CHAR_INDEX[waypoint];
		distance += getDistance(position, waypointPos);

		position = waypointPos;
	}

	return distance;
}

/**
 * 7am naïve approach was to convert the input to a Set
 * on every step and use that to track which letters were
 * remaining in the input. Then, for each letter, check
 * which jump gave the biggest distance and remove that
 * letter from the input with a string replace.
 *
 * Very slow but it works :)
 */
function partTwo(inp: string) {
	let distance = 0;
	let position = 0;

	let i = inp;

	while (i.length > 0) {
		const chars = new Set(i);

		let bestDistance = 0;
		let bestChar = "";

		for (const c of chars) {
			const d = getDistance(position, CHAR_INDEX[c]);

			if (d > bestDistance) {
				bestDistance = d;
				bestChar = c;
			}
		}

		distance += bestDistance;
		position = CHAR_INDEX[bestChar];

		i = i.replace(bestChar, "");
	}

	return distance;
}

/**
 * An improvement on the original Part 2 solution is to
 * count the number of occurrences of every letter in the
 * input only once, and then do the same thing as before
 * but decrement the count instead of generate an entirely
 * new string. We then just skip a letter if its count is 0.
 */
function partTwoCounting(inp: string) {
	const counts = Array.from(inp).reduce<Record<string, number>>((acc, val) => {
		acc[val] = (acc[val] ?? 0) + 1;

		return acc;
	}, {});

	let distance = 0;
	let position = 0;

	while (Object.values(counts).some((val) => val !== 0)) {
		let bestDistance = 0;
		let bestChar = "";

		for (const c in counts) {
			if (!counts[c]) continue;

			const d = getDistance(position, CHAR_INDEX[c]);

			if (d > bestDistance) {
				bestDistance = d;
				bestChar = c;
			}
		}

		distance += bestDistance;
		position = CHAR_INDEX[bestChar];
		counts[bestChar] -= 1;
	}

	return distance;
}

/**
 * This is what I felt was probably going to be possible
 * but couldn't get my brain in gear to properly think about
 * it earlier. The biggest distance we can do is from a colour
 * to the same colour (i.e. a full loop around the colour wheel).
 * After that, the biggest jump is to go to the letter just before.
 * So we encode that "best order" here, sort the input by it,
 * and then can actually use our code from Part 1 to get the solution!
 */
function partTwoSorting(inp: string) {
	const bestOrder = "rvbgyo";

	const sortedInput = Array.from(inp)
		.toSorted((a, b) => bestOrder.indexOf(a) - bestOrder.indexOf(b))
		.join("");

	return partOne(sortedInput);
}

/**
 * Since we know what the best order is now, we could actually skip
 * the sorting entirely and encode it into our algorithm. Then use the
 * counting approach from before.
 *
 * For each colour, we calculate the increase in distance from our current
 * position, plus the number of full loops of that colour to itself. Do
 * this until we've gone through all of the colours in the order.
 */
function partTwoClosedForm(inp: string) {
	const counts = Array.from(inp).reduce<Record<string, number>>((acc, val) => {
		acc[val] = (acc[val] ?? 0) + 1;

		return acc;
	}, {});

	const order = ["r", "v", "b", "g", "y", "o"];

	let distance = 0;
	let position = 0;

	for (const w of order) {
		if (!counts[w]) continue;

		distance += getDistance(position, CHAR_INDEX[w]) + 6 * (counts[w] - 1);
		position = CHAR_INDEX[w];
	}

	return distance;
}

console.log("Part 1:", partOne(input));
console.log("Part 2:", partTwo(input));
console.log("Part 2 (sorting):", partTwoSorting(input));
console.log("Part 2 (counting):", partTwoSorting(input));
console.log("Part 2 (closed form):", partTwoClosedForm(input));

bench("Part 1:", () => partOne(input));
bench("Part 2:", () => partTwo(input));
bench("Part 2 (sorting):", () => partTwoSorting(input));
bench("Part 2 (counting):", () => partTwoCounting(input));
bench("Part 2 (closed form):", () => partTwoClosedForm(input));
run();
