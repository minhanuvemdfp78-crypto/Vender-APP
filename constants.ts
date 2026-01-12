import { SalesScenario } from './types';
import { STAGE_V_DATA } from './data/stage_v';
import { STAGE_E1_DATA } from './data/stage_e1';
import { STAGE_N_DATA } from './data/stage_n';
import { STAGE_D_DATA } from './data/stage_d';
import { STAGE_E2_DATA } from './data/stage_e2';
import { STAGE_R_DATA } from './data/stage_r';

// Consolidated data from modular files
export const SALES_DATA: SalesScenario[] = [
  ...STAGE_V_DATA,
  ...STAGE_E1_DATA,
  ...STAGE_N_DATA,
  ...STAGE_D_DATA,
  ...STAGE_E2_DATA,
  ...STAGE_R_DATA
];
