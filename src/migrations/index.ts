import * as migration_20261222_010332_initial from './20261222_010332_initial';

export const migrations = [
  {
    up: migration_20261222_010332_initial.up,
    down: migration_20261222_010332_initial.down,
    name: '20261222_010332_initial'
  },
];
