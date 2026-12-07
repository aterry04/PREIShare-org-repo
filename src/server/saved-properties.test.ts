import assert from 'node:assert/strict'
import { test } from 'node:test'
import { savedRowBelongsToUser } from './saved-properties.ts'

test('same investor owns the saved row', () => {
  assert.equal(savedRowBelongsToUser('user-a', 'user-a'), true)
})

test('a different investor does not own the saved row', () => {
  assert.equal(savedRowBelongsToUser('user-a', 'user-b'), false)
})

test('a missing signed-in id does not own the row', () => {
  assert.equal(savedRowBelongsToUser('user-a', null), false)
  assert.equal(savedRowBelongsToUser('user-a', undefined), false)
  assert.equal(savedRowBelongsToUser('user-a', ''), false)
})

test('a missing row user id is not a match', () => {
  assert.equal(savedRowBelongsToUser(null, 'user-a'), false)
  assert.equal(savedRowBelongsToUser(undefined, 'user-a'), false)
  assert.equal(savedRowBelongsToUser('', 'user-a'), false)
})
