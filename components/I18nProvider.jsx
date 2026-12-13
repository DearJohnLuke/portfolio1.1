"use client";

import { createContext, useContext } from "react";

const I18nContext = createContext(null);

export const I18nProvider = ({ locale, messages, children }) => (
  <I18nContext.Provider value={{ locale, t: messages }}>{children}</I18nContext.Provider>
);

// { locale: "fr", t: <messages of that language> }
export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
};
