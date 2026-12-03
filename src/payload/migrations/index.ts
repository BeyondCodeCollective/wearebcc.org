import * as migration_20261203_000327_initial from './20261203_000327_initial';
import * as migration_20261203_001414_blob_object_key from './20261203_001414_blob_object_key';
import * as migration_20261203_002128_home_blocks_sites from './20261203_002128_home_blocks_sites';
import * as migration_20261203_004933_localized_globals_collections from './20261203_004933_localized_globals_collections';
import * as migration_20261203_011338_events_page from './20261203_011338_events_page';
import * as migration_20261203_012052_news_image_alt from './20261203_012052_news_image_alt';
import * as migration_20261203_031126_program_list_picks from './20261203_031126_program_list_picks';
import * as migration_20261203_032800_about_page from './20261203_032800_about_page';
import * as migration_20261203_034205_partner_page from './20261203_034205_partner_page';
import * as migration_20261203_045809_beyond_ready_page from './20261203_045809_beyond_ready_page';
import * as migration_20261203_051129_centers_page from './20261203_051129_centers_page';
import * as migration_20261203_052334_beyond_the_game_page from './20261203_052334_beyond_the_game_page';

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
    name: '20261203_004933_localized_globals_collections',
  },
  {
    up: migration_20261203_011338_events_page.up,
    down: migration_20261203_011338_events_page.down,
    name: '20261203_011338_events_page',
  },
  {
    up: migration_20261203_012052_news_image_alt.up,
    down: migration_20261203_012052_news_image_alt.down,
    name: '20261203_012052_news_image_alt',
  },
  {
    up: migration_20261203_031126_program_list_picks.up,
    down: migration_20261203_031126_program_list_picks.down,
    name: '20261203_031126_program_list_picks',
  },
  {
    up: migration_20261203_032800_about_page.up,
    down: migration_20261203_032800_about_page.down,
    name: '20261203_032800_about_page',
  },
  {
    up: migration_20261203_034205_partner_page.up,
    down: migration_20261203_034205_partner_page.down,
    name: '20261203_034205_partner_page',
  },
  {
    up: migration_20261203_045809_beyond_ready_page.up,
    down: migration_20261203_045809_beyond_ready_page.down,
    name: '20261203_045809_beyond_ready_page',
  },
  {
    up: migration_20261203_051129_centers_page.up,
    down: migration_20261203_051129_centers_page.down,
    name: '20261203_051129_centers_page',
  },
  {
    up: migration_20261203_052334_beyond_the_game_page.up,
    down: migration_20261203_052334_beyond_the_game_page.down,
    name: '20261203_052334_beyond_the_game_page'
  },
];
