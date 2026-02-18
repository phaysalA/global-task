export type ModalStackParams = {
  MonthSelectorModal: {
    selectedMonth: number;
    selectedYear: number;
    onSelectMonth: (month: number, year: number) => void;
  };
};
