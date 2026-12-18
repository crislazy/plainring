// PlainRing V1.0
// © Cris(crislzy.xyz) - MIT License
// https://github.com/crislazy/plainring

// Variables
const sites_location = "/sites.json" // Location of the sites file(Default: "/sites.json")
const name = "plainring" // Name used for element names(Default: "plainring")

// Main Script (Don't mess with it)

// Functions
function normalizeUrl(url) {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  return trimmed.startsWith("https://") || trimmed.startsWith("http://")
    ? trimmed
    : "https://" + trimmed;
}

function escapeText(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return escapeText(value).replaceAll('"', "&quot;");
}

// Variables
const webring_name = name.toLowerCase();
const memberCount = document.querySelector(`.${webring_name}-count`);
const memberList = document.querySelector(`.${webring_name}-list`);

// Lists
fetch(sites_location)
  .then((response) => {
    if (!response.ok) throw new Error("Failed to load sites.json");
    return response.json();
  })
  .then((members) => {
    if (!Array.isArray(members)) return;

    if (memberCount) {
      if (members.length === 1) {
        memberCount.innerHTML = "There is currently 1 member:";
      } else {
        memberCount.innerHTML = `There are currently ${members.length} members:`;
      }
    }

    if (memberList) {
      const html = members
        .map((member) => {
          const url = normalizeUrl(member && member.url);
          if (!url) return "";
          const link = `<a href="${escapeAttr(url)}">${escapeText(member.name)}</a>`;
          return `<div class="${webring_name}-list-member">${link}</div>`;
        })
        .join("");

      memberList.innerHTML = html;
    }
  })
  .catch((err) => {
    console.error(`[plainring]`, err);
  });
