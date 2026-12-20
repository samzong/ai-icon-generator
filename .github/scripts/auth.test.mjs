import { strict as assert } from 'node:assert'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { randomUUID } from 'node:crypto'
import { createServer } from 'node:net'
import { test } from 'node:test'
import { setTimeout as delay } from 'node:timers/promises'

async function withServer(code, run) {
  const socket = createServer().listen(0, 'localhost')
  await once(socket, 'listening')
  const port = socket.address().port
  socket.close()
  await once(socket, 'close')
  const env = { ...process.env, HOSTNAME: 'localhost', PORT: String(port), MAX_REQUESTS_PER_MINUTE: '2' }
  if (code === undefined) delete env.AUTH_CODE
  else env.AUTH_CODE = code
  const server = spawn(process.execPath, ['.next/standalone/server.js'], { env, stdio: ['ignore', 'pipe', 'pipe'] })
  let logs = ''
  for (const stream of [server.stdout, server.stderr]) stream.on('data', chunk => { logs += chunk })
  const request = (path, options) => fetch(`http://localhost:${port}${path}`, { redirect: 'manual', ...options })
  try {
    for (let i = 0; i < 100 && server.exitCode === null; i++) {
      if (await request('/icon.png').catch(() => null)) break
      await delay(100)
    }
    await run(request)
  } finally {
    if (server.exitCode === null) {
      const closed = once(server, 'close')
      server.kill()
      await closed
    }
    if (code) assert.ok(!logs.includes(code))
  }
}

const generate = { method: 'POST', body: '{}' }

for (const code of [undefined, '']) {
  test(`The generator stays public when AUTH_CODE is ${code === undefined ? 'unset' : 'empty'}`, async () => {
    await withServer(code, async request => {
      assert.match(await (await request('/')).text(), /<textarea/)
      assert.equal((await request('/api/generate', generate)).status, 400)
    })
  })
}

test('Only a valid access code unlocks the generator and its APIs', async () => {
  const code = randomUUID()
  let cookie
  await withServer(code, async request => {
    for (const [path, method] of [
      ['/api/generate', 'POST'],
      ['/api/generate', 'HEAD'],
      ['/api/proxy', 'GET'],
      ['/api/proxy', 'POST'],
      ['/api/rate-limit-status', 'GET']
    ]) {
      assert.equal((await request(path, { method })).status, 401, method + ' ' + path)
    }
    const page = await (await request('/zh-CN')).text()
    assert.ok(page.includes('type="password"') && !page.includes('<textarea') && !page.includes(code))
    const login = value => request('/api/auth', { method: 'POST', body: new URLSearchParams({ code: value }) })
    const rejected = await login(randomUUID())
    assert.equal(rejected.headers.has('set-cookie'), false)
    assert.ok(rejected.headers.get('location') === '/?invalid=1')
    const accepted = await login(code)
    assert.equal(accepted.status, 303)
    const session = accepted.headers.get('set-cookie')
    assert.ok(session && session.includes('HttpOnly') && session.includes('SameSite=lax') && !session.includes(code))
    cookie = session.split(';')[0]
    const headers = { cookie }
    assert.equal((await request('/api/generate', { ...generate, headers: { cookie: cookie + 'x' } })).status, 401)
    assert.ok((await (await request('/', { headers })).text()).includes('<textarea'))
    assert.equal((await request('/api/proxy', { headers })).status, 400)
    assert.equal((await request('/api/generate', { ...generate, headers })).status, 400)
    const status = await (await request('/api/rate-limit-status', { headers })).json()
    assert.equal(status.minuteRemaining, '1')
  })
  await withServer(randomUUID(), async request => {
    assert.equal((await request('/api/generate', { ...generate, headers: { cookie } })).status, 401)
  })
})
