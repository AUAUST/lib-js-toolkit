import { valueOf } from "#modules/general/utils/valueOf.ts";
import { isString } from "#modules/string/guards/isString.ts";

function isDigitAt(string: string, index: number): boolean {
  const code = string.charCodeAt(index);

  return code >= 48 && code <= 57;
}

function digitRunEnd(string: string, start: number): number {
  let end = start;

  while (isDigitAt(string, end)) {
    end++;
  }

  return end;
}

function significantStart(string: string, start: number, end: number): number {
  let index = start;

  while (index < end - 1 && string.charCodeAt(index) === 48) {
    index++;
  }

  return index;
}

function orderOf(left: number | string, right: number | string): -1 | 0 | 1 {
  if (left === right) {
    return 0;
  }

  return left < right ? -1 : 1;
}

function orderDigitRuns(
  left: string,
  leftStart: number,
  leftEnd: number,
  right: string,
  rightStart: number,
  rightEnd: number,
): -1 | 0 | 1 {
  const leftDigits = left.slice(
    significantStart(left, leftStart, leftEnd),
    leftEnd,
  );

  const rightDigits = right.slice(
    significantStart(right, rightStart, rightEnd),
    rightEnd,
  );

  return (
    orderOf(leftDigits.length, rightDigits.length) ||
    orderOf(leftDigits, rightDigits)
  );
}

function orderStrings(left: string, right: string): -1 | 0 | 1 {
  let leftIndex = 0;
  let rightIndex = 0;
  let zeroOrder: -1 | 0 | 1 = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    const leftEnd = digitRunEnd(left, leftIndex);
    const rightEnd = digitRunEnd(right, rightIndex);

    if (leftEnd === leftIndex || rightEnd === rightIndex) {
      const order = orderOf(
        left.charCodeAt(leftIndex),
        right.charCodeAt(rightIndex),
      );

      if (order !== 0) {
        return order;
      }

      leftIndex++;
      rightIndex++;

      continue;
    }

    const order = orderDigitRuns(
      left,
      leftIndex,
      leftEnd,
      right,
      rightIndex,
      rightEnd,
    );

    if (order !== 0) {
      return order;
    }

    zeroOrder ||= orderOf(leftEnd - leftIndex, rightEnd - rightIndex);
    leftIndex = leftEnd;
    rightIndex = rightEnd;
  }

  return (
    orderOf(left.length - leftIndex, right.length - rightIndex) || zeroOrder
  );
}

/**
 * Orders values in natural order, as an `array` `Comparator`: strings first,
 * digit runs by value then fewer leading zeros, other characters by code unit;
 * anything else ties after.
 *
 * @throws What an operand's `valueOf` throws.
 * @pure
 */
export function natural(left: unknown, right: unknown): -1 | 0 | 1 {
  const leftValue = valueOf(left);
  const rightValue = valueOf(right);

  if (!isString(leftValue) || !isString(rightValue)) {
    return orderOf(isString(leftValue) ? 0 : 1, isString(rightValue) ? 0 : 1);
  }

  return orderStrings(leftValue, rightValue);
}
