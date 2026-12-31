import { expect, test } from "bun:test";
import { LOCALE_MAP, validateLocales } from "./locales.mjs";

test("translation batches accept configured targets only", () => {
  expect(validateLocales(["en", "zh-Hant"])).toEqual(["en", "zh-Hant"]);
  expect(LOCALE_MAP["zh-Hant"]).toBe("zh-TW");
  for (const value of ["zh-Hans", "..", "../en", "constructor", "__proto__"]) {
    expect(() => validateLocales(["en", value])).toThrow("Unsupported locale");
  }
});
