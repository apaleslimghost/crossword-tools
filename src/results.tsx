import { use } from 'react'
import datamuse, { type DatamuseQuery } from './datamuse'
import { Tag, TagGroup } from '@heroui/react'

export const Results = ({ query, sort }: { query: DatamuseQuery, sort: 'score' | 'frequency' }) => {

	const results = use(datamuse({
		...query,
		max: 1000,
		metadata: {
			...query.metadata,
			frequency: true,
			definitions: true
		}
	}))
		.filter(w => w.definitions.length)
		.filter(w => !w.word.match(/\W|\d/))
		.toSorted((a, b) => b[sort] - a[sort])

	const maxScore = Math.max(...results.map(r => r[sort]))
	const minScore = Math.min(...results.map(r => r[sort]))

	return <TagGroup selectionMode='none' size='lg'>
		<TagGroup.List>
			{results.map(result => {
				const scoreRange = (result[sort] - minScore) / (maxScore - minScore)
				return <Tag key={result.word} className={[
					'cursor-auto',
					scoreRange > 0.75 ? 'bg-emerald-700' :
						scoreRange > 0.50 ? 'bg-emerald-500' :
							scoreRange > 0.25 ? 'bg-emerald-300' :
								scoreRange > 0.125 ? 'bg-emerald-100' :
									'bg-emerald-50',
					scoreRange <= 0.25 ? 'border border-emerald-200' : '',
					scoreRange > 0.5 ? 'text-white' : ''
				].join(' ')}>{result.word}</Tag>
			})}</TagGroup.List>
	</TagGroup>
}
