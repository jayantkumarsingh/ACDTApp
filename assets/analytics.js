(() => {
  const { hostname, pathname } = window.location;
  // jayant Limit analytics to published sites so local simulator sessions stay out of usage counts.
  if (hostname !== 'acdt.app' &&
      !(hostname === 'jayantkumarsingh.github.io' && pathname.startsWith('/ACDTAPP2/'))) return;

  const measurementId = 'G-SYZZE1P8PQ';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(script);
})();
