import type { Dispatch, SetStateAction } from "react";

/** 座席の状態（0: 未使用として選択されていない / -1: 使用しない座席 / 1以上: 割り当てられた番号） */
export type Seats = number[];

export type SetSeats = Dispatch<SetStateAction<Seats>>;
export type SetViewValue = Dispatch<SetStateAction<number>>;
export type SetDimension = Dispatch<SetStateAction<number>>;
