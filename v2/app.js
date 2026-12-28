// Choose once per page load, including when navigating back to Home.
document.documentElement.classList.toggle("quiet-room", Math.random() < 0.5);

const main = document.querySelector("main"),
  nav = document.querySelector("nav"),
  menu = document.querySelector("#menu");
const icons = {
  arrow: "M5 19 19 5M5 5h14v14",
  prayer: "M12 21 3 12C-3 4 7 -1 12 6C17 -1 27 4 21 12Z",
  events: "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 15h3m4 0h3",
  connect: "M21 11a9 9 0 0 1-13 8l-6 2 2-6A9 9 0 1 1 21 11ZM8 11h8",
  library: "M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15",
  pen: "M3 21l5-1L22 6l-4-4L4 16zM15 5l4 4",
};
const icon = (id) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[id]}"/></svg>`;
const link = (id, text) =>
  `<a class="pill" href="#${id}">${text} ${icon("arrow")}</a>`;
const tiles = (list) =>
  '<div class="tiles">' +
  list
    .map(
      ([id, title, desc, img = id]) =>
        `<a class="tile" href="#${id}"><span>${icon("arrow")}</span>${icon(img)}<h3>${title}</h3><p>${desc}</p></a>`,
    )
    .join("") +
  "</div>";
const item = (title, body) =>
  `<article class="item"><h3>${title}</h3><p>${body}</p></article>`;
const fold = (title, body) =>
  `<details><summary>${title}</summary><p>${body}</p></details>`;
const paths = [
  ["prayer", "Request prayer", "Share what’s on your heart."],
  ["events", "Bulletin board", "Find events and offers of help."],
  ["connect", "Connect", "Ask a question or meet for coffee."],
  ["library", "Library", "Explore Scripture and stories of faith."],
];
const beliefs = [
  [
    "He speaks. I listen.",
    "My sheep hear my voice, and I know them, and they follow me.",
    "John 10:27",
  ],
  [
    "He loves. I learn.",
    "Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and ye shall find rest unto your souls.",
    "Matthew 11:29",
  ],
  ["He asks. I obey.", "If ye love me, keep my commandments.", "John 14:15"],
  [
    "He leads. I follow.",
    "Then spake Jesus again unto them, saying, I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life.",
    "John 8:12",
  ],
];
const verses = (list) =>
  list
    .map(([title, verse, ref]) =>
      fold(title, verse + "<small>" + ref + " · KJV</small>"),
    )
    .join("");
const home = () => `<section class="hero"><div class="wrap">
<div class="kicker">A brotherhood for the long road</div>
<h1>The spark is only<br><em>the beginning.</em></h1>
<p class="lead">Follow Jesus alongside men who know your name, open God’s Word with you and walk with you through the hard days.</p>
<div class="actions">${link("connect", "Find your place")}<a href="#about">Why Ignite in Him? ↗</a></div>
</div></section>
<section class="wrap explore" aria-label="Explore Ignite">${tiles(paths)}</section>
<section class="feature"><div class="wrap split"><div><div class="kicker">Our foundation</div><h2>Jesus Christ is the model for my life.</h2></div><div><blockquote>“Iron sharpens iron; so a man sharpens his friend’s countenance.”</blockquote><small>Proverbs 27:17 · WEB</small></div></div></section>
<section class="wrap split"><div><div class="kicker">Faith in practice</div><h2>Four ways to follow Jesus.</h2><div class="actions"><a class="accent" href="#library">Explore the library ↗</a></div></div><div>${verses(beliefs)}</div></section>`;
const board = { events: "Events", services: "Services" };
const library = {
  library: "Scriptures",
  stories: "Testimonies",
  words: "Encouraging words",
  study: "Study links",
};
const connect = {
  connect: "Overview",
  question: "Ask a question",
  meet: "Get together",
  submit: "Share something",
};
const groups = [board, library, connect];
const calendar = () => {
  const dates = {
    7: "Men’s Breakfast",
    19: "IGNITE Night",
    28: "IGNITE MEN in the Community",
  };
  return `<div class="heading"><h3>November 2026</h3><p>Sample dates only. No events confirmed.</p></div>
 <div class="calendar">${"Sun Mon Tue Wed Thu Fri Sat"
   .split(" ")
   .map((d) => "<b>" + d + "</b>")
   .join("")}
 ${Array.from({ length: 30 }, (_, i) => (dates[i + 1] ? `<a href="#events/${i + 1}" aria-label="${dates[i + 1]}, November ${i + 1}">${i + 1}</a>` : `<span>${i + 1}</span>`)).join("")}</div>
 ${Object.entries(dates)
   .map(
     ([d, t]) =>
       `<div id="day${d}">${item(t, "November " + d + " · Sample event")}</div>`,
   )
   .join("")}
 ${fold("What happens at an IGNITE Night?", "We start with conversation and prayer. Worship and a personal story lead into a question to discuss in small groups. We close with prayer and time together.")}
 ${link("submit/event", "Suggest an event")}`;
};
const fields = {
  prayer: [
    "Request prayer",
    "You can leave your name and contact details blank.",
    [
      ["What can we pray for?", "text"],
      ["Your name (optional)"],
      ["Phone or email (optional)"],
      [
        "Who may see this?",
        [
          "Prayer team only",
          "Prayer team without my name",
          "Share anonymously at an IGNITE Night",
        ],
      ],
      ["I’d like someone to contact me", "check"],
    ],
  ],
  question: [
    "Ask a question",
    "What would you like to know?",
    [["Your question", "text"], ["Your name (optional)"], ["Phone or email"]],
  ],
  meet: [
    "Get together",
    "Choose a time that would work for you.",
    [
      [
        "What would you like to do?",
        ["Coffee", "Prayer", "Breakfast", "Just talk"],
      ],
      ["Days and times"],
      ["Part of town (optional)"],
      ["Your name"],
      ["Phone or email"],
    ],
  ],
  submit: [
    "Share something",
    "Suggest a contribution for the library or bulletin board.",
    [
      [
        "Type",
        ["Testimony", "Encouraging word", "Study link", "Event", "Other"],
      ],
      ["Title"],
      ["Your contribution", "text"],
    ],
  ],
  offer: [
    "Offer a service",
    "Describe the help you can offer.",
    [["Service"], ["Details", "text"], ["Area (optional)"]],
  ],
};
for (const id of ["offer", "submit"])
  fields[id][2].push(
    ["Your name"],
    ["Phone or email"],
    ["Ignite may publish this after review", "check"],
  );
function form(id, kind) {
  const selected = {
    story: "Testimony",
    word: "Encouraging word",
    event: "Event",
    link: "Study link",
  }[kind];
  return (
    `<form autocomplete="off"><p class="accent">Preview only. This form prepares a draft on your device. Nothing goes to Ignite.</p>` +
    fields[id][2]
      .map(([label, type], i) => {
        const attr =
          'name="f' +
          i +
          '" ' +
          (label.includes("optional") || type === "check" ? "" : "required");
        const input = Array.isArray(type)
          ? `<select ${attr}>${type.map((x) => "<option " + (x === selected ? "selected" : "") + ">" + x + "</option>").join("")}</select>`
          : type === "text"
            ? `<textarea rows="4" maxlength="4000" ${attr}></textarea>`
            : `<input maxlength="250" ${attr}>`;
        return type === "check"
          ? `<label><input type="checkbox" ${attr}>${label}</label>`
          : `<label>${label}${input}</label>`;
      })
      .join("") +
    `<button class="pill">Review draft</button><button type="reset">Clear</button><output></output><div hidden><textarea readonly aria-label="Draft" rows="7"></textarea><button type="button" class="outline pill">Copy draft</button></div></form>`
  );
}
function wireForm(id) {
  const f = main.querySelector("form"),
    out = f.querySelector("output"),
    box = f.querySelector("div"),
    draft = box.querySelector("textarea");
  f.oninput = f.onreset = () => {
    box.hidden = true;
    draft.value = "";
    out.textContent = "";
    if (id === "prayer") f.elements.f2.setCustomValidity("");
  };
  f.onsubmit = (e) => {
    e.preventDefault();
    if (
      id === "prayer" &&
      f.elements.f4.checked &&
      !f.elements.f2.value.trim()
    ) {
      f.elements.f2.setCustomValidity(
        "Add a phone number or email for follow-up.",
      );
      f.reportValidity();
      return;
    }
    draft.value =
      fields[id][0] +
      "\n" +
      fields[id][2]
        .map(([label, type], i) => {
          const el = f.elements["f" + i];
          if (
            id === "prayer" &&
            f.elements.f3.selectedIndex > 0 &&
            (i === 1 || i === 2)
          )
            return "";
          return (
            label +
            " — " +
            (type === "check"
              ? el.checked
                ? "Yes"
                : "No"
              : el.value.trim() || "—")
          );
        })
        .filter(Boolean)
        .join("\n");
    box.hidden = false;
    out.textContent =
      "Draft only. Nothing sent." +
      (id === "prayer" && f.elements.f3.selectedIndex
        ? " Name and contact omitted. Arrange follow-up separately and check the text for identifying details."
        : "");
    draft.focus();
  };
  box.querySelector("button").onclick = async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      out.textContent = "Copied to this device. Nothing sent.";
    } catch {
      draft.select();
      out.textContent = "Select Copy on your device. Nothing sent.";
    }
  };
}
const pages = {
  events: ["Bulletin board", "Explore gatherings and ways to help.", calendar],
  services: [
    "Bulletin board",
    "Sample listings only. No offers are live yet.",
    () =>
      tiles([
        ["offer", "Offer a service", "Prepare a listing for review.", "pen"],
      ]) +
      item("Yard work and snow clearing", "Help with outdoor chores nearby.") +
      item("Small home repairs", "A hand with leaky taps or loose doors.") +
      item(
        "Rides to appointments",
        "Weekday morning rides with advance notice.",
      ),
  ],
  connect: [
    "Let’s connect.",
    "Where would you like to start?",
    () =>
      tiles([
        [
          "question",
          "Ask a question",
          "About faith, Ignite or anything on your mind.",
          "connect",
        ],
        [
          "meet",
          "Get together",
          "Find a time for coffee, breakfast or prayer.",
          "events",
        ],
        [
          "submit",
          "Share something",
          "Suggest an event or a library resource.",
          "pen",
        ],
      ]),
  ],
  library: [
    "Library",
    "Scripture for the road ahead.",
    () =>
      verses([
        ...beliefs,
        [
          "Ignited",
          "Ye are the light of the world. A city that is set on an hill cannot be hid.",
          "Matthew 5:14",
        ],
        [
          "Together",
          "For where two or three are gathered together in my name, there am I in the midst of them.",
          "Matthew 18:20",
        ],
      ]),
  ],
  stories: [
    "Library",
    "Stories of faith in everyday life.",
    () =>
      item(
        "The first stories are still to come",
        "Prepare a testimony to share in your own words.",
      ) + link("submit/story", "Share your testimony"),
  ],
  words: [
    "Library",
    "Encouragement for a difficult day.",
    () =>
      verses([
        [
          "When you’re afraid",
          "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.",
          "Joshua 1:9",
        ],
        [
          "When you feel overwhelmed",
          "Fear thou not; for I am with thee: be not dismayed; for I am thy God.",
          "Isaiah 41:10, excerpt",
        ],
        [
          "When your heart breaks",
          "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
          "Psalm 34:18",
        ],
      ]) + link("submit/word", "Share an encouraging word"),
  ],
  study: [
    "Library",
    "Tools for studying Scripture.",
    () =>
      [
        [
          "Bible Gateway",
          "www.biblegateway.com",
          "Read and compare translations.",
        ],
        [
          "Blue Letter Bible",
          "www.blueletterbible.org",
          "Explore the original languages.",
        ],
        [
          "Bible Hub",
          "biblehub.com",
          "Compare commentaries and parallel texts.",
        ],
      ]
        .map(([name, url, desc]) =>
          item(`<a href="https://${url}/">${name} ↗</a>`, desc),
        )
        .join("") + link("submit/link", "Suggest a link"),
  ],
  about: [
    "About Ignite in Him",
    "A Christian brotherhood for men who want to follow Jesus together.",
    () =>
      `<div class="split"><div><h2>From spark to steady flame.</h2><p class="lead">Show up for breakfast. Get to know another man. Keep walking together through the ordinary weeks.</p><div class="actions">${link("events", "See the bulletin board")}</div></div><div>${fold("The Gathering", "Men come together for worship, a personal story and honest conversation.")}${fold("The Hub", "Smaller groups open Scripture together and pray for one another.")}${fold("The Breakfast", "Coffee and a shared meal make room for a first conversation.")}${fold("The Network", "Stay connected with other men between gatherings.")}</div></div><section class="split"><img src="../assets/ignite-logo-reversed.svg" width="300" alt="Ignite in Him"><div><h3>About the mark</h3><p class="lead">A single matchstick runs through the two colours of the flame. It captures the moment a spark becomes a light someone else can see.</p><div class="actions"><a class="accent" href="#brand">Brand guide ↗</a></div></div></section>`,
  ],
  brand: [
    "Brand guide",
    "Poppins type, cobalt blue and a spark of yellow.",
    () =>
      item(
        "Colour palette",
        "Ignite yellow #FDC904 · Cobalt #315DF2 · Midnight #090D14",
      ) +
      `<div class="tiles">` +
      ["horizontal", "horizontal-reversed", "stacked", "horizontal-white"]
        .map(
          (name, i) =>
            `<a class="tile" download href="ignite-in-him-logo-${name}.png"><img class="logo ${i % 2 ? "dark" : ""}" alt="${name}" src="ignite-in-him-logo-${name}.png">${["Primary", "Reversed", "Stacked", "White"][i]}<p>Download PNG ↓</p></a>`,
        )
        .join("") +
      "</div>",
  ],
};
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
nav.onclick = () => toggle(false);
function render() {
  let [id, kind] = location.hash.slice(1).split("/");
  if (id === "main") {
    main.focus();
    return;
  }
  if (!Object.hasOwn(pages, id) && !Object.hasOwn(fields, id)) id = "home";
  const group =
    groups.find((g) => Object.hasOwn(g, id)) || (id === "offer" ? board : null);
  const active =
    group === library
      ? "library"
      : group === board
        ? "events"
        : group === connect
          ? "connect"
          : id;
  document
    .querySelectorAll("header a")
    .forEach((a) =>
      a.hash === "#" + active
        ? a.setAttribute("aria-current", "page")
        : a.removeAttribute("aria-current"),
    );
  toggle(false);
  if (id === "home") {
    main.innerHTML = home();
    document.title = "Ignite in Him — Brotherhood for the long road";
  } else {
    const [title, desc, content] = pages[id] || fields[id];
    document.title = (group?.[id] || title) + " — Ignite in Him";
    const tabs = group
      ? '<div class="tabs">' +
        Object.entries(group)
          .map(
            ([key, label]) =>
              `<a href="#${key}" ${key === id ? 'aria-current="page"' : ""}>${label}</a>`,
          )
          .join("") +
        "</div>"
      : "";
    main.innerHTML = `<section class="page"><div class="wrap"><a class="kicker" href="#home">Ignite in Him / Home</a><h1>${title}</h1><p class="lead">${desc}</p>${tabs}<div class="content">${fields[id] ? form(id, kind) : content()}</div></div></section>`;
    if (fields[id]) wireForm(id);
  }
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  if (id === "events" && kind)
    document.getElementById("day" + kind)?.scrollIntoView({ block: "center" });
}
document.querySelector(".skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};
window.addEventListener("hashchange", render);
render();
