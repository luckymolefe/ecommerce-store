    //--- Service worker Cache files ---
    const cacheFiles = [
        "./index.html", 
        "./styles.css", 
        "./onlinestore.js", 
        "./images/desktop_pc.png", 
        "./images/External_Hdd.png", 
        "./images/headphones.png", 
        "./images/laptops.png", 
        "./images/monitor.png",
        "./images/printer.png", 
        "./images/webcam.png", 
        "./images/wifi_router.png"
    ];

    //--- Install: cache files event ---      
    self.addEventListener("install", (event) => {
        event.waitUntil(
            caches.open("storecache").then((cache) => {
                return cache.addAll(cacheFiles);
            })
        );
    });
    

    //--- Fetch: retrieve cache file ---
    self.addEventListener("fetch", (event) => {
        event.respondWith(
            caches.match(event.request).then((response) => {
                return response || fetch(event.request);
            })
        );
    });
    
    