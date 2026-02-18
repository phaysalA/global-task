import { createModalStack, ModalStackConfig } from 'react-native-modalfy';

import { MonthSelectorModal } from './MonthSelectorModal';
import { ModalStackParams } from './types';

const config: ModalStackConfig = {
  MonthSelectorModal,
};

export const modalStack = createModalStack<ModalStackParams>(config);
export type { ModalStackParams };
