import { test, after } from 'node:test'
import mongoose from "mongoose"
import supertest from "supertest"
import app from "../app.js"
import assert from 'node:assert'

const api = supertest(app)

test('contacts are returned as json', async () => {
  await api
    .get('/api/contacts')
    .expect(200)
    .expect('Content-Type', /application\/json/)
})

test('all contacts are returned', async () => {
  const response = await api.get('/api/contacts')

  assert.strictEqual(response.body.length, 5)
})

test('a specific contact is within the returned notes', async () => {
  const response = await api.get('/api/contacts')

  const names = response.body.map(e => e.name)
  assert.strictEqual(names.includes('Swagatam Das'), true)
})

after(async () => {
  await mongoose.connection.close()
})