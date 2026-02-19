export const calculateCurrentTimePosition = (
  startHour: number = 6,
  endHour: number = 22,
  slotHeight: number
): number => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  if (currentHour < startHour || currentHour > endHour) {
    return 0;
  }

  const totalMinutesFromStart =
    (currentHour - startHour) * 60 + currentMinute - 30;
  return (totalMinutesFromStart / 30) * slotHeight;
};
