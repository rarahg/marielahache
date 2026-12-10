import assert from 'assert'

import Airtable from 'airtable'

const apiKey = process.env.AIRTABLE_TOKEN
assert(apiKey, 'AIRTABLE_API_KEY is not defined')

export const airtable = new Airtable({ apiKey })
