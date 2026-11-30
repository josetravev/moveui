const KEY = "ml-theme";

/** Runs before first paint (inlined in <head>): no flash of the wrong theme. */
export const themeScript = `try{var t=localStorage.getItem("${KEY}");document.documentElement.dataset.theme=(t==="light"||t==="dark")?t:"system"}catch(e){document.documentElement.dataset.theme="system"}`;
