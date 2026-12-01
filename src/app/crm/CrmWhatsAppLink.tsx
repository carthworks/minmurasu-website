"use client";

import React from "react";
import { getWhatsAppUrl } from "@/lib/site-config";
import { crmWhatsAppMessage } from "./crm-content";

/** WhatsApp deep link with the CRM-specific opener and click tracking. */
export default function CrmWhatsAppLink({
  location,
  className,
  children,
}: {
  location: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={getWhatsAppUrl(crmWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      data-track-source={`crm-${location}`}
      className={className}
    >
      {children}
    </a>
  );
}
