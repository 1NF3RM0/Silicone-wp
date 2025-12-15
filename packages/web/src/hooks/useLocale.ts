"use client";

import { useState, useEffect } from "react";

export function useLocale() {
  const [locale, setLocale] = useState("en");

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setLocale(navigator.language.split("-")[0]);
    }
  }, []);

  return locale;
}
