import { useEffect, useRef, useState } from "react";

const SCRIPT = "https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off";
let script;

const loadScript = () => {
  script ??= new Promise((resolve, reject) => {
    const tag = document.createElement("script");
    tag.src = SCRIPT;
    tag.async = true;
    tag.onload = () => resolve();
    tag.onerror = () => {
      script = undefined;
      tag.remove();
      reject(new Error("hCaptcha did not load"));
    };
    document.head.append(tag);
  });
  return script;
};

// The "I am human" box from hCaptcha. It loads when the form comes near the screen, so it never slows the page down.
const useCaptcha = (sitekey, theme) => {
  const box = useRef(null);
  const widget = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = box.current;
    let gone = false;
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          await loadScript();
          if (gone) return;
          const holder = document.createElement("div");
          element.replaceChildren(holder);
          // The normal box is 303px wide, so narrow phones get the compact one.
          const size = element.clientWidth < 304 ? "compact" : "normal";
          widget.current = window.hcaptcha.render(holder, { sitekey, theme, size });
        } catch (error) {
          console.error(error);
          setFailed(true);
        }
      },
      { rootMargin: "400px" }
    );
    observer.observe(element);
    return () => {
      gone = true;
      observer.disconnect();
    };
  }, [sitekey, theme]);

  return {
    box,
    failed,
    token: () => (widget.current === null ? "" : window.hcaptcha.getResponse(widget.current)),
    reset: () => widget.current !== null && window.hcaptcha.reset(widget.current),
  };
};

export default useCaptcha;
