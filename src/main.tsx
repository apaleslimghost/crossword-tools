import { startTransition, StrictMode, Suspense, use, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { InputOTP, NumberField, Surface } from '@heroui/react'
import type { DatamuseQuery } from './datamuse'
import datamuse from './datamuse'

const Results = ({ query }: { query: DatamuseQuery }) => {
	const results = use(datamuse(query))

	return <ul>
		{results.map(result => <li key={result.word}>{result.word}</li>)}
	</ul>
}

const App = () => {
	const [length, setLength] = useState(7)
	const [query, setQuery] = useState<DatamuseQuery>({})

	return <Surface>
		<div className='flex'>
			<NumberField onChange={setLength} minValue={3} maxValue={15} defaultValue={7}>
				<NumberField.Group>
					<NumberField.DecrementButton />
					<NumberField.Input />
					<NumberField.IncrementButton />
				</NumberField.Group>
			</NumberField>
			<InputOTP maxLength={length} onChange={value => {
				startTransition(() => {
					setQuery(q => ({
						...q,
						speltLike: value.replaceAll(/\s/g, '?').padEnd(length, '?')
					}))
				})
			}}>
				{Array.from({ length }, (_, i) => <InputOTP.Slot index={i} key={i} />)}
			</InputOTP>
		</div>

		<Suspense fallback={'loading'}>
			<Results query={query} />
		</Suspense>
	</Surface>
}

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<App />
	</StrictMode>,
)
