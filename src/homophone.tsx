import { Input } from "@heroui/react";
import type { DatamuseQuery } from "./datamuse";
import { useEffect } from "react";

export const Homophone = ({ setQuery }: { setQuery: (setter: (q: DatamuseQuery) => DatamuseQuery) => void }) => {
	useEffect(() => () => setQuery(q => {
		delete q.soundsLike
		return { ...q }
	}), [setQuery])

	return <Input onChange={event => setQuery(q => ({
		...q,
		soundsLike: event.target.value
	}))} />
}
