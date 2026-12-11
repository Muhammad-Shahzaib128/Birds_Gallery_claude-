/* Fetches photos for a bird from Wikipedia + Wikimedia Commons.
   Results are cached per bird, and the returned promise never rejects. */
const cache = new Map();

async function api(host, params) {
  const response = await fetch('https://' + host + '/w/api.php?origin=*&action=query&format=json&' + params);
  return response.json();
}

const fileUrl = (name) => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(name);

async function loadPhotos(bird) {
  const list = [];

  try {
    const data = await api(
      'en.wikipedia.org',
      'redirects=1&prop=pageimages&piprop=thumbnail|name&pithumbsize=1280&titles=' + encodeURIComponent(bird.sci)
    );
    const page = Object.values(data.query.pages)[0];
    if (page && page.thumbnail) list.push({ url: page.thumbnail.source, page: fileUrl(page.pageimage) });
  } catch {
    /* offline or blocked - fall back to the illustration */
  }

  try {
    const data = await api(
      'commons.wikimedia.org',
      'generator=search&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url|mime&iiurlwidth=960&gsrsearch=' +
        encodeURIComponent('"' + bird.sci + '" filetype:bitmap')
    );
    Object.values(data.query.pages).forEach((page) => {
      const info = page.imageinfo && page.imageinfo[0];
      if (info && info.mime === 'image/jpeg') list.push({ url: info.thumburl, page: info.descriptionurl });
    });
  } catch {
    /* no extra photos */
  }

  return list;
}

export function fetchBirdPhotos(bird) {
  if (!cache.has(bird.id)) cache.set(bird.id, loadPhotos(bird));
  return cache.get(bird.id);
}
