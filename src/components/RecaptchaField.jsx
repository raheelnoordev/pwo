import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const SCRIPT_ID = 'google-recaptcha-v2';
const SCRIPT_SRC = 'https://www.google.com/recaptcha/api.js?render=explicit';

function loadRecaptchaScript() {
  if (window.grecaptcha?.render) {
    return Promise.resolve();
  }

  const existing = document.getElementById(SCRIPT_ID);
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Failed to load reCAPTCHA')), { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load reCAPTCHA'));
    document.head.appendChild(script);
  });
}

function waitForGrecaptcha() {
  return new Promise((resolve) => {
    const tick = () => {
      if (window.grecaptcha?.ready) {
        window.grecaptcha.ready(() => resolve(window.grecaptcha));
        return;
      }
      setTimeout(tick, 50);
    };
    tick();
  });
}

const RecaptchaField = forwardRef(function RecaptchaField({ siteKey, onChange }, ref) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onChangeRef = useRef(onChange);

  onChangeRef.current = onChange;

  useImperativeHandle(ref, () => ({
    reset() {
      if (widgetIdRef.current != null && window.grecaptcha?.reset) {
        window.grecaptcha.reset(widgetIdRef.current);
      }
      onChangeRef.current?.('');
    },
  }));

  useEffect(() => {
    if (!siteKey || !containerRef.current) return undefined;
    let cancelled = false;

    const renderWidget = async () => {
      try {
        await loadRecaptchaScript();
        const grecaptcha = await waitForGrecaptcha();
        if (cancelled || !containerRef.current || widgetIdRef.current != null) return;

        widgetIdRef.current = grecaptcha.render(containerRef.current, {
          sitekey: siteKey,
          callback: (token) => onChangeRef.current?.(token || ''),
          'expired-callback': () => onChangeRef.current?.(''),
          'error-callback': () => onChangeRef.current?.(''),
        });
      } catch (err) {
        console.error('Failed to render reCAPTCHA:', err);
      }
    };

    renderWidget();

    return () => {
      cancelled = true;
    };
  }, [siteKey]);

  if (!siteKey) return null;

  return <div ref={containerRef} />;
});

export default RecaptchaField;
