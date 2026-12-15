import * as migration_20261215_000151_initial from './20261215_000151_initial';
import * as migration_20261215_030000_media_storage_fields from './20261215_030000_media_storage_fields';
import * as migration_20261215_040000_preview_autosave from './20261215_040000_preview_autosave';
import * as migration_20261215_041257_seo_fields from './20261215_041257_seo_fields';
import * as migration_20261215_041504_quote_requests from './20261215_041504_quote_requests';
import * as migration_20261215_211214_homepage_rebuilds_menu from './20261215_211214_homepage_rebuilds_menu';

export const migrations = [
  {
    up: migration_20261215_000151_initial.up,
    down: migration_20261215_000151_initial.down,
    name: '20261215_000151_initial',
  },
  {
    up: migration_20261215_030000_media_storage_fields.up,
    down: migration_20261215_030000_media_storage_fields.down,
    name: '20261215_030000_media_storage_fields',
  },
  {
    up: migration_20261215_040000_preview_autosave.up,
    down: migration_20261215_040000_preview_autosave.down,
    name: '20261215_040000_preview_autosave',
  },
  {
    up: migration_20261215_041257_seo_fields.up,
    down: migration_20261215_041257_seo_fields.down,
    name: '20261215_041257_seo_fields',
  },
  {
    up: migration_20261215_041504_quote_requests.up,
    down: migration_20261215_041504_quote_requests.down,
    name: '20261215_041504_quote_requests',
  },
  {
    up: migration_20261215_211214_homepage_rebuilds_menu.up,
    down: migration_20261215_211214_homepage_rebuilds_menu.down,
    name: '20261215_211214_homepage_rebuilds_menu'
  },
];
