import { Box } from "@mui/material";
import { useEffect } from "react";
import { shuffleSeats } from "../lib/shuffleSeats";
import type { Seats, SetSeats, SetViewValue } from "../types";

interface LoadingProps {
  setValue: SetViewValue;
  seats: Seats;
  setSeats: SetSeats;
  num: number;
}

export default function Loading({ setValue, seats, setSeats, num }: LoadingProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      setSeats(shuffleSeats(seats, num));
      setValue(3);
    }, 2500);
    return () => clearTimeout(timer);
    // 初回表示時に一度だけ席替えを実行する
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box>
      <div className="spinner type1">
        <span>Loading...</span>
      </div>
    </Box>
  );
}
