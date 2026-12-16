import { json } from '@sveltejs/kit'
import type { RequestHandler } from './$types'
import { getPlatformHealth } from '$lib/server/health'

export const GET: RequestHandler = () => {
  return json(getPlatformHealth())
}
