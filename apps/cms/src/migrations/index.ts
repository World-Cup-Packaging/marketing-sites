import * as migration_20261215_000151_initial from './20261215_000151_initial';

export const migrations = [
  {
    up: migration_20261215_000151_initial.up,
    down: migration_20261215_000151_initial.down,
    name: '20261215_000151_initial'
  },
];
