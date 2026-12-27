import { useState } from "react"
import { DatamuseQuerySchema, type DatamuseQuery } from "./datamuse"
import { Surface, Typography } from "@heroui/react"
import { ResultsWrapper } from "./result-wrapper"
import { Constraints } from "./constraints"
import { parseAsJson, useQueryState } from "nuqs"

export const App = () => {
	const [query, setQuery] = useQueryState('query', parseAsJson(DatamuseQuerySchema).withDefault({}))

	return <div className='max-w-5xl mx-auto py-8 flex flex-col gap-8'>
		<header>
			<Typography.Heading>
				<img src="/favicon.svg" className="inline-block align-top mr-1" alt='' />
				kara's crossword tools
			</Typography.Heading>
			<Typography color="muted">no ads, no slop, results from <a className='text-sky-500 underline' rel='noopener nofollow' target='_blank' href="https://www.datamuse.com/api/">Datamuse API</a>, you're welcome</Typography>
		</header>

		<Surface className='rounded-3xl shadow p-4'>
			<Constraints setQuery={setQuery} />
		</Surface>

		{Object.keys(query).length > 0 &&
			<ResultsWrapper query={query} />
		}
	</div>
}
