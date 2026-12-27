import { Button, Dropdown, Label, Popover } from "@heroui/react"
import { useState } from "react"
import { Pattern } from "./pattern"
import type { DatamuseQuery } from "./datamuse"
import { Synonym } from "./synonym"
import { Homophone } from "./homophone"
import { Icon, type IconName } from "./icon"
import { parseAsNativeArrayOf, parseAsStringLiteral, useQueryState } from "nuqs"

const constraintTypes = {
	pattern: {
		label: 'Letter pattern',
		component: Pattern,
		icon: 'TextSquare'
	},
	synonym: {
		label: 'Meaning like',
		component: Synonym,
		icon: 'ApproximatelyEqual'
	},
	homophone: {
		label: 'Sounds like',
		component: Homophone,
		icon: 'Speech'
	}
} satisfies Record<string, { label: string, component: React.ComponentType, icon: IconName }>

type ConstraintTypes = typeof constraintTypes
type ConstraintKeys = keyof ConstraintTypes

const constraintKeys = Object.keys(constraintTypes) as ConstraintKeys[]

export const Constraints = ({ setQuery }: { setQuery: (setter: (q: DatamuseQuery) => DatamuseQuery) => void }) => {
	const [constraints, setConstraints] = useQueryState('constraints', parseAsNativeArrayOf(parseAsStringLiteral(constraintKeys)))

	return <table className="w-full border-separate border-spacing-2">
		<tbody>
			{constraints.map(key => {
				const constraint = constraintTypes[key]
				return <tr key={key}>
					<td>
						<Icon className='inline mr-1' icon={constraint.icon} />
						<Label>
							{constraint.label}
						</Label>
					</td>
					<td>
						<constraint.component setQuery={setQuery} />
					</td>
					<td className='w-8'>
						<Popover>
							<Popover.Trigger>
								<Button size='sm' isIconOnly variant="danger-soft">
									<Icon icon='Delete' />
								</Button>
							</Popover.Trigger>
							<Popover.Content>
								<Popover.Dialog>
									<Popover.Arrow />
									<Button onClick={() => {
										setConstraints(c => c.filter(k => k !== key))
									}} variant="danger">
										Really delete?
									</Button>
								</Popover.Dialog>
							</Popover.Content>
						</Popover>
					</td>
				</tr>
			})}

			{constraints.length !== Object.keys(constraintTypes).length &&
				<tr>
					<td>
						<Dropdown>
							<Button variant="tertiary">
								Add constraint
								<Icon icon='ChevronDown' />
							</Button>
							<Dropdown.Popover>
								<Dropdown.Menu onAction={key => setConstraints(c => [...c, key as ConstraintKeys])}>
									{Object.entries(constraintTypes).map(([key, type]) => <Dropdown.Item id={key} key={key} isDisabled={constraints.includes(key as ConstraintKeys)}>
										<Icon icon={type.icon} />
										<Label>{type.label}</Label>
									</Dropdown.Item>)}
								</Dropdown.Menu>
							</Dropdown.Popover>
						</Dropdown>
					</td>
					<td></td>
					<td></td>
				</tr>}
		</tbody>
	</table>
}
