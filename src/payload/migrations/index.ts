import * as migration_20261203_000327_initial from './20261203_000327_initial';
import * as migration_20261203_001414_blob_object_key from './20261203_001414_blob_object_key';
import * as migration_20261203_002128_home_blocks_sites from './20261203_002128_home_blocks_sites';
import * as migration_20261203_004933_localized_globals_collections from './20261203_004933_localized_globals_collections';
import * as migration_20261203_011338_events_page from './20261203_011338_events_page';
import * as migration_20261203_012052_news_image_alt from './20261203_012052_news_image_alt';
import * as migration_20261203_031126_program_list_picks from './20261203_031126_program_list_picks';
import * as migration_20261203_031643_page_about from './20261203_031643_page_about';
import * as migration_20261203_031734_page_centers from './20261203_031734_page_centers';
import * as migration_20261203_031745_page_beyond_the_game from './20261203_031745_page_beyond_the_game';
import * as migration_20261203_031758_page_beyond_the_music from './20261203_031758_page_beyond_the_music';
import * as migration_20261203_031710_page_code_along from './20261203_031710_page_code_along';
import * as migration_20261203_032302_page_donate from './20261203_032302_page_donate';
import * as migration_20261203_033056_page_field_ready from './20261203_033056_page_field_ready';
import * as migration_20261203_032107_page_impact_report from './20261203_032107_page_impact_report';
import * as migration_20261203_032359_page_partners from './20261203_032359_page_partners';
import * as migration_20261203_032403_page_sign_up from './20261203_032403_page_sign_up';
import * as migration_20261203_032722_page_volunteer from './20261203_032722_page_volunteer';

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
    up: migration_20261203_031643_page_about.up,
    down: migration_20261203_031643_page_about.down,
    name: '20261203_031643_page_about'
    up: migration_20261203_031734_page_centers.up,
    down: migration_20261203_031734_page_centers.down,
    name: '20261203_031734_page_centers'
    up: migration_20261203_031745_page_beyond_the_game.up,
    down: migration_20261203_031745_page_beyond_the_game.down,
    name: '20261203_031745_page_beyond_the_game'
    up: migration_20261203_031758_page_beyond_the_music.up,
    down: migration_20261203_031758_page_beyond_the_music.down,
    name: '20261203_031758_page_beyond_the_music'
    up: migration_20261203_031710_page_code_along.up,
    down: migration_20261203_031710_page_code_along.down,
    name: '20261203_031710_page_code_along'
    up: migration_20261203_032302_page_donate.up,
    down: migration_20261203_032302_page_donate.down,
    name: '20261203_032302_page_donate'
    up: migration_20261203_033056_page_field_ready.up,
    down: migration_20261203_033056_page_field_ready.down,
    name: '20261203_033056_page_field_ready'
    up: migration_20261203_032107_page_impact_report.up,
    down: migration_20261203_032107_page_impact_report.down,
    name: '20261203_032107_page_impact_report'
    up: migration_20261203_032359_page_partners.up,
    down: migration_20261203_032359_page_partners.down,
    name: '20261203_032359_page_partners'
    up: migration_20261203_032403_page_sign_up.up,
    down: migration_20261203_032403_page_sign_up.down,
    name: '20261203_032403_page_sign_up'
    up: migration_20261203_032722_page_volunteer.up,
    down: migration_20261203_032722_page_volunteer.down,
    name: '20261203_032722_page_volunteer'
  },
];
