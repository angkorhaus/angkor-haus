"use client";

import React, { useMemo, useState } from "react";

export default function AngkorHausSite() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState("en");

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: "Angkor Haus Mannheim",
    image: "https://placehold.co/1200x630?text=Angkor+Haus",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Berliner Str. 22",
      addressLocality: "Mannheim",
      postalCode: "68161",
      addressCountry: "DE"
    },
    telephone: "+49 176 82013748",
    url: "https://www.angkorhaus.de",
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "10:00", closes: "19:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "10:00", closes: "18:00" }
    ],
    sameAs: [
      "https://www.instagram.com/angkor.haus",
      "https://www.facebook.com/angkor.haus",
      "https://www.tiktok.com/@angkor.haus"
    ]
  }), []);

  const t = {
    en: {
      aboutTitle: "About Angkor Haus",
      aboutText: "We’re a family-run Asian grocery bringing the flavors of Cambodia, Vietnam, Thailand, Korea, Japan & beyond to Mannheim. From premium rice and everyday staples to discovery snacks and festival specials, we stock carefully selected products at fair prices.",
      opening: "Opening Hours",
      address: "Address",
      contact: "Contact & Requests",
      visit: "Visit Us",
      deals: "This Week’s Deals",
      send: "Send",
      chat: "Chat on WhatsApp"
    },
    de: {
      aboutTitle: "Über Angkor Haus",
      aboutText: "Wir sind ein familiengeführter Asiamarkt und bringen die Aromen aus Kambodscha, Vietnam, Thailand, Korea, Japan und mehr nach Mannheim. Von Premium-Reis und Alltagsprodukten bis hin zu Snacks und Festtagsspezialitäten bieten wir eine sorgfältig ausgewählte Auswahl zu fairen Preisen.",
      opening: "Öffnungszeiten",
      address: "Adresse",
      contact: "Kontakt & Anfragen",
      visit: "Besuchen Sie uns",
      deals: "Angebote der Woche",
      send: "Senden",
      chat: "Per WhatsApp chatten"
    }
  }[lang];

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors">
        <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-slate-950/60 border-b border-slate-200/60 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <a href="#home" className="font-semibold text-xl tracking-tight">Angkor Haus</a>
            <nav className="hidden md:flex gap-6 text-sm">
              <a href="#about">{t.aboutTitle}</a>
              <a href="#products">Products</a>
              <a href="#deals">{t.deals}</a>
              <a href="#visit">{t.visit}</a>
              <a href="#contact">{t.contact}</a>
            </nav>
            <div className="flex items-center gap-2">
              <button onClick={() => setLang(lang === "en" ? "de" : "en")} className="rounded-full px-3 py-1.5 text-sm border border-slate-300 dark:border-slate-700">{lang === "en" ? "DE" : "EN"}</button>
              <button onClick={() => setDark(v => !v)} aria-label="Toggle dark mode" className="rounded-full px-3 py-1.5 text-sm border border-slate-300 dark:border-slate-700">{dark ? "Light" : "Dark"}</button>
            </div>
          </div>
        </header>

        {/* ABOUT SECTION */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">{t.aboutTitle}</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">{t.aboutText}</p>
          <div className="mt-6">
            <h3 className="font-semibold">{t.opening}</h3>
            <ul className="mt-3 space-y-1 text-sm">
              <li>Mon–Fri: 10:00 – 19:00</li>
              <li>Saturday: 10:00 – 18:00</li>
              <li>Sunday: Closed</li>
            </ul>
            <h3 className="mt-5 font-semibold">{t.address}</h3>
            <p className="mt-2 text-sm">Berliner Str. 22, 68161 Mannheim</p>
            <p className="mt-2 text-sm">Phone: +49 176 82013748</p>
            <p className="mt-2 text-sm">Email: angkorhaus@gmail.com</p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">{t.contact}</h2>
          <form className="mt-6 grid sm:grid-cols-2 gap-4">
            <input className="w-full rounded-xl border px-4 py-3" placeholder="Your name" />
            <input className="w-full rounded-xl border px-4 py-3" placeholder="Email or WhatsApp" />
            <textarea className="sm:col-span-2 rounded-xl border px-4 py-3" rows={4} placeholder="What can we help you find?" />
            <div className="sm:col-span-2 flex gap-3">
              <button type="button" className="rounded-xl px-5 py-3 bg-rose-600 text-white font-medium">{t.send}</button>
              <a href="https://wa.me/4917682013748" className="rounded-xl px-5 py-3 border font-medium">{t.chat}</a>
            </div>
          </form>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">
            <div className="md:col-span-2">
              <div className="font-semibold">Angkor Haus</div>
              <p className="mt-2 text-slate-600 dark:text-slate-300">Authentic Asian grocery in Mannheim. Family-run. Weekly deals. Friendly service.</p>
              <p className="mt-2 text-sm">Phone: +49 176 82013748</p>
              <p className="mt-1 text-sm">Email: angkorhaus@gmail.com</p>
              <p className="mt-1 text-sm"><a href="/impressum">Impressum</a> • <a href="/datenschutz">Datenschutz</a></p>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-4 pb-10 text-xs text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Angkor Haus GbR • All rights reserved</div>
        </footer>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </div>
    </div>
  );
}
