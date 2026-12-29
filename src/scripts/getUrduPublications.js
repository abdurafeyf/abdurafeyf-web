import { getCollection } from "astro:content";

// Urdu summaries, newest first, with dates taken from the English publication.
export default async function getUrduPublications() {
	const originals = await getCollection("publications");
	const summaries = await getCollection("publicationsUrdu");

	return summaries
		.map((summary) => {
			const original = originals.find(
				(entry) => entry.data.slug === summary.data.slug,
			);
			if (!original) {
				throw new Error(`No publication has the slug "${summary.data.slug}"`);
			}
			return { summary, original };
		})
		.sort(
			(a, b) =>
				new Date(b.original.data.added).valueOf() -
				new Date(a.original.data.added).valueOf(),
		);
}
