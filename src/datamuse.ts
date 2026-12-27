import z from "zod";

const DatamuseWordSchema = z.object({
	word: z.string(),
	score: z.number(),
	tags: z.array(z.string()).optional(),
	defs: z.array(z.string()).optional(),
	numSyllables: z.number().optional(),
	defHeadword: z.string().optional(),
})

const DatamuseResponseSchema = z.array(
	DatamuseWordSchema
)

const getFrequencyFromTags = (tags: string[]) => {
	const raw = tags.find(t => t.startsWith('f:'))
	if (raw) {
		return parseFloat(raw.split(':')[1])
	}

	throw new Error(`no frequency metadata found ${tags}`)
}

const formatResult = (result: z.output<typeof DatamuseWordSchema>) => ({
	word: result.word,
	score: result.score,
	frequency: getFrequencyFromTags(result.tags ?? []),
	definitions: result.defs ?? []
})

type FormattedDatamuseResults = (ReturnType<typeof formatResult>)[]

async function fetchDatamuse(url: URL) {
	const response = await fetch(url)
	if (!response.ok) {
		throw new Error(response.statusText)
	}

	return DatamuseResponseSchema.parse(await response.json()).map(formatResult)
}

export type DatamuseResponse = z.output<typeof DatamuseResponseSchema>

const cache = new Map<string, Promise<FormattedDatamuseResults>>()

export const DatamuseQuerySchema = z.object({
	meaningLike: z.string().optional(),
	soundsLike: z.string().optional(),
	speltLike: z.string().optional(),
	max: z.number().optional(),
	metadata: z.object({
		definition: z.literal(true).optional(),
		parts: z.literal(true).optional(),
		syllables: z.literal(true).optional(),
		pronunciation: z.literal(true).optional(),
		frequency: z.literal(true).optional(),
	}).optional()
})

export type DatamuseQuery = z.output<typeof DatamuseQuerySchema>

const datamuseSearchParams = (query: DatamuseQuery) => new URLSearchParams([
	...(query.meaningLike ? [['ml', query.meaningLike]] : []),
	...(query.soundsLike ? [['sl', query.soundsLike]] : []),
	...(query.speltLike ? [['sp', query.speltLike]] : []),
	...(query.max ? [['max', query.max.toString()]] : []),
	...(query.metadata ? [['md', [
		...(query.metadata.definitions ? ['d'] : []),
		...(query.metadata.parts ? ['p'] : []),
		...(query.metadata.syllables ? ['s'] : []),
		...(query.metadata.pronunciation ? ['r'] : []),
		...(query.metadata.frequency ? ['f'] : []),
	].join('')]] : []),
])

export default function (query: DatamuseQuery) {
	const search = datamuseSearchParams(query)
	const url = new URL('/words', 'https://api.datamuse.com')
	url.search = search.toString()

	if (cache.has(url.toString())) {
		return cache.get(url.toString())!
	}

	const promise = fetchDatamuse(url)
	cache.set(url.toString(), promise)

	return promise
}
