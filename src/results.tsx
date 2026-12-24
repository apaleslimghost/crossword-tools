import { use } from 'react'
import datamuse, { type DatamuseQuery } from './datamuse'
import { Table } from '@heroui/react'

export const Results = ({ query }: { query: DatamuseQuery }) => {
	const results = use(datamuse(query))

	return <Table>
		<Table.ScrollContainer>
			<Table.Content>
				<Table.Header hidden>
					<Table.Column isRowHeader>Word</Table.Column>
				</Table.Header>
				<Table.Body>
					{results.map(result => <Table.Row key={result.word}>
						<Table.Cell>{result.word}</Table.Cell>
					</Table.Row>)}
				</Table.Body>
			</Table.Content>
		</Table.ScrollContainer>
	</Table>
}
