import { test } from 'node:test';
import assert from 'node:assert/strict';

import orderMessage, { today } from '../src/orderMessage.js';
import en from '../src/text/en.js';
import es from '../src/text/es.js';

const order = { item: 'Tres leches cake', people: '12', date: '2027-01-09', time: '17:30', notes: 'No nuts' };

test('an order request lists what the baker needs', () => {
  const { subject, message } = orderMessage(order, en.contact, 'en');
  assert.equal(subject, 'Request an order: Tres leches cake, Saturday, January 9, 2027');
  assert.deepEqual(message.replace(/\u202f/g, ' ').split('\n'), [
    'What would you like: Tres leches cake',
    'For how many people: 12',
    'Pickup date: Saturday, January 9, 2027',
    'Pickup time: 5:30 PM',
    'Flavors, allergies or anything else: No nuts',
  ]);
});

test('empty optional fields are left out', () => {
  const { message } = orderMessage({ ...order, time: '', notes: '' }, en.contact, 'en');
  assert.doesNotMatch(message, /time|allergies/);
});

test('a Spanish request is written in Spanish', () => {
  const { subject, message } = orderMessage(order, es.contact, 'es');
  assert.equal(subject, 'Solicitar un pedido: Tres leches cake, sábado, 9 de enero de 2027');
  assert.match(message, /^Para cuántas personas: 12$/m);
});

test('today is the local day, late at night too', () => {
  assert.equal(today(new Date(2027, 0, 9, 23, 59)), '2027-01-09');
});

test('both languages have the same text, with nothing left empty', () => {
  const shape = (value, path = '') => (typeof value === 'string'
    ? [`${path}${value.trim() === '' ? ' is empty' : ''}`]
    : Object.entries(value).flatMap(([key, inner]) => shape(inner, `${path}.${key}`)));
  assert.deepEqual(shape(es), shape(en));
});
