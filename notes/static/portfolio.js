// Share the portfolio's preference when served under /notes/.
localStorage.setItem("theme", localStorage.getItem("dark") === "off" ? "light" : "dark")
document.addEventListener("themechange", ({ detail }) => {
  localStorage.setItem("dark", detail.theme === "dark" ? "on" : "off")
})

document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey ||
      event.target.closest?.("input, textarea, select, [contenteditable]") ||
      document.querySelector(".search-container.active, .global-graph-outer.active, dialog[open]")) return
  if (event.key.toLowerCase() === "d") document.querySelector(".darkmode")?.click()
  if (event.key === "Escape") document.querySelector(".robin")?.click()
}, true)
