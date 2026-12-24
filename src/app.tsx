import { Surface } from "@heroui/react"
import { Query } from "./query"
import { Results } from "./results"
import { Suspense, useState } from "react"
import type { DatamuseQuery } from "./datamuse"

export const App = () => {
	const [query, setQuery] = useState<DatamuseQuery>({})

	return <Surface>
		<Query setQuery={setQuery} />

		<Suspense fallback={'loading'}>
			<Results query={query} />
		</Suspense>
	</Surface>
}
