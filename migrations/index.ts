import * as migration_20261207_225100_initial_schema from './20261207_225100_initial_schema';
import * as migration_20261214_174725_shipstation_fields from './20261214_174725_shipstation_fields';
import * as migration_20261216_120000_axiomonepay_fields from './20261216_120000_axiomonepay_fields';
import * as migration_20261218_230417_payment_methods_settings from './20261218_230417_payment_methods_settings';

export const migrations = [
  {
    up: migration_20261207_225100_initial_schema.up,
    down: migration_20261207_225100_initial_schema.down,
    name: '20261207_225100_initial_schema',
  },
  {
    up: migration_20261214_174725_shipstation_fields.up,
    down: migration_20261214_174725_shipstation_fields.down,
    name: '20261214_174725_shipstation_fields',
  },
  {
    up: migration_20261216_120000_axiomonepay_fields.up,
    down: migration_20261216_120000_axiomonepay_fields.down,
    name: '20261216_120000_axiomonepay_fields',
  },
  {
    up: migration_20261218_230417_payment_methods_settings.up,
    down: migration_20261218_230417_payment_methods_settings.down,
    name: '20261218_230417_payment_methods_settings'
  },
];
