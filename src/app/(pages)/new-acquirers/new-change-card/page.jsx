"use client";

import React, { useState } from "react";
import Image from "next/image";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";

const sections = [
  {
    key: "onboarding",
    title: "Merchant Onboarding",
    highlightTitle: "Onboard Merchants",
    highlightValue: "85% Faster",
    points: [
      "Monitor AML, adverse media, blacklists, PEPs, and integrity signals.",
      "Flag MCC changes using business website and shop images.",
      "Verify business communication address for watchlisted/risky merchants.",
      "Set modular checks by merchant lifecycle, risk, payment values, and more.",
      "Centralized KYC with submission tracking, expiry alerts, and audit history.",
      "Detect missed GST/EPFO filings, CIBIL shifts, MCA income gaps, bounced cheques.",
      "Access 400Mn+ court case and e-FIR records - industry's largest database.",
    ],
  },
  {
    key: "monitoring",
    title: "Merchant Monitoring",
    highlightTitle: "Monitor Merchants",
    highlightValue: "24x7",
    points: [
      "Continuous monitoring of AML, sanctions, and adverse media.",
      "Real-time alerts on merchant risk profile changes.",
      "Detect behavioural anomalies post onboarding.",
      "Ongoing compliance checks with automated alerts.",
      "Proactive fraud detection across transactions.",
      "Centralized audit trails for regulators.",
    ],
  },
  {
    key: "cross-up-selling",
    title: "Merchant Cross & Up-Selling",
    highlightTitle: "Grow Merchant Revenue",
    highlightValue: "Up to 2X",
    points: [
      "Identify high-intent merchants for product upsell.",
      "Use risk and transaction signals to personalize offers.",
      "Improve merchant lifetime value with data-driven insights.",
      "Enable faster credit, lending, and insurance distribution.",
      "Reduce churn with trust-based engagement.",
      "Unlock new revenue streams safely.",
    ],
  },
];

function MerchantSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = sections[activeIndex];

  const handleTabChange = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6 lg:gap-8 min-w-xl max-w-6xl mx-auto px-4 py-6">
      {/* NAVIGATION TABS */}
      <nav
        role="tablist"
        aria-label="Merchant services"
        // Changed flex layout here:
        // flex-col (mobile) -> flex-row + flex-wrap + justify-center (tablet/desktop)
        // This allows the [1][2] \n [3] layout on narrower screens that can't fit all 3
        className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:gap-4 w-full sm:w-auto"
      >
        {sections.map((section, index) => (
          <button
            key={section.key}
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={`panel-${section.key}`}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => handleTabChange(index)}
            
            className={`flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-5 py-2.5 sm:py-3
              rounded-full cursor-pointer border-2 transition-all duration-300
              font-medium text-sm sm:text-base
              
              ${
                index === activeIndex
                  ? "bg-red-600 text-white border-red-600 shadow-lg scale-105"
                  : "bg-white text-red-600 border-red-600 hover:bg-red-50 hover:shadow-md"
              }
            `}
          >
            <Image
              src={
                index === activeIndex ? "/white-brain.png" : "/red-brain.png"
              }
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            <span className="whitespace-nowrap">{section.title}</span>
          </button>
        ))}
      </nav>

      {/* CONTENT CARD */}
      <div
        id={`panel-${active.key}`}
        role="tabpanel"
        aria-labelledby={`tab-${active.key}`}
        
        className="w-full max-w-5xl bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl shadow-xl p-6 lg:p-8"
      >
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* LEFT SECTION - Title & Highlight */}
          <div className="flex flex-col justify-between lg:min-w-[200px] lg:max-w-[240px]">
            <div className="flex items-start gap-3 mb-6 lg:mb-0">
              <div className="shrink-0 mt-1">
                <Image
                  src="/red-brain.png"
                  alt="Service icon"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900 leading-tight">
                {active.title}
              </h2>
            </div>

            {active.highlightValue && (
              <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-red-600">
                <p className="text-red-600 italic text-base lg:text-lg mb-1">
                  {active.highlightTitle}
                </p>
                <p className="text-red-600 font-bold text-2xl lg:text-3xl">
                  {active.highlightValue}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT SECTION - Points Grid */}
          <div className="flex-1">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
              {active.points.map((point, i) => (
                <li key={i} className="flex gap-3 items-start group">
                  <span className="shrink-0 mt-0.5 transition-transform group-hover:scale-110">
                    <IoIosCheckmarkCircleOutline
                      className="text-red-600 w-5 h-5"
                      aria-hidden="true"
                    />
                  </span>
                  <p className="text-sm lg:text-base text-gray-700 leading-relaxed">
                    {point}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MerchantSection;