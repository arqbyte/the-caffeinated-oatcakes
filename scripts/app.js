let deferredPrompt;

/**
 * Code taken from https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration#examples
 */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("../service-worker.js")
    .then((registration) => {
      registration.addEventListener("updatefound", () => {
        const installingWorker = registration.installing;
        console.log(
          "A new service worker is being installed:",
          installingWorker,
        );
      });
    })
    .catch((error) => {
      console.error(`Service worker registration failed: ${error}`);
    });
} else {
  console.error("Service workers are not supported.");
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;

  const installButton = document.getElementById("install-button");

  installButton.hidden = false;

  installButton.addEventListener("click", async () => {
    installButton.hidden = true;
    deferredPrompt.prompt();

    const choiceResult = await deferredPrompt.userChoice;

    if (choiceResult.outcome === "accepted") {
      console.log("User accepted the install prompt");
    } else {
      console.log("User dismissed the install prompt");
    }

    deferredPrompt = null;
  });
});

window.addEventListener("appinstalled", () => {
  console.log("PWA installed successfully");
});