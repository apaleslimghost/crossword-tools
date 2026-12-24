import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { InputOTP, NumberField } from '@heroui/react'

const App = () => {
	const [length, setLength] = useState(7)

	return <>
		<NumberField onChange={setLength} minValue={3} maxValue={15} defaultValue={7}>
			<NumberField.Group>
				<NumberField.DecrementButton />
				<NumberField.Input />
				<NumberField.IncrementButton />
			</NumberField.Group>
		</NumberField>
		<InputOTP maxLength={length}>
			{Array.from({ length }, (_, i) => <InputOTP.Slot index={i} key={i} />)}
		</InputOTP>
	</>
}

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<App />
	</StrictMode>,
)
