import { describe, expect, test } from 'bun:test'
import {
	coreTasks,
	listMemoryScenarioTasks,
	listTaskEnvironments,
} from '../../src/core/environments'

describe('task catalog', () => {
	test('loads 40 core tasks', () => {
		expect(coreTasks.length).toBe(40)
	})

	test('loads 18 memory scenarios', () => {
		expect(listMemoryScenarioTasks().length).toBe(18)
	})

	test('matches spec category distribution', () => {
		const counts = coreTasks.reduce<Record<string, number>>((acc, task) => {
			acc[task.category] = (acc[task.category] ?? 0) + 1
			return acc
		}, {})
		expect(counts.memory).toBe(12)
		expect(counts.communication).toBe(7)
		expect(counts.coding).toBe(6)
		expect(counts.research).toBe(5)
		expect(counts.admin).toBe(4)
		expect(counts['multi-step']).toBe(3)
		expect(counts['tool-use']).toBe(3)
	})

	test('list defaults to core only', () => {
		const listed = listTaskEnvironments()
		expect(listed.length).toBe(40)
	})

	test('list can include memory scenario pack', () => {
		const listed = listTaskEnvironments({ includeScenarioPack: true })
		expect(listed.length).toBe(58)
	})
})
