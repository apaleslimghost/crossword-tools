import { Button, Dropdown, Label } from "@heroui/react"
import { useState } from "react"
import { Pattern } from "./pattern"
import type { DatamuseQuery } from "./datamuse"

const constraintTypes = {
	pattern: {
		label: 'Letter pattern',
		component: Pattern
	}
}

type ConstraintTypes = typeof constraintTypes
type ConstraintKeys = keyof ConstraintTypes

export const Constraints = ({ setQuery }: { setQuery: (setter: (q: DatamuseQuery) => DatamuseQuery) => void }) => {
	const [constraints, setConstraints] = useState<ConstraintKeys[]>([])

	return <table className="w-full">
		{constraints.map(key => {
			const constraint = constraintTypes[key]
			return <tr key={key}>
				<td className='mr-2'><Label>{constraint.label}</Label></td>
				<td>
					<constraint.component setQuery={setQuery} />
				</td>
			</tr>
		})}

		{constraints.length !== Object.keys(constraintTypes).length &&
			<tr>
				<td>
					<Dropdown>
						<Dropdown.Trigger>
							<Button>Add constraint</Button>
						</Dropdown.Trigger>
						<Dropdown.Popover>
							<Dropdown.Menu onAction={key => setConstraints(c => [...c, key as ConstraintKeys])}>
								{Object.entries(constraintTypes).map(([key, type]: [ConstraintKeys, ConstraintTypes[ConstraintKeys]]) => <Dropdown.Item id={key} key={key} isDisabled={constraints.includes(key)}>
									<Label>{type.label}</Label>
								</Dropdown.Item>)}
							</Dropdown.Menu>
						</Dropdown.Popover>
					</Dropdown>
				</td>
				<td></td>
			</tr>}
	</table>
}
