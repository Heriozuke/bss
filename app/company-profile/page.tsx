'use client';

import React from 'react';

export default function CompanyProfile() {
  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#0a1420] z-50">
      <iframe
        src="/company-profile.html"
        className="w-full h-full border-none"
        title="PT. Buana Sejahtera Sentosa - Company Profile"
      />
    </div>
  );
}
