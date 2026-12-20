import { $ } from "bun";

/**
 * Prevent sleep until process ends.
 */
export default function caffeinate() {
  $`caffeinate -i -w ${process.pid}`;
}
