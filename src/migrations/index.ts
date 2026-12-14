import * as migration_20261214_092856_initial from './20261214_092856_initial';
import * as migration_20261214_120037_contact_emails from './20261214_120037_contact_emails';

export const migrations = [
  {
    up: migration_20261214_092856_initial.up,
    down: migration_20261214_092856_initial.down,
    name: '20261214_092856_initial',
  },
  {
    up: migration_20261214_120037_contact_emails.up,
    down: migration_20261214_120037_contact_emails.down,
    name: '20261214_120037_contact_emails'
  },
];
