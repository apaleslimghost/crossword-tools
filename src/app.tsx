import { Query } from "./query"
import { Results } from "./results"
import { Suspense, useState } from "react"
import type { DatamuseQuery } from "./datamuse"
import { Surface, Typography } from "@heroui/react"

export const App = () => {
	const [query, setQuery] = useState<DatamuseQuery>({})

	return <div className='max-w-5xl mx-auto py-8 flex flex-col gap-8'>
		<Typography.Heading>kara's crossword tools</Typography.Heading>

		<Surface className='rounded-3xl shadow p-4'>
			<Query setQuery={setQuery} />
		</Surface>

		{Object.keys(query).length > 0 &&
			<Suspense fallback={'loading'}>
				<Results query={query} />
			</Suspense>
		}
	</div>
}
