import type { Seats } from "../types";

/**
 * 使用しない座席（-1）を除いた座席に、ランダムな番号を割り当てた新しい配列を返す。
 * 元の配列は変更しない。
 */
export function shuffleSeats(seats: Seats, num: number): Seats {
  const updateSeats = [...seats];
  const numbersSet = new Set<number>();
  const nulls = updateSeats.filter((value) => value === -1).length;
  while (numbersSet.size < num - nulls) {
    const randomNum = Math.floor(Math.random() * (num - nulls)) + 1;
    numbersSet.add(randomNum);
  }
  const randomNums = Array.from(numbersSet);
  let i = 0;
  for (let index = 0; index < num; index++) {
    if (updateSeats[index] !== -1) updateSeats[index] = randomNums[i++];
  }
  return updateSeats;
}
