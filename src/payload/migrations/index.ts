import * as migration_20261203_000327_initial from './20261203_000327_initial';
import * as migration_20261203_001414_blob_object_key from './20261203_001414_blob_object_key';
import * as migration_20261203_002128_home_blocks_sites from './20261203_002128_home_blocks_sites';
import * as migration_20261203_004933_localized_globals_collections from './20261203_004933_localized_globals_collections';

export const migrations = [
  {
    up: migration_20261203_000327_initial.up,
    down: migration_20261203_000327_initial.down,
    name: '20261203_000327_initial',
  },
  {
    up: migration_20261203_001414_blob_object_key.up,
    down: migration_20261203_001414_blob_object_key.down,
    name: '20261203_001414_blob_object_key',
  },
  {
    up: migration_20261203_002128_home_blocks_sites.up,
    down: migration_20261203_002128_home_blocks_sites.down,
    name: '20261203_002128_home_blocks_sites',
  },
  {
    up: migration_20261203_004933_localized_globals_collections.up,
    down: migration_20261203_004933_localized_globals_collections.down,
    name: '20261203_004933_localized_globals_collections'
  },
];
