// Runs before every page. The pages were written for a server; here the "server" is the backend
// module in this same page, so requests to <app>/api/... are answered locally and never leave the
// device. Everything else goes to the network as usual.
(() => {
  const ROOT = new URL('.', document.currentScript.src).href;
  window.ME_ROOT = ROOT;
  let ready;
  window.ME_BACKEND = new Promise((resolve) => { ready = resolve; });
  window.ME_READY = (backend) => ready(backend);
  const real = window.fetch.bind(window);
  const local = (url) => {
    const href = new URL(url, location.href).href;
    if (!href.startsWith(ROOT)) return null;
    const m = /^(daily|flowtree)(\/api\/.*)$/.exec(href.slice(ROOT.length));
    return m && { app: m[1], path: m[2] };
  };
  window.fetch = (input, init) => {
    const hit = local(typeof input === 'string' ? input : input.url || String(input));
    if (!hit) return real(input, init);
    return window.ME_BACKEND.then((b) => b.request(hit.app, (init && init.method) || 'GET', hit.path, init && init.body))
      .then(({ status, body }) => new Response(JSON.stringify(body), {
        status, headers: { 'Content-Type': 'application/json' },
      }));
  };
  const RealEvents = window.EventSource;
  window.EventSource = class extends EventTarget {
    constructor(url, init) {
      super();
      if (!local(url)) return new RealEvents(url, init);
      this.open = true;
      window.ME_BACKEND.then((b) => {
        if (this.open) this.stop = b.subscribe((type, data) =>
          this.dispatchEvent(new MessageEvent(type, { data: String(data) })));
      });
    }
    close() { this.open = false; if (this.stop) this.stop(); }
  };
  if ('serviceWorker' in navigator && location.protocol === 'https:')
    navigator.serviceWorker.register(ROOT + 'sw.js', { scope: ROOT }).catch(() => {});
})();
