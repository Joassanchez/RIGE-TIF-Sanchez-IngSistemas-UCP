try {
  var t = localStorage.getItem("rige-tema");
  if (t === "oscuro" || (t !== "claro" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.documentElement.setAttribute("data-tema", "oscuro");
  }
} catch (_err) {
  /* Almacenamiento local no disponible */
}
