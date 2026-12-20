(() => {
  function revealLinkedUpdate() {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
    const story = document.getElementById(id);
    if (!story || !story.matches("details.update-disclosure")) return;
    story.open = true;
    requestAnimationFrame(() => { story.scrollIntoView({block: "start"}); });
  }
  revealLinkedUpdate();
  window.addEventListener("hashchange", revealLinkedUpdate);
})();
