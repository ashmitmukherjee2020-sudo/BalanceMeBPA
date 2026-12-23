"use strict";
// Local preview and custom domain default. GitHub Pages uses the hosting project.
const repo = location.hostname === "ashmitmukherjee2020-sudo.github.io"
  ? location.pathname.split("/")[1] : "BalanceMeBPA";
const path = "ashmitmukherjee2020-sudo/" + encodeURIComponent(repo);
const issues = "https://github.com/" + path + "/issues";
const api = "https://api.github.com/repos/" + path + "/issues";
const topics = {
  Sleep: "What helps you wind down after a long day online?",
  Focus: "How do you keep group chats from interrupting homework?",
  Movement: "What’s your favorite way to get moving between classes?",
  Connection: "How do you stay close to friends who live far away?",
  Creativity: "What’s the last thing you made on your phone?",
  Learning: "Which online tutorial taught you something unexpected?"
};
const get = id => document.getElementById(id);
const modal = document.querySelector("dialog");
const names = Object.keys(topics);
const prefix = name => "[BalanceMe: " + name + "] ";
let active = "All", rows = [], page = 1, busy = false, failed = false;
function node(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}
function link(text, href) {
  const a = node("a", text);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
get("all").href = issues + "?q=is%3Aissue+is%3Aopen+in%3Atitle+BalanceMe";
function compose(category, question = "") {
  get("category").value = category;
  get("question").value = question;
  modal.showModal();
  get("question").focus();
}
get("new").onclick = () => compose(active === "All" ? names[0] : active);
get("cancel").onclick = () => modal.close();
modal.querySelector("form").onsubmit = event => {
  event.preventDefault();
  const title = get("question").value.trim();
  if (!title) return get("question").focus();
  const params = new URLSearchParams({title:prefix(get("category").value) + title});
  window.open(issues + "/new?" + params, "_blank", "noopener,noreferrer");
  modal.close();
};
for (const name of ["All", ...names]) {
  const button = node("button", name);
  button.onclick = () => {active = name; render();};
  get("filters").append(button);
  if (name !== "All") get("category").add(new Option(name, name));
}
async function read(url) {
  const response = await fetch(url, {cache:"no-cache"});
  if (!response.ok) throw Error("Unable to load discussions");
  return response.json();
}
function thread(issue) {
  const box = document.createElement("details");
  const summary = node("summary", "");
  const title = issue.title.slice(prefix(issue.category).length);
  summary.append(node("small", issue.category + " · @" + issue.user.login),
    node("strong", title), node("small", issue.comments + (issue.comments === 1 ? " reply" : " replies")));
  const comments = node("div", "");
  const url = issues + "/" + issue.number;
  box.append(summary, node("p", issue.body || title), comments, link("Reply or report on GitHub ↗", url));
  let loaded = false;
  box.ontoggle = async () => {
    if (!box.open || !issue.comments || loaded) return;
    loaded = true;
    comments.textContent = "Loading replies…";
    try {
      const list = await read(api + "/" + issue.number + "/comments?per_page=100");
      comments.replaceChildren();
      for (const reply of list) comments.append(node("small", "@" + reply.user.login), node("p", reply.body));
      if (issue.comments > list.length) comments.append(link("Read all replies ↗", url));
    } catch {
      loaded = false;
      comments.textContent = "Open this thread on GitHub to see replies.";
    }
  };
  return box;
}
function render() {
  for (const b of get("filters").children) b.setAttribute("aria-pressed", String(b.textContent === active));
  const query = get("query").value.trim().toLowerCase();
  const matches = rows.filter(r => (active === "All" || active === r.category) &&
    (r.title + " " + (r.body || "")).toLowerCase().includes(query));
  const feed = get("threads");
  feed.replaceChildren(...matches.map(thread));
  get("status").textContent = busy ? "Loading discussions…" : failed ?
    "Couldn’t load discussions. Try refreshing or open GitHub below." :
    matches.length ? "" : query ? "No matches in the loaded discussions." : "No discussions here yet. Choose a question to start one.";
  if (!matches.length && !query && !busy) {
    for (const name of active === "All" ? names : [active]) {
      const prompt = node("button", topics[name]);
      prompt.prepend(node("small", name + " · Conversation starter"));
      prompt.onclick = () => compose(name, topics[name]);
      feed.append(prompt);
    }
  }
}
async function load(reset) {
  if (busy) return;
  busy = true;
  get("status").textContent = "Loading discussions…";
  try {
    const current = reset ? 1 : page;
    const data = await read(api + "?state=open&per_page=100&page=" + current);
    if (reset) rows = [];
    for (const item of data) {
      const category = names.find(name => item.title.startsWith(prefix(name)));
      if (category && !item.pull_request && !rows.some(r => r.number === item.number)) rows.push({...item, category});
    }
    page = current + 1;
    get("next").hidden = data.length < 100;
    failed = false;
  } catch {failed = true;}
  busy = false;
  render();
}
get("next").onclick = () => load(false);
get("refresh").onclick = () => load(true);
get("query").oninput = render;
load(true);
