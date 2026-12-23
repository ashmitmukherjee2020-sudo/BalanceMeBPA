"use strict";
const select = selector => document.querySelector(selector);
document.querySelectorAll("[data-copy]").forEach(element => {
  element.textContent = content[element.dataset.copy];
});
function addCards(container, cards) {
  for (const card of cards) {
    const article = select("#card").content.firstElementChild.cloneNode(true);
    const field = selector => article.querySelector(selector);
    field(".art").src = card.image;
    field("h3").textContent = card.title;
    field(".statement").textContent = card.statement;
    field(".explain").textContent = card.details;
    field(".open-label").textContent = content.more;
    field(".close-label").textContent = content.less;
    field(".context").textContent = " about " + card.title.toLowerCase();
    const citations = field(".citations");
    citations.append(card.sources.length > 1 ? "Sources  " : "Source  ");
    card.sources.forEach((key, index) => {
      const link = document.createElement("a");
      link.href = "#ref-" + key;
      link.textContent = content.references[key].label;
      if (index) citations.append(" · ");
      citations.append(link);
    });
    field("details").addEventListener("toggle", schedule);
    container.append(article);
  }
}
addCards(select("#risks"), content.risks);
addCards(select("#positives"), content.benefits);

for (const [key, source] of Object.entries(content.references)) {
  const reference = document.createElement("p");
  reference.id = "ref-" + key;
  const journal = document.createElement("cite");
  journal.textContent = source.publication;
  const link = document.createElement("a");
  link.href = source.url;
  link.textContent = source.url.replace("https://", "");
  reference.append(source.entry + " ", journal, ", " + source.date + ", ", link, ".");
  select("#references").append(reference);
}

const dawn = select(".dawn");
const sky = select(".sky");
const day = select(".daylight");
const stars = select(".stars");
const moon = select(".moon");
const sun = select(".sunrise");
const ridge = select(".ridge");
const turn = select("#turn");

function drawDawn() {
  const progress = clamp(-dawn.getBoundingClientRect().top / (dawn.offsetHeight - sky.offsetHeight));
  const light = clamp((progress - .08) / .78);
  const fade = clamp((progress - .54) / .31);
  day.style.opacity = light;
  stars.style.opacity = 1 - light;
  stars.style.transform = `translateY(${-12 * light}%)`;
  moon.style.transform = `translate(-50%, -50%) translate(${light*24}vw, ${light*53}svh) rotate(${light*50}deg)`;
  moon.style.opacity = clamp(1 - light * 1.8);
  sun.style.transform = `translate(-50%, -50%) translateY(${41 * (1-light)**2}svh)`;
  sun.style.opacity = clamp((light-.2)*2.4);
  ridge.style.filter = `brightness(${.35 + light*.65})`;
  turn.style.opacity = fade;
  turn.style.transform = `translateY(${(1-fade)*48}px)`;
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
  drawDawn();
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
  for (const element of [header, intro, device, world, reveal, day, stars, moon, sun, ridge, turn]) element.removeAttribute("style");
  draw();
}
reduced.addEventListener("change", configure);
addEventListener("scroll", schedule, {passive:true});
addEventListener("resize", schedule);
configure();
