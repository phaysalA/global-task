import { useState, useEffect } from 'react';
import { mockTimeSlotsByDate, type TimeSlotData } from '@/constants/mockData';

type UseShiftsParams = {
  date: number;
};

type UseShiftsResult = {
  shifts: TimeSlotData[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
};

export const useShifts = ({ date }: UseShiftsParams): UseShiftsResult => {
  const [shifts, setShifts] = useState<TimeSlotData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchShifts = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setShifts(mockTimeSlotsByDate[date] || []);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to fetch shifts')
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchShifts();
  }, [date]);

  return {
    shifts,
    isLoading,
    error,
    refetch: fetchShifts,
  };
};
