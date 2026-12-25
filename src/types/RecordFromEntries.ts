import type { Assigned } from "#types/Assigned.ts";
import type { IsAny } from "#types/IsAny.ts";
import type { ToRecordKey } from "#types/ToRecordKey.ts";

type EntryRecord<Entry> = Entry extends readonly [PropertyKey, unknown]
  ? {
      [Key in Entry[0] as ToRecordKey<Key>]: Entry[1];
    }
  : never;

type EntryValue<Entry, Key extends PropertyKey> = Entry extends readonly [
  infer EntryKey,
  infer Value,
]
  ? Key extends EntryKey
    ? Value
    : never
  : never;

/**
 * The record entries build, as `Object.fromEntries` does: numeric keys become
 * strings and a later entry of a tuple wins.
 */
export type RecordFromEntries<
  Entries extends Iterable<readonly [PropertyKey, unknown]>,
> = IsAny<
  Entries,
  any,
  Entries extends readonly [
    infer First extends readonly [PropertyKey, unknown],
    ...infer Rest extends readonly (readonly [PropertyKey, unknown])[],
  ]
    ? Assigned<EntryRecord<First>, [RecordFromEntries<Rest>]>
    : Entries extends readonly []
      ? {}
      : Entries extends Iterable<
            infer Entry extends readonly [PropertyKey, unknown]
          >
        ? {
            [Key in Entry[0] as ToRecordKey<Key>]: EntryValue<Entry, Key>;
          }
        : never
>;
