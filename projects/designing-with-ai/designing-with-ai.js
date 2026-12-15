import { initMotionStudio } from "../../prototypes/motion-studio/script.js";

const mount = document.querySelector('[data-module-slot="motion-studio"]');

if (mount) {
  const base = new URL("../../prototypes/motion-studio/", import.meta.url);

  try {
    const [markupResponse, stylesResponse] = await Promise.all([
      fetch(new URL("index.html", base)),
      fetch(new URL("styles.css", base)),
    ]);

    if (!markupResponse.ok || !stylesResponse.ok) {
      throw new Error("Motion Studio assets could not be loaded.");
    }

    const page = new DOMParser().parseFromString(await markupResponse.text(), "text/html");
    const shadow = mount.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = (await stylesResponse.text())
      .replaceAll(":root {", ":host {")
      .replaceAll("html {", ":host {")
      .replaceAll("body {", ".motion-studio-root {");

    const root = document.createElement("div");
    root.className = "motion-studio-root";
    page.body.querySelectorAll("script").forEach((script) => script.remove());
    root.append(...page.body.children);
    root.querySelectorAll("img[src]").forEach((image) => {
      image.src = new URL(image.getAttribute("src"), base).href;
    });

    style.textContent += "\n.motion-studio-root { min-height: 0; }\n";
    shadow.append(style, root);
    initMotionStudio(root);
  } catch (error) {
    mount.textContent = "Motion Studio could not load. ";
    const fallback = document.createElement("a");
    fallback.href = new URL("index.html", base).href;
    fallback.textContent = "Open the standalone prototype";
    mount.append(fallback);
    console.error(error);
  }
}
