// Used only by the database check (scripts/database-check.mjs): starting Payload with PAYLOAD_DB_PUSH=1 on an empty,
// throwaway database builds the tables straight from the settings, to compare with what the migrations build.
import { getPayload } from 'payload'

import config from '../src/payload.config'

await getPayload({ config: await config })
process.exit(0)
