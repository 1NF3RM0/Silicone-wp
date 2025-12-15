
'use client';

import { useState, useEffect } from 'react';

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookie_consent');
    if (!cookieConsent) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie_consent', 'true');
    setShowBanner(false);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-light-secondary-ui dark:bg-dark-secondary-ui text-light-primary-text dark:text-dark-primary-text p-4 flex justify-between items-center">
      <p className="text-sm">
        We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
      </p>
      <button
        onClick={acceptCookies}
        className="bg-blue-500 hover:bg-blue-700 text-light-primary-text dark:text-dark-primary-text font-bold py-2 px-4 rounded"
      >
        Accept
      </button>
    </div>
  );
}
