import * as en from "./en";
import * as ko from "./ko";

export type Lang = "en" | "ko";
export type Content = typeof en;
export type { Credit } from "./en";

export const languages: Lang[] = ["en", "ko"];
export const content: Record<Lang, Content> = { en, ko };
