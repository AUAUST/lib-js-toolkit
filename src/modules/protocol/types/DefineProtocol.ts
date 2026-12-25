/**
 * The registry entry tying a protocol's symbol to what its implementers hold,
 * for `ProtocolRegistry` to extend.
 */
export type DefineProtocol<
  Marker extends symbol,
  Implementation extends Record<Marker, unknown>,
> = {
  [Protocol in Marker]: Implementation;
};
