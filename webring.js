// PlainRing V1.0
// © Cris(crislzy.xyz) - MIT License
// https://github.com/crislazy/plainring

// Variables
const sites_location = "/sites.json" // Location of the sites file(Default: "/sites.json")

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

// Rest of the script
let sites = []

fetch(sites_location)
  .then((res) => res.json())
  .then((data) => {
    sites = data;
    redirect();
  })
  .catch((err) => console.error("[plainring]", err));

function redirect() {
  const params = new URLSearchParams(window.location.search);
  const site_name = params.get(`site`);
  const redirect_to = params.get(`to`);

  if (!sites.length) return;

  let currentIndex = sites.findIndex(
     url => url.name.toLowerCase() === (site_name || "").toLowerCase()
  )

  if (currentIndex == -1) {
    currentIndex = Math.floor(Math.random() * sites.length);
  }

  let newIndex;
  if (redirect_to == "next") {
    newIndex = (currentIndex + 1) % sites.length;
  } else if (redirect_to == "prev") {
    newIndex = (currentIndex - 1 + sites.length) % sites.length;
  } else {
    newIndex = Math.floor(Math.random() * sites.length);
  }

  const url = normalizeUrl(sites[newIndex].url);
  if (url) {
    window.location.replace(url);
  }
}
