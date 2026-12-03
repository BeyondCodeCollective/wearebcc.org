import * as migration_20261203_000327_initial from './20261203_000327_initial';

export const migrations = [
  {
    up: migration_20261203_000327_initial.up,
    down: migration_20261203_000327_initial.down,
    name: '20261203_000327_initial'
  },
];
