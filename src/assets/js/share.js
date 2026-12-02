const WHATSAPP_SHARE = "https://wa.me/?text=";

async function nativeShare(payload) {
  if (!navigator.share) {
    return false;
  }
  try {
    await navigator.share(payload);
    return true;
  } catch (error) {
    return error.name === "AbortError";
  }
}

async function share(getMessage) {
  const { title, text } = getMessage();
  const url = `${location.origin}${location.pathname}`;
  if (await nativeShare({ title, text, url })) {
    return;
  }
  const target = `${WHATSAPP_SHARE}${encodeURIComponent(`${text} ${url}`)}`;
  globalThis.open(target, "_blank", "noopener,noreferrer");
}

export function bindShare(buttons, getMessage) {
  for (const button of buttons) {
    button.addEventListener("click", () => share(getMessage));
  }
}
