import React, { useEffect, useState } from "react";
import "./CookieConsent.css";

const STORAGE_KEY = "ultraAdvanceCookieConsent";

const defaultPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

const loadAdSense = () => {
  // Prevent loading the same script more than once
  if (document.getElementById("adsense-script")) return;

  const script = document.createElement("script");

  script.id = "adsense-script";
  script.async = true;
  script.crossOrigin = "anonymous";

  script.src =
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6896747163740248";

  document.head.appendChild(script);
};


const GA_MEASUREMENT_ID = "G-QSVS6QMRT4";

const loadGoogleAnalytics = () => {
  // Avoid inserting Google Analytics twice
  if (document.getElementById("google-analytics-script")) return;

  window.dataLayer = window.dataLayer || [];

  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  // Set consent defaults before loading Google tags
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  

  window.gtag("js", new Date());

  // The visitor has already accepted analytics
  window.gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  const script = document.createElement("script");

  script.id = "google-analytics-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

  document.head.appendChild(script);

  window.gtag("config", GA_MEASUREMENT_ID);
};


const CookieConsent = () => {
  // const [consent, setConsent] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState(defaultPreferences);

  useEffect(() => {
    const savedConsent = localStorage.getItem(STORAGE_KEY);

    if (savedConsent) {
      try {
        const parsed = JSON.parse(savedConsent);

        const savedPreferences = {
          ...defaultPreferences,
          ...parsed.preferences,
          necessary: true,
        };

        setPreferences(savedPreferences);

       if (savedPreferences.marketing) {
         loadAdSense();
       }

       if (savedPreferences.analytics) {
         loadGoogleAnalytics();
       }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
        setShowBanner(true);
      }
    } else {
      setShowBanner(true);
    }
  }, []);

 
const saveConsent = (selectedPreferences) => {
  const consentData = {
    preferences: selectedPreferences,
    date: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(consentData));

  setPreferences(selectedPreferences);
  setShowBanner(false);
  setShowSettings(false);

  // Analytics consent
  if (selectedPreferences.analytics) {
    loadGoogleAnalytics();
  } else if (window.gtag) {
    window.gtag("consent", "update", {
      analytics_storage: "denied",
    });
  }

  // Advertising consent
  if (selectedPreferences.marketing) {
    loadAdSense();
  } else {
    if (window.gtag) {
      window.gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }

    const adsenseScript = document.getElementById("adsense-script");

    if (adsenseScript) {
      adsenseScript.remove();
      window.location.reload();
      return;
    }
  }
};


  const acceptAll = () => {
    saveConsent({
      necessary: true,
      analytics: true,
      marketing: true,
    });
  };

  const rejectNonEssential = () => {
    saveConsent({
      necessary: true,
      analytics: false,
      marketing: false,
    });
  };

  const handlePreferenceChange = (category) => {
    setPreferences((previous) => ({
      ...previous,
      [category]: !previous[category],
    }));
  };

  const savePreferences = () => {
    saveConsent(preferences);
  };

  if (!showBanner && !showSettings) return null;

  return (
    <div className="cookie-consent">
      <div className="cookie-content">
        <div className="cookie-heading">
          <h3>Your privacy matters to us</h3>
          <p>
            UltraAdvance Integrated Services Ltd uses cookies to improve your
            browsing experience, understand website traffic and improve our
            services.
          </p>
        </div>

        {showSettings ? (
          <div className="cookie-preferences">
            <label>
              <input type="checkbox" checked disabled />
              <span>
                <strong>Necessary cookies</strong>
                <small>Required for basic website functionality.</small>
              </span>
            </label>

            <label>
              <input
                type="checkbox"
                checked={preferences.analytics}
                onChange={() => handlePreferenceChange("analytics")}
              />
              <span>
                <strong>Analytics cookies</strong>
                <small>Help us understand how visitors use our website.</small>
              </span>
            </label>

            <label>
              <input
                type="checkbox"
                checked={preferences.marketing}
                onChange={() => handlePreferenceChange("marketing")}
              />
              <span>
                <strong>Marketing cookies</strong>
                <small>
                  Help measure advertising and marketing performance.
                </small>
              </span>
            </label>

            <button onClick={savePreferences}>Save my preferences</button>
          </div>
        ) : (
          <div className="cookie-actions">
            <button onClick={acceptAll}>Accept all</button>

            <button onClick={rejectNonEssential}>Reject non-essential</button>

            <button onClick={() => setShowSettings(true)}>
              Manage preferences
            </button>
          </div>
        )}

        <div className="cookie-links">
          <a href="/privacy-policy">Privacy Policy</a>
          {" | "}
          <a href="/cookie-policy">Cookie Policy</a>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
