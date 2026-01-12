export interface SalesScenario {
  id: string;
  stage: string;
  scenario_title: string;
  context_intro: string;
  action_do_text: string;
  action_dont_text: string;
}

export enum AppRoute {
  HOME = 'home',
  LIST = 'list',
  DETAIL = 'detail'
}