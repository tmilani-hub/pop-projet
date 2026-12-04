let zoom = 1;

const $ = (id) => document.getElementById(id);

function zoomer(valeur, x = innerWidth / 2, y = innerHeight / 2) {
  const vue = $("viewport");
  const nouveau = Math.min(4, Math.max(1, valeur));
  const ratio = nouveau / zoom;
  const left = (vue.scrollLeft + x) * ratio - x;
  const top = (vue.scrollTop + y) * ratio - y;
  zoom = nouveau;
  $("image-jeu").style.width = zoom * 100 + "%";
  $("image-jeu").style.height = zoom * 100 + "%";
  vue.scrollLeft = left;
  vue.scrollTop = top;
  $("zoom-range").value = zoom;
}

$("zoom-range").addEventListener("input", (e) => zoomer(Number(e.target.value)));
$("zoom-plus").addEventListener("click", () => zoomer(zoom + 0.5));
$("zoom-moins").addEventListener("click", () => zoomer(zoom - 0.5));

$("viewport").addEventListener("wheel", (e) => {
  e.preventDefault();
  zoomer(zoom - e.deltaY * (e.ctrlKey ? 0.01 : 0.002), e.clientX, e.clientY);
}, { passive: false });

let glisse = false;
$("viewport").addEventListener("mousedown", () => (glisse = true));
document.addEventListener("mouseup", () => (glisse = false));
document.addEventListener("mousemove", (e) => {
  if (glisse) $("viewport").scrollBy(-e.movementX, -e.movementY);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("reponse").blur();
  else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
    $("form-reponse").classList.remove("none");
    $("reponse").focus();
  }
});

$("reponse").addEventListener("blur", () => $("form-reponse").classList.add("none"));

$("form-reponse").addEventListener("submit", (e) => {
  e.preventDefault();
  $("reponse").value = "";
  $("reponse").blur();
});

$("btn-tiroir").addEventListener("click", () => $("tiroir").classList.toggle("none"));
