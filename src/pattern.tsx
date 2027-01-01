import { startTransition, useEffect, useState } from 'react'
import './index.css'
import { Button, ButtonGroup, InputOTP, Label } from '@heroui/react'
import type { DatamuseQuery } from './datamuse'
import { Icon } from './icon'

export const Pattern = ({ setQuery }: { setQuery: (setter: (q: DatamuseQuery) => DatamuseQuery) => void }) => {
	const [length, setLength] = useState(7)
	const [pattern, setPattern] = useState('')

	useEffect(() => {
		startTransition(() => {
			const normalisedPattern = pattern.slice(0, length).trimEnd()

			if (normalisedPattern) {
				setQuery(q => ({
					...q,
					speltLike: normalisedPattern.replaceAll(/\s/g, '?').padEnd(length, '?')
				}))
			} else {
				setQuery(q => {
					delete q.speltLike
					return { ...q }
				})
			}
		})

		return () => {
			setQuery(q => {
				delete q.speltLike
				return { ...q }
			})
		}
	}, [length, pattern, setQuery])

	return <div className='flex gap-4'>
		<InputOTP maxLength={length} onChange={setPattern} value={pattern} name='pattern' id='pattern' className='w-auto' autoComplete='off'>
			{Array.from({ length }, (_, i) => <InputOTP.Slot className='border border-gray-200' index={i} key={i} />)}
		</InputOTP>
		<Label className='ml-auto self-center'>{length} letters</Label>
		<ButtonGroup size='sm' variant='outline'>
			<Button
				isIconOnly
				onClick={() => setLength(l => Math.max(3, l - 1))}
				isDisabled={length === 3}
			>
				<Icon icon='MinusSign' />
			</Button>
			<Button
				isIconOnly
				onClick={() => setLength(l => Math.min(15, l + 1))}
				isDisabled={length === 15}
			>
				<ButtonGroup.Separator />
				<Icon icon='PlusSign' />
			</Button>
		</ButtonGroup>
	</div>
}
