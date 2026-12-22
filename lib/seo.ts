import { SITE } from "./editorial";

export function localizedUrls(path = "", chinese = false) {
  const en = SITE + path;
  const zh = SITE + "/zh" + path;
  return {
    canonical: chinese ? zh : en,
    languages: { en, "zh-CN": zh, "x-default": en },
  };
}
