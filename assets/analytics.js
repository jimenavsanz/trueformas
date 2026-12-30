(() => {
  // Keep local development and preview visits out of Jimena's site statistics.
  if (!['trueformas.com', 'www.trueformas.com'].includes(window.location.hostname)) return;
  if (document.querySelector('script[data-trueformas-analytics]')) return;

  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(arguments);
  };

  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.defer = true;
  script.dataset.trueformasAnalytics = 'true';
  document.head.appendChild(script);
})();
