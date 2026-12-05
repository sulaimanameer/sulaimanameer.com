/**
 * Runs in <head> before first paint. Applies the stored theme ("light" | "dark"),
 * falling back to the system preference, and keeps following the system while
 * no explicit choice is stored.
 */
export const themeScript = `(function(){try{var d=document.documentElement,m=window.matchMedia("(prefers-color-scheme: dark)");var a=function(){var t=null;try{t=localStorage.getItem("theme")}catch(e){}d.classList.toggle("dark",t==="dark"||(t!=="light"&&m.matches))};a();m.addEventListener("change",a)}catch(e){}})()`;
