const CACHE_NAME = "health-dashboard-pwa-v36";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./realistic_golden_cat.jpg",
  "./assets/pet_golden_cat.jpg",
  "./assets/covers/BV15fjqzxEXA.jpg",
  "./assets/covers/BV1BNSdYDE8b.jpg",
  "./assets/covers/BV1D7yaYoE4B.jpg",
  "./assets/covers/BV1Dia4zsEbz.jpg",
  "./assets/covers/BV1EF411G7t9.jpg",
  "./assets/covers/BV1FL411v7Se.jpg",
  "./assets/covers/BV1KG4y1e7Rn.jpg",
  "./assets/covers/BV1LwD2YdEp3.jpg",
  "./assets/covers/BV1MaSoBaEx4.jpg",
  "./assets/covers/BV1Qc2LYnENn.jpg",
  "./assets/covers/BV1Rc4UeDEKe.jpg",
  "./assets/covers/BV1UEjbzDExc.jpg",
  "./assets/covers/BV1Ue4y1U7FW.jpg",
  "./assets/covers/BV1ZL4SeFEUF.jpg",
  "./assets/covers/BV1bw7Bz7EbD.jpg",
  "./assets/covers/BV1cPWNzbEXG.jpg",
  "./assets/covers/BV1h2Z9YWEc8.jpg",
  "./assets/covers/BV1hm4qeSEEx.jpg",
  "./assets/covers/BV1i44y177Dt.jpg",
  "./assets/covers/BV1jX7D6DEc7.jpg",
  "./assets/covers/BV1qdd8BQEsY.jpg",
  "./assets/covers/BV1saDqY5Ew8.jpg",
  "./assets/covers/BV1yxGe6iEYn.jpg",
  "./favicon.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        return cached;
      }

      return fetch(event.request)
        .then((response) => {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
