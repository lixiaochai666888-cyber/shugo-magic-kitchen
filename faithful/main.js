if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(new URL("sw.js", document.baseURI), { scope: "./" })
      .catch((error) => console.warn("离线缓存注册失败", error));
  });
}
