import { Question } from "@/types/study";
import { DOMAIN_1_QUESTIONS } from "./domain1";
import { DOMAIN_1_EXTRA } from "./domain1_extra";
import { DOMAIN_2_QUESTIONS } from "./domain2";
import { DOMAIN_2_EXTRA } from "./domain2_extra";
import { DOMAIN_3_QUESTIONS } from "./domain3";
import { DOMAIN_3_EXTRA } from "./domain3_extra";
import { DOMAIN_4_QUESTIONS } from "./domain4";
import { DOMAIN_4_EXTRA } from "./domain4_extra";
import { DOMAIN_5_QUESTIONS } from "./domain5";
import { DOMAIN_5_EXTRA } from "./domain5_extra";

export const QUESTIONS: Question[] = [
  ...DOMAIN_1_QUESTIONS,
  ...DOMAIN_1_EXTRA,
  ...DOMAIN_2_QUESTIONS,
  ...DOMAIN_2_EXTRA,
  ...DOMAIN_3_QUESTIONS,
  ...DOMAIN_3_EXTRA,
  ...DOMAIN_4_QUESTIONS,
  ...DOMAIN_4_EXTRA,
  ...DOMAIN_5_QUESTIONS,
  ...DOMAIN_5_EXTRA,
];
