import * as migration_20261222_010332_initial from './20261222_010332_initial';
import * as migration_20261228_190112_phone_email_parts_address from './20261228_190112_phone_email_parts_address';

export const migrations = [
  {
    up: migration_20261222_010332_initial.up,
    down: migration_20261222_010332_initial.down,
    name: '20261222_010332_initial',
  },
  {
    up: migration_20261228_190112_phone_email_parts_address.up,
    down: migration_20261228_190112_phone_email_parts_address.down,
    name: '20261228_190112_phone_email_parts_address'
  },
];
