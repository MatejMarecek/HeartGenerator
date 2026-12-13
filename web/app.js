import { path } from "../build/dev/javascript/heart_studio/heart_studio.mjs";

const $ = (id) => document.getElementById(id);
const form = $("studio-form");
const equations = [
  ["4 sin³(t)", "3 cos(t) − 1.3 cos(2t) − 0.6 cos(3t) − 0.2 cos(4t)"],
  ["3.5 sin(t) − sin(3t) + 0.7 sin(29.25t)", "4 cos(t) − 1.5 cos(2t) − 0.6 cos(3t) − 0.2 cos(4t)"],
  ["3.5 sin(t) − sin(3t)", "4 cos(t) − 1.5 cos(2t) − 0.6 cos(3t) − 0.2 cos(4t) + 0.7 cos(29.25t)"],
  ["4.5 sin(t) − sin(3t) + 0.8 sin(15.25t)", "4 cos(t) − 1.5 cos(2t) − 0.6 cos(3t) − 0.3 cos(4t) + 0.8 cos(15.25t)"],
  ["4 sin(t) − sin(3t) − 0.2 cos(10.5t)", "4 cos(t) − 2 cos(2t) − cos(3t) + 0.15 sin(8t)"],
  ["5 sin(t) − sin(3t)", "5 cos(t) − 1.5 cos(2t) − cos(3t)"],
  ["2.5 sin(t) − 0.8 sin(3t) + 0.5 cos(36t/7)", "2.7 cos(t) − cos(2t) − 0.5 cos(3t) + 0.5 sin(36t/7)"],
  ["3 sin(sin(t)) − sin(3 sin(t))", "2 cos(t) − cos(3 sin(t))"],
  ["3 sin(t) − sin(3t) + 0.5 cos(t)", "3.3 cos(t) − 1.5 cos(2t) − cos(3t)"],
];
const scales = [51, 45, 45, 38, 43, 42, 50, 68, 46];

function render() {
  const shape = Number($("shape").value);
  const precision = Number($("precision").value);
  const scale = scales[shape] * Number($("size").value) / 100;
  const heart = $("heart");

  heart.setAttribute("d", path(shape, precision));
  heart.setAttribute("transform", `translate(300 285) scale(${scale})`);
  heart.setAttribute("fill", $("heart-color").value);
  heart.setAttribute("stroke", $("outline-color").value);
  heart.setAttribute("stroke-width", $("outline").value);
  $("art-background").setAttribute("fill", $("background-color").value);
  $("art-pattern").setAttribute("visibility", $("pattern").checked ? "visible" : "hidden");
  $("art-message").textContent = $("message").value;
  $("art-message").setAttribute("fill", $("outline-color").value);
  $("equation").textContent = `x = ${equations[shape][0]}\ny = ${equations[shape][1]}`;
  $("size-value").value = `${$("size").value}%`;
  $("precision-value").value = $("precision").value;
  $("outline-value").value = `${$("outline").value} px`;
  for (const id of ["heart-color", "background-color", "outline-color"]) {
    $(`${id}-value`).textContent = $(id).value.toUpperCase();
  }
}

form.addEventListener("input", render);
form.addEventListener("change", render);
form.addEventListener("reset", () => requestAnimationFrame(render));

$("download").addEventListener("click", () => {
  const svg = new XMLSerializer().serializeToString($("art"));
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "heart-studio.svg";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

render();
