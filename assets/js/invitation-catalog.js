// Baca hanya metadata kartu dari halaman katalog WordPress, tanpa memasang HTML eksternal.
export async function fetchInvitationThemes(catalogUrl) {
  const source = new URL(catalogUrl);
  const endpoint = new URL("/wp-json/wp/v2/pages", source);
  endpoint.searchParams.set("slug", source.pathname.split("/").filter(Boolean).pop());
  endpoint.searchParams.set("_fields", "content");
  const response = await fetch(endpoint, {
    credentials: "omit",
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(`Katalog HTTP ${response.status}`);

  const [page] = await response.json();
  const template = document.createElement("template");
  template.innerHTML = page?.content?.rendered || "";
  const groups = Object.create(null);
  const seen = new Set();

  for (const card of template.content.querySelectorAll(".tema-card")) {
    const name = card.querySelector(".tema-card__title")?.textContent.trim();
    const category = card.querySelector(".tema-card__cat")?.textContent.trim();
    const src = card.querySelector("img")?.getAttribute("src");
    const href = card.querySelector("a[href]")?.getAttribute("href");
    if (!name || !category || !src || !href || seen.has(name)) continue;

    const image = new URL(src, source);
    const detail = new URL(href, source);
    if (image.origin !== source.origin || detail.origin !== source.origin) continue;

    // Dua kartu di katalog mengarah ke halaman 404 dan indeks katalog.
    if (detail.pathname === "/themefloral-02/") detail.pathname = "/theme/floral-02/";
    if (name === "Tema Aqiqah 3" && detail.pathname === source.pathname) {
      detail.pathname = "/tema/aqiqah-03/";
    }
    if (!/^\/(tema|theme)\/[^/]+\/?$/.test(detail.pathname)) continue;
    if (!image.pathname.startsWith("/wp-content/uploads/")) continue;

    const event = category === "Tema Birthday" ? "Ulang Tahun" : category;
    (groups[event] ??= []).push({ name, image: image.pathname, url: detail.pathname });
    seen.add(name);
  }

  if (!seen.size) throw new Error("Daftar tema tidak tersedia");
  return groups;
}
