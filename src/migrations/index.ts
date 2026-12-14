import * as migration_20261214_092856_initial from './20261214_092856_initial';
import * as migration_20261214_120037_contact_emails from './20261214_120037_contact_emails';
import * as migration_20261214_122224_promotions from './20261214_122224_promotions';
import * as migration_20261214_123000_seed_term1_2027_promotion from './20261214_123000_seed_term1_2027_promotion';
import * as migration_20261214_125242_kindergarten_school_type from './20261214_125242_kindergarten_school_type';

export const migrations = [
  {
    up: migration_20261214_092856_initial.up,
    down: migration_20261214_092856_initial.down,
    name: '20261214_092856_initial',
  },
  {
    up: migration_20261214_120037_contact_emails.up,
    down: migration_20261214_120037_contact_emails.down,
    name: '20261214_120037_contact_emails',
  },
  {
    up: migration_20261214_122224_promotions.up,
    down: migration_20261214_122224_promotions.down,
    name: '20261214_122224_promotions',
  },
  {
    up: migration_20261214_123000_seed_term1_2027_promotion.up,
    down: migration_20261214_123000_seed_term1_2027_promotion.down,
    name: '20261214_123000_seed_term1_2027_promotion',
  },
  {
    up: migration_20261214_125242_kindergarten_school_type.up,
    down: migration_20261214_125242_kindergarten_school_type.down,
    name: '20261214_125242_kindergarten_school_type'
  },
];
