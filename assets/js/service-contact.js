(() => {
  const topic = new URLSearchParams(window.location.search).get("topic");
  if (!topic) return;
  const messages = JSON.parse(document.getElementById("service-contact-topics").textContent);
  if (!Object.hasOwn(messages, topic)) return;
  for (const link of document.querySelectorAll("a[data-service-whatsapp], a.floating-whatsapp")) {
    const url = new URL(link.href);
    url.searchParams.set("text", messages[topic]);
    link.href = url.href;
  }
})();
