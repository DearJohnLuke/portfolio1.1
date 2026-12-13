import en from "./en";
import fr from "./fr";
import nl from "./nl";
import { defaultLocale } from "../config";

const messages = { en, fr, nl };

export const getMessages = (locale) => messages[locale] || messages[defaultLocale];
