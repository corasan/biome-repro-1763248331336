/**
 * If possible, put your minimal reproduction in this file, but feel free to
 * create other files elsewhere in the project if necessary.
 *
 * Once you have a minimal reproduction, commit it and push it to a public
 * GitHub repo.
 */

// Remove () and add it again
function x() {}

type MyType = string;
// Remove [] and add it again
const y = [];

// Remove [] and add it again
const z = y as MyType[];

async function fetchSomething() {
	const res = await fetch(
		"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
		{
			method: "GET",
		},
	);
	// Remove the [] and type it again
	const result = (await res.json()) as MyType[];
}
