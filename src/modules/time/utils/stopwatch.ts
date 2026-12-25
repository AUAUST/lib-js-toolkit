import { StateError } from "#errors/StateError.ts";
import { compose } from "#modules/composer/utils/compose.ts";
import { getters } from "#modules/composer/utils/getters.ts";
import { methods } from "#modules/composer/utils/methods.ts";
import { isNaN } from "#modules/number/guards/isNaN.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";
import { toNumber } from "#modules/number/utils/toNumber.ts";
import { readonly } from "#modules/object/services/readonly.ts";
import { defineGetters } from "#modules/object/utils/defineGetters.ts";
import { freeze } from "#modules/object/utils/freeze.ts";
import { toNullPrototype } from "#modules/object/utils/toNullPrototype.ts";

/**
 * A utility for measuring elapsed time across one or more running periods.
 */
export interface Stopwatch<Identifier = unknown> {
  (): number;

  /**
   * The timestamp when the timer was started, on the selected clock's timeline.
   */
  readonly start: number;
  /**
   * Whether the timer is currently running.
   */
  readonly running: boolean;
  /**
   * All laps that have been recorded on the timer.
   */
  readonly laps: readonly Lap<Identifier>[];
  /**
   * The non-contiguous periods during which the timer has been running.
   */
  readonly periods: readonly Period[];
  /**
   * Records a new lap and returns the elapsed time since the last lap.
   *
   * @throws {StateError} while the timer is paused or stopped.
   */
  lap(key?: Identifier): number;
  /**
   * Clears all recorded laps.
   */
  clear(): void;
  /**
   * Pauses the timer. Calling this on an already paused timer has no effect.
   */
  pause(): void;
  /**
   * Resumes a paused or stopped timer. Calling this on a running timer
   * has no effect.
   */
  resume(): void;
  /**
   * Stops the timer and clears its elapsed time, periods, and laps.
   */
  stop(): void;
  /**
   * Restarts the timer and clears its elapsed time, periods, and laps.
   */
  restart(): void;
}

/**
 * A recorded lap of a stopwatch, with times in milliseconds.
 */
export interface Lap<Identifier = unknown> {
  /**
   * The position of the lap in the sequence of recorded laps.
   */
  readonly index: number;
  /**
   * A key identifying the lap.
   */
  readonly name: Identifier | undefined;
  /**
   * The relative time since the last lap or the start of the timer.
   */
  readonly duration: number;
  /**
   * The absolute elapsed time since the start of the timer, excluding pauses.
   */
  readonly timestamp: number;
}

/**
 * An uninterrupted run of a stopwatch, with times in milliseconds.
 */
export interface Period {
  /**
   * The position of the period in the sequence of recorded periods.
   */
  readonly index: number;
  /**
   * The timestamp when this running period started.
   */
  readonly start: number;
  /**
   * The timestamp when this running period ended, or `undefined` while
   * it is active.
   */
  readonly end: number | undefined;
  /**
   * The duration of this running period.
   */
  readonly duration: number;
}

/**
 * The options of `stopwatch`, setting its clock and start.
 */
export interface StopwatchOptions {
  /**
   * Whether to use `performance.now()` instead of `Date.now()` for measuring
   * time. Defaults to `true`, except when `start` is a `Date` and this
   * option is omitted.
   */
  usePerformance?: boolean | undefined;

  /**
   * The timestamp to use as the start time for the stopwatch, if different
   * than the current time.
   */
  startAt?: Date | number | undefined;
}

interface PeriodState {
  start: number;
  end: number | undefined;
}

function flag(options: StopwatchOptions) {
  const usePerformance = (
    options.usePerformance ??
    (globalThis.performance !== undefined && !(options.startAt instanceof Date))
  );

  const now = usePerformance
    ? performance.now.bind(performance)
    : Date.now.bind(Date);

  let { startAt = now() } = options;

  if (startAt instanceof Date) {
    if (usePerformance) {
      return {
        now,
        startAt: now() - (Date.now() - startAt.getTime()),
      };
    }

    return {
      now,
      startAt: startAt.getTime(),
    };
  }

  if (isNaN((startAt = toNumber(startAt)))) {
    throw new TypeError(`Invalid startAt value: '${options.startAt}'`);
  }

  return {
    now,
    startAt,
  };
}

/**
 * Starts a stopwatch, returned as a function giving the elapsed milliseconds,
 * pauses excluded. A date or timestamp alone sets `startAt`.
 *
 * @throws {TypeError} when `startAt` is not a number or a date.
 * @observing
 */
export function stopwatch<Identifier>(
  options: StopwatchOptions | Date | number = {},
): Stopwatch<Identifier> {
  const { now, startAt } = flag(
    isNumber(options) || options instanceof Date
      ? {
          startAt: options,
        }
      : options,
  );

  let start = startAt;
  let running = true;
  let elapsed = 0;
  let previousLap = 0;
  let activePeriod: PeriodState | undefined;

  const laps: Lap<Identifier>[] = [];
  const periods: Period[] = [];

  function openPeriod(at: number) {
    const state: PeriodState = {
      start: at,
      end: undefined,
    };

    const period = toNullPrototype<Period>({
      index: periods.length,
      start: state.start,
    });

    defineGetters(period, {
      end: () => state.end,
      duration: () => (state.end ?? now()) - state.start,
    });

    activePeriod = state;

    periods.push(freeze(period));
  }

  function elapsedSinceStart(at = now()): number {
    return elapsed + (running && activePeriod ? at - activePeriod.start : 0);
  }

  function reset(at: number, shouldRun: boolean) {
    if (running && activePeriod) {
      activePeriod.end = at;
    }

    laps.length = 0;
    periods.length = 0;

    elapsed = 0;
    previousLap = 0;
    start = at;
    running = shouldRun;
    activePeriod = undefined;

    if (shouldRun) {
      openPeriod(at);
    }
  }

  function clear() {
    laps.length = 0;
  }

  function pause() {
    if (!(running && activePeriod)) {
      return;
    }

    const current = now();

    elapsed += current - activePeriod.start;
    activePeriod.end = current;
    activePeriod = undefined;
    running = false;
  }

  function resume() {
    if (running) {
      return;
    }

    running = true;

    openPeriod(now());
  }

  function stop() {
    reset(now(), false);
  }

  function restart() {
    reset(now(), true);
  }

  function lap(key?: Identifier): number {
    if (!running) {
      throw new StateError(
        "Cannot record a lap while the stopwatch is not running",
      );
    }

    const current = elapsedSinceStart();

    const duration = current - previousLap;

    previousLap = current;

    laps.push(
      freeze(
        toNullPrototype<Lap<Identifier>>({
          index: laps.length,
          name: key,
          duration,
          timestamp: current,
        }),
      ),
    );

    return duration;
  }

  function stopwatch() {
    return elapsedSinceStart();
  }

  openPeriod(start);

  return freeze(
    compose(
      stopwatch,
      getters({
        start: () => start,
        running: () => running,
        laps: () => readonly(laps),
        periods: () => readonly(periods),
      }),
      methods({
        clear,
        pause,
        resume,
        stop,
        restart,
        lap,
      }),
    ),
  );
}
