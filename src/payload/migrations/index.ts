import * as migration_20261203_000327_initial from './20261203_000327_initial';
import * as migration_20261203_001414_blob_object_key from './20261203_001414_blob_object_key';
import * as migration_20261203_002128_home_blocks_sites from './20261203_002128_home_blocks_sites';
import * as migration_20261203_004933_localized_globals_collections from './20261203_004933_localized_globals_collections';
import * as migration_20261203_011338_events_page from './20261203_011338_events_page';
import * as migration_20261203_012052_news_image_alt from './20261203_012052_news_image_alt';
import * as migration_20261203_031126_program_list_picks from './20261203_031126_program_list_picks';
import * as migration_20261203_032800_about_page from './20261203_032800_about_page';
import * as migration_20261203_034949_pages_into_cms from './20261203_034949_pages_into_cms';
import * as migration_20261204_031022_roles_and_generic_blocks from './20261204_031022_roles_and_generic_blocks';
import * as migration_20261204_033911_restore_blob_object_key from './20261204_033911_restore_blob_object_key';
import * as migration_20261204_035909_comp_fields from './20261204_035909_comp_fields';
import * as migration_20261204_040115_site_defaults_per_editor from './20261204_040115_site_defaults_per_editor';
import * as migration_20261205_225011_legal_contact_links_pages from './20261205_225011_legal_contact_links_pages';
import * as migration_20261205_225945_team_catalyst_pages from './20261205_225945_team_catalyst_pages';
import * as migration_20261205_233359_live_preview_drafts from './20261205_233359_live_preview_drafts';
import * as migration_20261208_184109_impact_page from './20261208_184109_impact_page';
import * as migration_20261210_201111_header_footer_per_site from './20261210_201111_header_footer_per_site';
import * as migration_20261210_203727_bgc_home_blocks from './20261210_203727_bgc_home_blocks';
import * as migration_20261213_074711_restore_media_objectkey from './20261213_074711_restore_media_objectkey';
import * as migration_20261213_083948_bgc_programs_finder_map from './20261213_083948_bgc_programs_finder_map';
import * as migration_20261213_120000_content_fixes_dialogues_link_angel_photo from './20261213_120000_content_fixes_dialogues_link_angel_photo';
import * as migration_20261213_130000_unpublish_bgc_placeholder_news from './20261213_130000_unpublish_bgc_placeholder_news';
import * as migration_20261217_140000_mica_site_qa_fixes from './20261217_140000_mica_site_qa_fixes';
import * as migration_20261217_150000_mica_qa_header_footer from './20261217_150000_mica_qa_header_footer';
import * as migration_20261217_160000_mica_qa_events_naming from './20261217_160000_mica_qa_events_naming';
import * as migration_20261217_170000_mica_qa_programs_naming from './20261217_170000_mica_qa_programs_naming';
import * as migration_20261217_180000_mica_qa_uppercase_naming from './20261217_180000_mica_qa_uppercase_naming';
import * as migration_20261217_190000_dialogues_youtube_playlist from './20261217_190000_dialogues_youtube_playlist';
import * as migration_20261218_011543_mica_learner_quotes from './20261218_011543_mica_learner_quotes';
import * as migration_20261218_020000_mica_learner_quotes_content from './20261218_020000_mica_learner_quotes_content';
import * as migration_20261218_030000_home_codealong_first_footer_youtube from './20261218_030000_home_codealong_first_footer_youtube';
import * as migration_20261218_040000_header_footer_codealong_youtube from './20261218_040000_header_footer_codealong_youtube';
import * as migration_20261218_050000_header_footer_codealong_youtube_rerun from './20261218_050000_header_footer_codealong_youtube_rerun';
import * as migration_20261218_163134_code_along_remove_breadcrumb from './20261218_163134_code_along_remove_breadcrumb';
import * as migration_20261219_170000_news_jerry_clark_airport_shirt from './20261219_170000_news_jerry_clark_airport_shirt';
import * as migration_20261219_180000_news_jerry_clark_airport_shirt_en from './20261219_180000_news_jerry_clark_airport_shirt_en';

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
    up: migration_20261203_034949_pages_into_cms.up,
    down: migration_20261203_034949_pages_into_cms.down,
    name: '20261203_034949_pages_into_cms',
  },
  {
    up: migration_20261204_031022_roles_and_generic_blocks.up,
    down: migration_20261204_031022_roles_and_generic_blocks.down,
    name: '20261204_031022_roles_and_generic_blocks',
  },
  {
    up: migration_20261204_033911_restore_blob_object_key.up,
    down: migration_20261204_033911_restore_blob_object_key.down,
    name: '20261204_033911_restore_blob_object_key',
  },
  {
    up: migration_20261204_035909_comp_fields.up,
    down: migration_20261204_035909_comp_fields.down,
    name: '20261204_035909_comp_fields',
  },
  {
    up: migration_20261204_040115_site_defaults_per_editor.up,
    down: migration_20261204_040115_site_defaults_per_editor.down,
    name: '20261204_040115_site_defaults_per_editor',
  },
  {
    up: migration_20261205_225011_legal_contact_links_pages.up,
    down: migration_20261205_225011_legal_contact_links_pages.down,
    name: '20261205_225011_legal_contact_links_pages',
  },
  {
    up: migration_20261205_225945_team_catalyst_pages.up,
    down: migration_20261205_225945_team_catalyst_pages.down,
    name: '20261205_225945_team_catalyst_pages',
  },
  {
    up: migration_20261205_233359_live_preview_drafts.up,
    down: migration_20261205_233359_live_preview_drafts.down,
    name: '20261205_233359_live_preview_drafts',
  },
  {
    up: migration_20261208_184109_impact_page.up,
    down: migration_20261208_184109_impact_page.down,
    name: '20261208_184109_impact_page',
  },
  {
    up: migration_20261210_201111_header_footer_per_site.up,
    down: migration_20261210_201111_header_footer_per_site.down,
    name: '20261210_201111_header_footer_per_site',
  },
  {
    up: migration_20261210_203727_bgc_home_blocks.up,
    down: migration_20261210_203727_bgc_home_blocks.down,
    name: '20261210_203727_bgc_home_blocks',
  },
  {
    up: migration_20261213_074711_restore_media_objectkey.up,
    down: migration_20261213_074711_restore_media_objectkey.down,
    name: '20261213_074711_restore_media_objectkey',
  },
  {
    up: migration_20261213_083948_bgc_programs_finder_map.up,
    down: migration_20261213_083948_bgc_programs_finder_map.down,
    name: '20261213_083948_bgc_programs_finder_map',
  },
  {
    up: migration_20261213_120000_content_fixes_dialogues_link_angel_photo.up,
    down: migration_20261213_120000_content_fixes_dialogues_link_angel_photo.down,
    name: '20261213_120000_content_fixes_dialogues_link_angel_photo',
  },
  {
    up: migration_20261213_130000_unpublish_bgc_placeholder_news.up,
    down: migration_20261213_130000_unpublish_bgc_placeholder_news.down,
    name: '20261213_130000_unpublish_bgc_placeholder_news',
  },
  {
    up: migration_20261217_140000_mica_site_qa_fixes.up,
    down: migration_20261217_140000_mica_site_qa_fixes.down,
    name: '20261217_140000_mica_site_qa_fixes',
  },
  {
    up: migration_20261217_150000_mica_qa_header_footer.up,
    down: migration_20261217_150000_mica_qa_header_footer.down,
    name: '20261217_150000_mica_qa_header_footer',
  },
  {
    up: migration_20261217_160000_mica_qa_events_naming.up,
    down: migration_20261217_160000_mica_qa_events_naming.down,
    name: '20261217_160000_mica_qa_events_naming',
  },
  {
    up: migration_20261217_170000_mica_qa_programs_naming.up,
    down: migration_20261217_170000_mica_qa_programs_naming.down,
    name: '20261217_170000_mica_qa_programs_naming',
  },
  {
    up: migration_20261217_180000_mica_qa_uppercase_naming.up,
    down: migration_20261217_180000_mica_qa_uppercase_naming.down,
    name: '20261217_180000_mica_qa_uppercase_naming',
  },
  {
    up: migration_20261217_190000_dialogues_youtube_playlist.up,
    down: migration_20261217_190000_dialogues_youtube_playlist.down,
    name: '20261217_190000_dialogues_youtube_playlist',
  },
  {
    up: migration_20261218_011543_mica_learner_quotes.up,
    down: migration_20261218_011543_mica_learner_quotes.down,
    name: '20261218_011543_mica_learner_quotes',
  },
  {
    up: migration_20261218_020000_mica_learner_quotes_content.up,
    down: migration_20261218_020000_mica_learner_quotes_content.down,
    name: '20261218_020000_mica_learner_quotes_content',
  },
  {
    up: migration_20261218_030000_home_codealong_first_footer_youtube.up,
    down: migration_20261218_030000_home_codealong_first_footer_youtube.down,
    name: '20261218_030000_home_codealong_first_footer_youtube',
  },
  {
    up: migration_20261218_040000_header_footer_codealong_youtube.up,
    down: migration_20261218_040000_header_footer_codealong_youtube.down,
    name: '20261218_040000_header_footer_codealong_youtube'
  },
  {
    up: migration_20261218_050000_header_footer_codealong_youtube_rerun.up,
    down: migration_20261218_050000_header_footer_codealong_youtube_rerun.down,
    name: '20261218_050000_header_footer_codealong_youtube_rerun'
  },
  {
    up: migration_20261218_163134_code_along_remove_breadcrumb.up,
    down: migration_20261218_163134_code_along_remove_breadcrumb.down,
    name: '20261218_163134_code_along_remove_breadcrumb',
  },
  {
    up: migration_20261219_170000_news_jerry_clark_airport_shirt.up,
    down: migration_20261219_170000_news_jerry_clark_airport_shirt.down,
    name: '20261219_170000_news_jerry_clark_airport_shirt',
  },
  {
    up: migration_20261219_180000_news_jerry_clark_airport_shirt_en.up,
    down: migration_20261219_180000_news_jerry_clark_airport_shirt_en.down,
    name: '20261219_180000_news_jerry_clark_airport_shirt_en',
  },
];
