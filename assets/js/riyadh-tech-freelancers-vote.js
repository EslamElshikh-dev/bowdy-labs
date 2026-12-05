(() => {
  const poll = document.querySelector("[data-reader-poll]");
  if (!poll) return;

  const form = poll.querySelector("form");
  const fieldset = form.querySelector("fieldset");
  const choices = [...fieldset.querySelectorAll("input[name=candidate]")];
  const submit = form.querySelector("[data-vote-submit]");
  const retry = form.querySelector("[data-vote-retry]");
  const status = form.querySelector("[data-vote-status]");
  const english = document.documentElement.lang.startsWith("en");
  const labels = english ? {
    loading: "Loading the poll…",
    sending: "Recording your vote…",
    failed: "The poll couldn’t connect. Try again.",
    cookie: "Allow cookies for this site to record your vote.",
    receipt: (name, total) => `Your vote for ${name} is recorded. Total votes ${total}.`,
  } : {
    loading: "جارٍ تحميل التصويت…",
    sending: "جارٍ تسجيل صوتك…",
    failed: "تعذّر الاتصال بالتصويت. حاول مرة أخرى.",
    cookie: "اسمح بملفات تعريف الارتباط لهذا الموقع لتسجيل صوتك.",
    receipt: (name, total) => `صوتك مسجّل لـ${name}. إجمالي الأصوات ${total}.`,
  };
  const locale = english ? "en-SA" : "ar-SA";
  const number = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
  let busy = false;
  let ready = false;
  let voted = false;

  function renderControls() {
    fieldset.disabled = busy || voted || !ready;
    submit.hidden = voted;
    submit.disabled = fieldset.disabled || !choices.some(input => input.checked);
  }

  function showResults({ selected, results }) {
    const picked = choices.find(input => input.value === selected);
    if (!picked || !results) throw new Error("Vote response is incomplete");
    const total = choices.reduce((sum, input) => sum + results[input.value], 0);
    for (const input of choices) {
      const option = input.closest("label");
      const result = option.querySelector("[data-vote-result]");
      const votes = results[input.value];
      const progress = result.querySelector("progress");
      progress.max = Math.max(total, 1);
      progress.value = votes;
      result.querySelector("[data-vote-count]").textContent = `${number.format(votes)} · ${percent.format(votes / (total || 1))}`;
      result.hidden = false;
      input.checked = input === picked;
    }
    voted = true;
    form.querySelector(".rt-poll-notice").hidden = true;
    const name = picked.closest("label").querySelector(".rt-poll-option-name").textContent;
    status.textContent = labels.receipt(name, number.format(total));
  }

  async function request(candidateId) {
    if (busy) return;
    busy = true;
    retry.hidden = true;
    status.textContent = candidateId ? labels.sending : labels.loading;
    renderControls();

    try {
      const response = await fetch("/api/riyadh-tech-freelancers-vote/", {
        credentials: "same-origin",
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
        ...(candidateId ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ candidateId }),
        } : {}),
      });
      const value = await response.json();
      if (value.code === "cookie_required") {
        ready = false;
        status.textContent = labels.cookie;
        retry.hidden = false;
        return;
      }
      if (!response.ok) throw new Error("Vote request failed");

      ready = true;
      if (value.selected) showResults(value);
      else status.textContent = "";
    } catch {
      status.textContent = labels.failed;
      retry.hidden = Boolean(candidateId);
    } finally {
      busy = false;
      renderControls();
    }
  }

  form.addEventListener("change", renderControls);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const candidateId = choices.find(input => input.checked)?.value;
    if (ready && !voted && candidateId) request(candidateId);
  });
  retry.addEventListener("click", () => request());
  poll.addEventListener("toggle", () => {
    if (poll.open && !ready) request();
  });
  document.querySelector("[data-open-reader-poll]")?.addEventListener("click", () => { poll.open = true; });
  if (location.hash === "#reader-poll") poll.open = true;
})();
