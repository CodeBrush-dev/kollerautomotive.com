// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.kollerautomotive.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.kollerautomotive.com/","title_tag":"Auto Repair Bensalem & PA State Inspection | Koller Automotive","meta_description":"Full-service auto repair Bensalem shop offering PA state inspection, brakes, tires, alignments, oil changes, heating and A/C repair, and Jeep Wrangler custom work."},{"page_url":"https://www.kollerautomotive.com/contact","title_tag":"Auto Repair Bensalem Contact | Koller Automotive","meta_description":"Contact our auto repair Bensalem shop for appointments, questions, PA state inspection, oil changes, brake and tire service, and more. Call or use our online form today."},{"page_url":"https://www.kollerautomotive.com/location","title_tag":"Auto Repair Bensalem Location | Koller Automotive","meta_description":"Visit Koller Automotive, your trusted auto repair Bensalem shop for PA state inspection, brakes, tires, oil changes, alignments, and more at 2933 Pasqualone Blvd."},{"page_url":"https://www.kollerautomotive.com/maintenance","title_tag":"Vehicle Maintenance & Oil Changes Bensalem | Koller Automotive","meta_description":"Scheduled vehicle maintenance Bensalem, including oil changes, tire rotation, cooling system and A/C service, plus dealer maintenance intervals at Koller Automotive."}],"keywords":["auto repair bensalem","brake service bensalem","tire service bensalem","vehicle maintenance bensalem","oil changes bensalem","pa state inspection bensalem","jeep wrangler custom bensalem","alignment service bensalem","heating and a/c repair bensalem","suspension service bensalem"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": "https://www.kollerautomotive.com/#autoshop",
  "name": "Koller Automotive",
  "url": "https://www.kollerautomotive.com/",
  "description": "Koller Automotive provides comprehensive auto repair and maintenance services in Bensalem, PA, including PA state inspections, oil changes, tires, alignments, brakes, tune ups, heating and A/C work, and custom Jeep Wrangler work.",
  "image": [
    "https://static.wixstatic.com/media/6af159_2e9a4e2837f84c49be006b1e94dc4a6d~mv2.jpg/v1/fill/w_228,h_66,al_c,lg_1,q_80,enc_avif,quality_auto/6af159_2e9a4e2837f84c49be006b1e94dc4a6d~mv2.jpg",
    "https://static.wixstatic.com/media/6af159_a4af3090fb694c6781fa7cacf4f37be2~mv2_d_3024_4032_s_4_2.jpg/v1/fill/w_255,h_325,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6af159_a4af3090fb694c6781fa7cacf4f37be2~mv2_d_3024_4032_s_4_2.jpg",
    "https://static.wixstatic.com/media/6af159_12eec7779bbf40a8b1d8933525296146~mv2_d_3024_4032_s_4_2.jpg/v1/fill/w_246,h_330,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6af159_12eec7779bbf40a8b1d8933525296146~mv2_d_3024_4032_s_4_2.jpg",
    "https://static.wixstatic.com/media/6af159_dc8effb02fcd4d3e9d0c4880b9b38882~mv2_d_3024_4032_s_4_2.jpg/v1/fill/w_255,h_325,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6af159_dc8effb02fcd4d3e9d0c4880b9b38882~mv2_d_3024_4032_s_4_2.jpg",
    "https://static.wixstatic.com/media/6af159_e1707c1c021b451693b9f77560ade73f~mv2.jpg/v1/fill/w_80,h_70,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/6af159_e1707c1c021b451693b9f77560ade73f~mv2.jpg",
    "https://static.wixstatic.com/media/6af159_d8a8627224f94db8ba93a824fe011848~mv2.jpg/v1/fill/w_162,h_162,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/6af159_d8a8627224f94db8ba93a824fe011848~mv2.jpg",
    "https://static.wixstatic.com/media/6af159_4bf06d57b9f64979804a0565251977bf~mv2.png/v1/fill/w_90,h_50,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/6af159_4bf06d57b9f64979804a0565251977bf~mv2.png",
    "https://static.wixstatic.com/media/6af159_be1d6ce764444566ae50158265f47fd2~mv2.jpg/v1/fill/w_106,h_43,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/6af159_be1d6ce764444566ae50158265f47fd2~mv2.jpg"
  ],
  "telephone": "+1-215-757-6966",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2933 Pasqualone Blvd",
    "addressLocality": "Bensalem",
    "addressRegion": "PA",
    "postalCode": "19020",
    "addressCountry": "US"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "08:00",
      "closes": "12:00"
    }
  ],
  "areaServed": {
    "@type": "City",
    "name": "Bensalem"
  },
  "foundingDate": "2005",
  "sameAs": [],
  "paymentAccepted": "Cash, Credit Card",
  "hasMap": "https://www.google.com/maps/search/?api=1&query=2933+Pasqualone+Blvd,+Bensalem,+PA+19020",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.103,
    "longitude": -74.934
  },
  "serviceType": [
    "Auto repair",
    "PA state inspection",
    "PA motorcycle inspection",
    "Dealer maintenance schedules",
    "Oil changes",
    "Tires",
    "Alignments",
    "Brakes",
    "Tune ups",
    "Heating and A/C work",
    "Custom Jeep Wrangler work",
    "Cooling system service",
    "A/C system service"
  ],
  "slogan": "Comprehensive auto repair services in Bensalem, PA since 2005.",
  "urlTemplate": "https://www.kollerautomotive.com/{service}"
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
