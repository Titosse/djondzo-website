"use client";

import { useState } from "react";
import {
  AdminDashboardPreview,
  FinancePreview,
  MediatecaPreview,
  PautasPreview,
  StudentPreview,
} from "@/components/djondzo-previews";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

const previewComponents = [
  AdminDashboardPreview,
  PautasPreview,
  FinancePreview,
  MediatecaPreview,
  StudentPreview,
];

export function ProductTour({ locale }: { locale: Locale }) {
  const t = getMessages(locale).productTour;
  const views = t.views.map(([label, title, text], index) => ({
    id: String(index),
    index: String(index + 1).padStart(2, "0"),
    label,
    title,
    text,
    Preview: previewComponents[index],
  }));

  const [activeId, setActiveId] = useState("0");
  const active = views.find((view) => view.id === activeId) ?? views[0];
  const Preview = active.Preview;

  return (
    <div className="product-workflow">
      <div className="product-workflow-nav" aria-label={t.aria}>
        {views.map((view) => {
          const activeView = view.id === activeId;
          return (
            <button
              key={view.id}
              type="button"
              aria-pressed={activeView}
              onClick={() => setActiveId(view.id)}
              className={`product-workflow-step ${activeView ? "is-active" : ""}`}
            >
              <span className="product-workflow-index" aria-hidden="true">{view.index}</span>
              <span className="product-workflow-step-copy">
                <strong>{view.label}</strong>
                <small>{view.title}</small>
              </span>
            </button>
          );
        })}
      </div>

      <div key={active.id} className="product-workflow-content">
        <div className="product-workflow-intro">
          <p className="context-label">{active.label}</p>
          <h3 className="ui-h2 mt-3">{active.title}</h3>
          <p className="ui-body mt-4 max-w-[54ch]">{active.text}</p>
        </div>
        <div className="product-workflow-preview"><Preview /></div>
      </div>
    </div>
  );
}
