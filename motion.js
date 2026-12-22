"use strict";
const select = selector => document.querySelector(selector);
document.querySelectorAll("[data-copy]").forEach(element => {
  element.textContent = content[element.dataset.copy];
});
for (const { label, url } of content.sources) {
  const linked = /^https?:\/\//i.test(url);
  const item = document.createElement(linked ? "a" : "p");
  if (linked) item.href = url;
  item.textContent = label;
  select("#references").append(item);
}
const picture = select("#picture");
picture.src = content.image;
picture.alt = content.imageDescription;

const journey = select(".journey");
const stage = select(".stage");
const device = select(".device");
const intro = select(".intro");
const header = select("header");
const world = select(".world");
const reveal = select(".reveal");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = n => Math.max(0, Math.min(1, n));
let frame;
function draw() {
  frame = null;
  if (reduced.matches) return;
  const height = stage.clientHeight;
  const progress = clamp(-journey.getBoundingClientRect().top / (journey.offsetHeight - height));
  const travel = clamp(progress / .84);
  const straighten = 1 - (1 - clamp(progress / .55)) ** 3;
  const zoom = 1.24 * Math.max(stage.clientWidth / device.offsetWidth, height / device.offsetHeight);
  const scale = zoom ** (travel ** 1.6);
  const shift = (height / 2 - device.offsetTop - device.offsetHeight / 2) * straighten;
  device.style.transform = `translate(-50%,${shift}px) rotate(${-11 * (1-straighten)}deg) scale(${scale})`;
  intro.style.transform = `translateY(${-height * progress * .6}px)`;
  intro.style.opacity = clamp(1-progress*4);
  header.style.opacity = clamp(1-progress*4);
  header.inert = progress >= .25;
  world.style.transform = `translateY(${progress*20}%) scale(${1+progress*.45})`;
  reveal.style.opacity = clamp((progress-.77)/.16);
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(draw);
}
function configure() {
  header.inert = false;
  (reduced.matches ? journey : stage).append(reveal);
  for (const element of [header, intro, device, world, reveal]) element.removeAttribute("style");
  draw();
}
reduced.addEventListener("change", configure);
addEventListener("scroll", schedule, {passive:true});
addEventListener("resize", schedule);
configure();
