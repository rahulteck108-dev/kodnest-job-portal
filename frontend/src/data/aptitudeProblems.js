import { timeWorkProblems } from './aptitude/TimeWork';
import { profitLossProblems } from './aptitude/ProfitLoss';
import { verbalAbilityProblems } from './aptitude/VerbalAbility';
import { probabilityProblems } from './aptitude/Probability';
import { dataInterpretationProblems } from './aptitude/DataInterpretation';
import { numberSystemProblems } from './aptitude/NumberSystem';
import { logicalReasoningProblems } from './aptitude/LogicalReasoning';
import { percentageProblems } from './aptitude/Percentage';

export const aptitudeProblems = [
    ...timeWorkProblems,
    ...profitLossProblems,
    ...verbalAbilityProblems,
    ...probabilityProblems,
    ...dataInterpretationProblems,
    ...numberSystemProblems,
    ...logicalReasoningProblems,
    ...percentageProblems
];
