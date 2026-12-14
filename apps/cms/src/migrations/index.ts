import * as migration_20261214_015430_initial from './20261214_015430_initial';

export const migrations = [
  {
    up: migration_20261214_015430_initial.up,
    down: migration_20261214_015430_initial.down,
    name: '20261214_015430_initial'
  },
];
