import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatDate, formatDateTime, getMatchResult, getStatusLabel } from './matchHelpers.js'

test('getMatchResult: distingue victoria, empate y derrota', () => {
  assert.equal(getMatchResult('2', '1'), 'win')
  assert.equal(getMatchResult('1', '1'), 'draw')
  assert.equal(getMatchResult('0', '3'), 'loss')
})

test('getMatchResult: si falta algún marcador devuelve null', () => {
  assert.equal(getMatchResult(undefined, '1'), null)
  assert.equal(getMatchResult('1', null), null)
})

test('getMatchResult: compara números y no texto ("10" gana a "9")', () => {
  assert.equal(getMatchResult('10', '9'), 'win')
})

test('getMatchResult: un 0-0 es un empate, no un dato ausente', () => {
  assert.equal(getMatchResult('0', '0'), 'draw')
})

test('getMatchResult: un marcador que no es un número se trata como empate', () => {
  assert.equal(getMatchResult('abc', '1'), 'draw')
})

test('getStatusLabel: un partido terminado o programado no necesita texto', () => {
  assert.equal(getStatusLabel({ completed: true, state: 'post', status: 'Full Time' }), null)
  assert.equal(getStatusLabel({ completed: false, state: 'pre', status: 'Scheduled' }), null)
})

test('getStatusLabel: traduce los estados especiales', () => {
  const postponed = { completed: false, state: 'post', statusName: 'STATUS_POSTPONED' }
  assert.equal(getStatusLabel(postponed), 'Aplazado')
  assert.equal(getStatusLabel({ completed: false, state: 'in', status: 'First Half' }), 'En juego')
})

test('getStatusLabel: un estado desconocido muestra el texto de ESPN', () => {
  assert.equal(getStatusLabel({ completed: false, state: 'post', status: 'Forfeit' }), 'Forfeit')
})

test('formatDate: una fecha válida se muestra como día y mes', () => {
  // A las 12:00 UTC el día es el mismo en casi cualquier zona horaria
  assert.equal(formatDate('2026-11-07T12:00Z'), '07 nov')
})

test('formatDate: si la fecha no es válida devuelve lo que recibió', () => {
  assert.equal(formatDate('basura'), 'basura')
  assert.equal(formatDate(''), '')
  assert.equal(formatDate(undefined), undefined)
})

test('formatDateTime: una fecha válida se muestra con día, mes y hora', () => {
  // La hora exacta depende de la zona horaria, así que solo comprobamos su forma
  assert.match(formatDateTime('2026-11-07T12:00Z'), /^07 nov,? \d{2}:\d{2}$/)
})

test('formatDateTime: si la fecha no es válida devuelve lo que recibió', () => {
  assert.equal(formatDateTime('basura'), 'basura')
  assert.equal(formatDateTime(''), '')
  assert.equal(formatDateTime(undefined), undefined)
})
