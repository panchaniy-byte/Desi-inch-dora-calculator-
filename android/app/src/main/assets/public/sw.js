/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "e675678dd335ab7ee6f591677cf4b2b0"
  }, {
    "url": "pwa-512x512.png",
    "revision": "b2089f0f8792f444ff674de6245c04e5"
  }, {
    "url": "pwa-192x192.png",
    "revision": "26667f5fccd4e2f826932ad2710f2975"
  }, {
    "url": "index.html",
    "revision": "67cb7741ad8f1cec8d79981dbfcfc598"
  }, {
    "url": "icon.svg",
    "revision": "a368c1dd5e1ffccc0a8d73e7ae20f0fd"
  }, {
    "url": "icon-maskable.svg",
    "revision": "c46a3e1271168110b587e1319de2076a"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "052d7b1ace0a94cf9b1d7c9a09681d45"
  }, {
    "url": "app-logo.png",
    "revision": "dbce77e453683e47299ce242ac57eb4b"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-DyphOYn5.css",
    "revision": null
  }, {
    "url": "assets/index-BYNXe0e5.js",
    "revision": null
  }, {
    "url": "assets/aistudio/file_00000000f3dc8211a535d0550d188cd6_e0e2618b.png",
    "revision": null
  }, {
    "url": "app-logo.png",
    "revision": "dbce77e453683e47299ce242ac57eb4b"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "052d7b1ace0a94cf9b1d7c9a09681d45"
  }, {
    "url": "pwa-192x192.png",
    "revision": "26667f5fccd4e2f826932ad2710f2975"
  }, {
    "url": "pwa-512x512.png",
    "revision": "b2089f0f8792f444ff674de6245c04e5"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "e675678dd335ab7ee6f591677cf4b2b0"
  }, {
    "url": "manifest.webmanifest",
    "revision": "cb4b603d9e19929042397ba75abf6c95"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
