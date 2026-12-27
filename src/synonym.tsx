import { Input } from "@heroui/react";
import type { DatamuseQuery } from "./datamuse";
import { useEffect } from "react";

export const Synonym = ({ setQuery }: { setQuery: (setter: (q: DatamuseQuery) => DatamuseQuery) => void }) => {
	useEffect(() => () => setQuery(q => {
		delete q.meaningLike
		return { ...q }
	}), [setQuery])

	return <Input onChange={event => setQuery(q => ({
		...q,
		meaningLike: event.target.value
	}))} />
}
