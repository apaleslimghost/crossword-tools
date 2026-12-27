import { Suspense, useState } from "react";
import type { DatamuseQuery } from "./datamuse";
import { Results } from "./results";
import { Skeleton, Tabs, Typography } from "@heroui/react";
import { Icon } from "./icon";
import { parseAsStringLiteral, useQueryState } from "nuqs";

const sorts = ['score', 'frequency'] as const

export const ResultsWrapper = ({ query }: { query: DatamuseQuery }) => {
	const [sort, setSort] = useQueryState('sort', parseAsStringLiteral(sorts))
	return <div className='flex flex-col gap-4'>
		<div className='flex gap-4'>
			<Tabs onSelectionChange={k => {
				if (k === 'score' || k === 'frequency') {
					setSort(k)
				}
			}} className='self-start'>
				<Tabs.ListContainer>
					<Tabs.List>
						<Tabs.Tab id='score'>
							<Icon className='mr-1' icon='SortByDown02' />
							Relevance
							<Tabs.Indicator />
						</Tabs.Tab>
						<Tabs.Tab id='frequency'>
							<Icon className='mr-1' icon='SortingOneNine' />
							Frequency
							<Tabs.Indicator />
						</Tabs.Tab>
					</Tabs.List>
				</Tabs.ListContainer>
			</Tabs>
			<Typography color="muted" type='body-sm' className='self-center'>
				{sort === 'score' ? `sorted by Datamuse's relevance score for this query` : 'sorted by Google NGrams frequency in the English language'}
			</Typography>
		</div>
		<Suspense fallback={<div className="flex flex-wrap gap-1">
			{Array.from({ length: 100 }, (_, i) =>
				<Skeleton key={i} className={`h-8 ${Math.random() < 0.5 ? 'w-20' : 'w-24'} rounded-full`} />)}
		</div>}>
			<Results query={query} sort={sort} />
		</Suspense>
	</div>
}
