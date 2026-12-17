// Keeps a copy of the game on the phone so it opens with no internet.
// build-web.mjs fills in the two placeholders. The version comes from the files
// themselves, so publishing a change is enough for phones to pick it up.
const CACHE = 'nightshift-c6b9ee49e0af';
const FILES = [
  "./",
  "_expo/static/js/web/__common-b37afe12bb0cc00aa4acd14a957711bd.js",
  "_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js",
  "_expo/static/js/web/_layout-78d6d1a3a669ccbb8d8cdef0b1fb28d6.js",
  "_expo/static/js/web/celebrate-c955a0ec81ee3850cf7e6d785575cea3.js",
  "_expo/static/js/web/dog-0eccbce5b73fe04bd797e3b6c0e79777.js",
  "_expo/static/js/web/drill-b5fb41a448769a8f2649766f1cd61388.js",
  "_expo/static/js/web/entry-77d1da85073d6f8f836f91f5f5056bd4.js",
  "_expo/static/js/web/exam-a32ffec14b64af5e381115197fa557d0.js",
  "_expo/static/js/web/exams-f9c8d1f7a1d9fc2bec45f286cf97916d.js",
  "_expo/static/js/web/house-e5b28399b2c56873c7b5f260a33c4b86.js",
  "_expo/static/js/web/index-04dcf6c313de140aa4f6a616225b4e80.js",
  "_expo/static/js/web/module-a13f08cd497d15d53f34d0e96c539995.js",
  "_expo/static/js/web/phone-4b96d72c1a2220fb487bd5d4c681245e.js",
  "_expo/static/js/web/rest-aa4f860df3f0223efc72121ab44dffc6.js",
  "_expo/static/js/web/school-29c038a5f3ff2b1f2a6f444a6356b93d.js",
  "_expo/static/js/web/settings-cf65dbb2788958da9b00f77a45dc3a6f.js",
  "_expo/static/js/web/shift-f998367477846fe1cc4fbc7962db2b37.js",
  "_expo/static/js/web/study-207641e20853b630c343652cca9e0a01.js",
  "assets/assets/sounds/bark.99e4bb1c429f988f459a2531ffd488d2.wav",
  "assets/assets/sounds/call.2da7b7ca945b73c010aed3f20de40914.wav",
  "assets/assets/sounds/cheer.63d02eb2328460106a3f6a31592dd2bd.wav",
  "assets/assets/sounds/coin.371c2ffa464f4a186ea0164f829e794a.wav",
  "assets/assets/sounds/heartbeat.39ba9184d0bb401fd0d09bbe86265f57.wav",
  "assets/assets/sounds/home.2d5bd60424d654d16447719397e00975.wav",
  "assets/assets/sounds/kettle.906266cc145db6fc2f4836b09681b224.wav",
  "assets/assets/sounds/keys.d1715be1d61267f6434c0687a317ea1f.wav",
  "assets/assets/sounds/lamp.46a7d104d9dca477a3d8b3df7ed18532.wav",
  "assets/assets/sounds/page.ae33bbbf523273186a12655fe42ba1ee.wav",
  "assets/assets/sounds/right.225963364c0642fc0295b542b5e216c7.wav",
  "assets/assets/sounds/snore.88413ed5c368e744e3c946bbe879928f.wav",
  "assets/assets/sounds/tense.2836393bea0338b46c42bab87d1c3d66.wav",
  "assets/assets/sounds/work-muffled.5a26dc98ff7d1858035ee9548992b38b.wav",
  "assets/assets/sounds/work.9f1abb58a6bf1a11139c82f8d149379a.wav",
  "assets/assets/sounds/wrong.82996653e4ad6069a9bd9f99563a6081.wav",
  "assets/node_modules/@expo-google-fonts/ibm-plex-mono/500Medium/IBMPlexMono_500Medium.aa03169d2ac924360ba6d184e3fca3b3.ttf",
  "assets/node_modules/@expo-google-fonts/ibm-plex-sans/400Regular/IBMPlexSans_400Regular.f7c4c8c20e7d7fc722d9b99ff968f80c.ttf",
  "assets/node_modules/@expo-google-fonts/ibm-plex-sans/600SemiBold/IBMPlexSans_600SemiBold.fe6e832454c49a59775ee4efb3867543.ttf",
  "assets/node_modules/@expo-google-fonts/mali/600SemiBold/Mali_600SemiBold.24182c39b8c44bb4811a34bb7222b484.ttf",
  "assets/node_modules/@expo-google-fonts/nunito/500Medium/Nunito_500Medium.04058d9f3583d30ece037e060c5b9721.ttf",
  "assets/node_modules/@expo-google-fonts/nunito/700Bold/Nunito_700Bold.c133c0b8cd169e7798d0cd239477cf32.ttf",
  "assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png",
  "assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png",
  "assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png",
  "assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png",
  "assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png",
  "assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png",
  "assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png",
  "assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png",
  "favicon.ico",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "manifest.json"
];

// A new version downloads in the background and takes over the next time the game is
// opened. Switching sooner would delete files the open copy may still need.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))),
  );
});

// Other apps share this web address, so only ever delete caches that start with "nightshift-".
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('nightshift-') && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      // Every screen is the same page, so any address inside the game opens it.
      const hit = await cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true });
      if (!hit) return fetch(request);
      // iPhones ask for sounds in pieces and won't play one that comes back whole.
      const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range') ?? '');
      if (!range) return hit;
      const data = await hit.arrayBuffer();
      const start = Number(range[1]);
      const end = Math.min(range[2] ? Number(range[2]) : Infinity, data.byteLength - 1);
      if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${data.byteLength}` } });
      return new Response(data.slice(start, end + 1), {
        status: 206,
        headers: {
          'Content-Type': hit.headers.get('Content-Type') ?? 'application/octet-stream',
          'Content-Range': `bytes ${start}-${end}/${data.byteLength}`,
          'Content-Length': String(end - start + 1),
          'Accept-Ranges': 'bytes',
        },
      });
    })(),
  );
});
