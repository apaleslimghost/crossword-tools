import { startTransition, useState } from 'react'
import './index.css'
import { InputOTP, NumberField } from '@heroui/react'
import type { DatamuseQuery } from './datamuse'

export const Query = ({ setQuery }: { setQuery: (setter: (q: DatamuseQuery) => DatamuseQuery) => void }) => {
	const [length, setLength] = useState(7)

	return <div className='flex'>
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
}
