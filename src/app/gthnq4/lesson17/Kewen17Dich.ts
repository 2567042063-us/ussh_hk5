import { flattenDialogue, flattenText } from "../convertdata-kewen-translation";
import { dialogue2, dialogue3, text1, text1Title } from "./Kewen";

export { flattenDialogue, flattenText } from "../convertdata-kewen-translation";
export type { VocabSentence } from "../convertdata-kewen-translation";

export const dataBai17Text1 = flattenText([[text1Title], ...text1]);

export const dataBai17Dialogue2 = flattenDialogue(dialogue2);

export const dataBai17Dialogue3 = flattenDialogue(dialogue3);
