const cookieName = "haku_locale";

/** @param {string} cookies */
export function savedLocale(cookies) {
  const value = cookies.split(";").map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${cookieName}=`))
    ?.slice(cookieName.length + 1);
  return value === "es" || value === "en" ? value : undefined;
}

/** @param {string} language */
export function localeFromLanguage(language) {
  return /^es(?:-[a-z0-9]{1,8})*$/i.test(language) ? "es" : "en";
}

/** @param {"es" | "en"} locale */
export function rememberLocale(locale) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${cookieName}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}
