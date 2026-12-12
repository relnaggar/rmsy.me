import { isLoggedIn } from "./auth.js";
import {
  initialiseCacana,
  showCacana,
  isCacanaShown,
  onCacanaOnline,
  onCacanaOffline
} from "./cacana.js";
import { initialiseLoginForm, showLoginForm } from "./login.js";
import { initialiseRegisterForm } from "./register.js";


// on document ready
document.addEventListener("DOMContentLoaded", async () => {
  initialiseCacana();
  initialiseLoginForm();
  initialiseRegisterForm();

  const loggedIn = await isLoggedIn();
  if (loggedIn) {
    await showCacana();
  } else {
    showLoginForm();
  }
});

// on coming online
window.addEventListener("online", () => {
  if (isCacanaShown()) {
    onCacanaOnline();
  }
});

// on going offline
window.addEventListener("offline", () => {
  if (isCacanaShown()) {
    onCacanaOffline();
  }
});

// register service worker if supported
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    // check imported scripts (version.js) against the network, not the HTTP
    // cache, so a new release is picked up on the next update check
    navigator.serviceWorker.register("./service-worker.js", {
      updateViaCache: "none",
    });
  });
}

export const updateServiceWorker = async () => {
  if ("serviceWorker" in navigator) {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration) {
      await registration.update();
    }
  }
}
