// Removes a copy of CSI's content made by fill-live-database.ps1, so it can be made again: the "csi" part of the database
// and the files in the "csi-media" bucket. Nothing else: the older editor ("payload", "cms-media") is never touched.
// Refuses once the copy is in use (someone else has an account, or a quote request came in).
import { createRequire } from 'node:module'

import { databaseConnection } from '../src/lib/database.ts'

const from = (name) => createRequire(import.meta.resolve(name))
const { Client } = from('@payloadcms/db-postgres')('pg')
const { S3Client, ListObjectsV2Command, DeleteObjectCommand } = from('@payloadcms/storage-s3')('@aws-sdk/client-s3')
const Bucket = 'csi-media'
if (process.env.S3_BUCKET !== Bucket) throw new Error(`Only for ${Bucket}`)

const db = new Client(databaseConnection())
await db.connect()
if ((await db.query(`select to_regclass('csi.users') t`)).rows[0].t) {
  const { rows } = await db.query('select (select count(*) from csi.users)::int people, (select count(*) from csi.quote_requests)::int quotes')
  if (rows[0].people > 1 || rows[0].quotes > 0) {
    console.log(`This copy is in use (${rows[0].people} people, ${rows[0].quotes} quote requests): not removed.`)
    process.exit(1)
  }
}
await db.query('drop schema if exists csi cascade')
await db.end()

const s3 = new S3Client({
  endpoint: process.env.S3_ENDPOINT,
  region: process.env.S3_REGION,
  forcePathStyle: true,
  credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY },
})
const keys = []
let ContinuationToken
do {
  const page = await s3.send(new ListObjectsV2Command({ Bucket, ContinuationToken }))
  keys.push(...(page.Contents ?? []).map((o) => o.Key))
  ContinuationToken = page.IsTruncated ? page.NextContinuationToken : undefined
} while (ContinuationToken)
for (const Key of keys) await s3.send(new DeleteObjectCommand({ Bucket, Key }))
console.log(`Removed the earlier copy (${keys.length} files).`)
