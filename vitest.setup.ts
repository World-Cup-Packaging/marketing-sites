// Load .env (Node's built-in reader). In CI the variables come from the environment instead.
import { existsSync } from 'node:fs'

if (existsSync('.env')) process.loadEnvFile('.env')
