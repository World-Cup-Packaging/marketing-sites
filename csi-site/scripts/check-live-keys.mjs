// Used by fill-live-database.ps1: tries what was just typed, before anything is changed. Reads only.
//   node scripts/check-live-keys.mjs database | storage
import { createRequire } from 'node:module'

import { databaseConnection } from '../src/lib/database.ts'

const from = (name) => createRequire(import.meta.resolve(name))
try {
  if (process.argv[2] === 'database') {
    const { Client } = from('@payloadcms/db-postgres')('pg')
    const client = new Client({ ...databaseConnection(), connectionTimeoutMillis: 15000 })
    await client.connect()
    await client.query('select 1')
    await client.end()
  } else {
    const { S3Client, HeadBucketCommand } = from('@payloadcms/storage-s3')('@aws-sdk/client-s3')
    const client = new S3Client({
      endpoint: process.env.S3_ENDPOINT,
      region: process.env.S3_REGION,
      forcePathStyle: true,
      credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY },
    })
    await client.send(new HeadBucketCommand({ Bucket: process.env.S3_BUCKET }))
  }
  console.log('OK')
} catch (error) {
  console.log(`Not accepted (${error.code || error.name}${error.$metadata?.httpStatusCode ? ` ${error.$metadata.httpStatusCode}` : ''})`)
  process.exitCode = 1
}
