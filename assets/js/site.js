/* =====================================================================
   REVITAL DAYCARE  ·  SITE BEHAVIOUR
   You normally never need to edit this file.
   Facts (phone, hours, camps) live in site-settings.js
   The menu and footer are built here so every page shares them.
   ===================================================================== */
(function () {
  "use strict";
  var S = window.SITE || {};
  var d = document;
  d.documentElement.classList.add("js");
  var page = d.body.getAttribute("data-page") || "";

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function (error) {
        console.error("Service worker registration failed:", error);
      });
    });
  }

  /* ---------- hand-drawn icons ---------- */
  var I = {
    phone: '<path d="M6.5 3.5c1-.6 2.2-.3 2.8.7l1.2 2.3c.4.9.2 1.9-.6 2.5l-1 .8c1.1 2.4 3 4.3 5.3 5.400l.9-1.100c.6-.7 1.6-1 2.5-.5l2.3 1.200c1 .5 1.3 1.8.7 2.8-.9 1.5-2.4 2.4-4.2 2-6.5-1.5-11.3-6.3-12.7-12.7-.3-1.6.4-2.8 1.8-3.400z"/>',
    chat: '<path d="M4 6.500C4 5 5.2 4 6.7 4h10.800C19 4 20 5.1 20 6.600v6.900c0 1.5-1.1 2.5-2.6 2.500H11l-4.3 3.600c-.5.4-1.2 0-1.1-.600L6 16c-1.2-.2-2-1.2-2-2.500z"/><path d="M8.5 9h7M8.5 12h4.5"/>',
    mail: '<path d="M3.5 6.500c0-.8.7-1.5 1.6-1.500h13.800c.9 0 1.6.7 1.6 1.600v10.800c0 .9-.7 1.6-1.6 1.600H5.100c-.9 0-1.6-.7-1.6-1.600z"/><path d="M4 7l8 6.200L20 7"/>',
    insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.3 6.700h.1"/>',
    check: '<path d="M4.5 12.500l4.8 4.800L19.5 6.5"/>',
    pin: '<path d="M12 21c-3.8-4.3-6.5-7.6-6.5-11A6.5 6.5 0 0112 3.5 6.5 6.5 0 0118.5 10c0 3.4-2.7 6.7-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.300l3.3 2"/>',
    heart: '<path d="M12 20c-5-3.7-8.5-7-8.5-10.800C3.5 6.6 5.5 4.5 8 4.500c1.7 0 3.1.9 4 2.3.9-1.4 2.3-2.3 4-2.3 2.5 0 4.5 2.1 4.5 4.700C20.5 13 17 16.3 12 20z"/>',
    leaf: '<path d="M5 19C4 11 8.5 5 19.5 4.5 20 14.5 14.5 20 7 19.5"/><path d="M5 19.500C8 14 11.5 10.5 15.5 8.5"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.500v2.300M12 19.200v2.300M2.5 12h2.300M19.2 12h2.300M5.3 5.300l1.6 1.600M17.1 17.100l1.6 1.600M5.3 18.700l1.6-1.600M17.1 6.900l1.6-1.6"/>',
    tent: '<path d="M12 4L3 19.500h18z"/><path d="M12 4v15.500M12 12l-3.5 7.500M12 12l3.5 7.500M10.5 2.500L12 4l1.5-1.5"/>',
    brush: '<path d="M19.5 3.500c1 1 .8 2.3-.2 3.400l-7.5 8-3-3 8-7.500c1-.9 2-.9 2.7-.9z"/><path d="M8.3 12.500c-2.3.2-3.5 1.7-3.7 3.8-.1 1.4-.6 2.4-1.6 3.2 3.5 1 7.3-.5 8.3-4"/>',
    frame: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M4 16.500l4.5-4.5 3.5 3.5 3-3 5 5"/><circle cx="9" cy="9.3" r="1.3"/>',
    spoon: '<path d="M8 3.500v6.500c0 1.2.8 2 2 2v8.500M6 3.500v5M10 3.500v5M16.5 3.500c-1.5 1-2.5 3-2.5 5.5 0 1.7.9 3 2.5 3v8.5"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1 1.5 2.2 2.2 3.5 2.200s2.5-.7 3.5-2.200M9 9.500h.1M15 9.500h.1"/>',
    star: '<path d="M12 3.500l2.5 5.3 5.8.7-4.3 4 1.1 5.800L12 16.500l-5.1 2.800L8 13.500l-4.3-4 5.8-.7z"/>'
  };
  function icon(name) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[name] || "") + "</svg>";
  }
  d.querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = icon(el.getAttribute("data-icon"));
  });

  /* ---------- menu (edit the tab names here) ---------- */
  var NAV = [
    { id: "home",       label: "Home",            href: "/" },
    { id: "year-round", label: "Year-Round Care", href: "/year-round-care" },
    { id: "camps",      label: "Seasonal Camps",  href: "/seasonal-camps" },
    { id: "enrichment", label: "Enrichment",      href: "/enrichment" },
    { id: "gallery",    label: "Gallery",         href: "/gallery" }
  ];
  var FOOTER_LINKS = NAV.concat([{ label: "Learning in Action", href: "/learning-in-action/" }]);
  var tel = "tel:" + S.phoneDial, sms = "sms:" + S.phoneDial;
  var mailto = "mailto:" + S.email, insta = "https://www.instagram.com/" + S.instagram + "/";

  var head = d.getElementById("site-header");
  if (head) {
    head.outerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="site-header"><div class="wrap header-in">' +
        '<a class="brand" href="/"><img src="assets/img/logo.png" alt="" width="34" height="44"><span>' + S.name + "</span></a>" +
        '<nav class="nav" id="nav" aria-label="Main menu">' +
          NAV.map(function (n) {
            return '<a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
          }).join("") +
        "</nav>" +
        '<a class="header-call" href="' + tel + '" aria-label="Call ' + S.phoneDisplay + '">' + icon("phone") + '<span class="hc-word">Call</span><span class="hc-num">' + S.phoneDisplay + "</span></a>" +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span>Menu</span></button>' +
      "</div></header>";
    var btn = d.querySelector(".menu-btn"), nav = d.getElementById("nav");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var foot = d.getElementById("site-footer");
  if (foot) {
    foot.outerHTML =
      '<footer class="site-footer"><div class="wrap footer-in">' +
        '<div class="f-brand"><img src="assets/img/logo.png" alt="" width="84" height="110"><div><p class="f-name">' + S.name + '</p><p class="f-tag">' + S.tagline + "</p></div></div>" +
        '<div class="f-col"><p class="f-head">Say Hello</p>' +
          '<a href="' + tel + '">' + icon("phone") + "Call " + S.phoneDisplay + "</a>" +
          '<a href="' + sms + '">' + icon("chat") + "Text " + S.phoneDisplay + "</a>" +
          '<a href="' + mailto + '">' + icon("mail") + S.email + "</a>" +
          '<a href="' + insta + '" target="_blank" rel="noopener">' + icon("insta") + "@" + S.instagram + "</a>" +
        "</div>" +
        '<div class="f-col"><p class="f-head">Explore</p>' +
          FOOTER_LINKS.map(function (n) { return '<a href="' + n.href + '">' + n.label + "</a>"; }).join("") +
        "</div>" +
        '<div class="f-note"><p>' + S.location + "</p><p>" + S.serviceAreas + "</p>" +
          "<p>Licensed childcare · CA License #" + S.licenseNumber + "</p>" +
          "<p>© " + new Date().getFullYear() + " " + S.name + "</p></div>" +
      "</div></footer>";
  }

  /* ---------- fill facts from settings ---------- */
  d.querySelectorAll("[data-site]").forEach(function (el) {
    var k = el.getAttribute("data-site");
    if (k === "hours") {
      el.innerHTML = (S.hours || []).map(function (h) {
        return '<span class="hours-row"><b>' + h.days + "</b> " + h.time + "</span>";
      }).join("");
    } else if (k === "instagramHandle") {
      el.textContent = "@" + S.instagram;
    } else if (S[k] != null) {
      el.textContent = S[k];
    }
  });
  d.querySelectorAll("a[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    a.href = k === "call" ? tel : k === "text" ? sms : k === "email" ? mailto : insta;
    if (k === "instagram") { a.target = "_blank"; a.rel = "noopener"; }
  });

  /* ---------- photo spots ---------- */
  function tryImage(base, alt, extension, onOk, onFail) {
    var img = new Image();
    img.alt = alt || "";
    img.onload = function () { onOk(img); };
    img.onerror = onFail;
    img.src = base + "." + extension;
  }
  function loadPhoto(box) {
    var id = box.getAttribute("data-photo");
    tryImage("/photos/" + id, box.getAttribute("data-alt"), box.getAttribute("data-ext") || "jpg", function (img) {
      box.classList.add("has-img");
      /* the frame takes the shape of the photo, so nothing is cut off */
      var r = img.naturalWidth / img.naturalHeight;
      if (r > 0) { box.style.aspectRatio = String(Math.max(0.66, Math.min(1.6, r))); box.classList.add(r < 0.95 ? "is-tall" : "is-wide"); }
      box.appendChild(img);
      if (S.showPhotoNumbers) { var tag = d.createElement("span"); tag.className = "ph-num"; tag.textContent = id; box.appendChild(tag); }
    }, function () {
      if (S.hideEmptyPhotos) { box.classList.add("is-hidden"); return; }
      box.classList.add("is-empty");
      box.innerHTML = '<span class="ph-id">' + id + '</span><span class="ph-note">' + (box.getAttribute("data-alt") || "Photo") + "</span>";
    });
  }
  function initPhotos(root) {
    var boxes = Array.prototype.slice.call((root || d).querySelectorAll(".photo[data-photo]:not([data-ready])"));
    boxes.forEach(function (box) { box.setAttribute("data-ready", "1"); });
    if (!("IntersectionObserver" in window)) {
      boxes.forEach(loadPhoto);
      return;
    }
    var observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          currentObserver.unobserve(entry.target);
          loadPhoto(entry.target);
        }
      });
    }, { rootMargin: "200px 0px" });
    boxes.forEach(function (box) { observer.observe(box); });
  }

  /* ---------- seasonal camps ---------- */
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function parse(s) { var p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function nice(dt, withYear) { return DAYS[dt.getDay()] + ", " + MONTHS[dt.getMonth()] + " " + dt.getDate() + (withYear ? ", " + dt.getFullYear() : ""); }
  function sortedCamps() {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var list = (S.camps || []).map(function (c) {
      var s = parse(c.start), e = parse(c.end), o = {};
      for (var k in c) { o[k] = c[k]; }
      o._s = s; o._e = e; o.past = e < now; o.now = s <= now && now <= e;
      return o;
    });
    var up = list.filter(function (c) { return !c.past; }).sort(function (a, b) { return a._s - b._s; });
    var past = list.filter(function (c) { return c.past; }).sort(function (a, b) { return a._s - b._s; });
    if (up[0]) { up[0].next = true; }
    return up.concat(past);
  }
  function campDates(c) {
    if (c.past) { return "Back in " + MONTHS[c._s.getMonth()] + " " + (c._s.getFullYear() + 1) + " · dates coming soon"; }
    if (!c.datesConfirmed) { return c.datesText || "Dates coming soon"; }
    var cross = c._s.getFullYear() !== c._e.getFullYear();
    return nice(c._s, cross) + " to " + nice(c._e, true);
  }
  function campStatus(c) { return c.past ? "Back next year" : c.now ? "Happening now" : c.next ? "Coming up next" : "Coming up"; }

  var campList = d.getElementById("camp-list");
  if (campList) {
    campList.innerHTML = sortedCamps().map(function (c, i) {
      var showPrice = !c.past && (c.fullWeek || c.daily);
      return '<article class="camp camp--' + (c.color || "green") + (c.past ? " camp--past" : "") + (c.next ? " camp--next" : "") + ' reveal">' +
        '<div class="photo photo--landscape tilt-' + (i % 2 ? "r" : "l") + '" data-photo="' + c.photo + '" data-alt="' + c.name + ' photo"></div>' +
        '<div class="camp-body"><span class="chip">' + campStatus(c) + "</span>" +
        "<h2>" + c.name + "</h2>" +
        '<p class="camp-dates">' + campDates(c) + "</p>" +
        '<ul class="facts">' +
          (c.hours && !c.past ? "<li>" + c.hours + "</li>" : "") +
          "<li>Ages " + S.agesCamps + "</li>" +
          "<li>" + S.location + "</li>" +
        "</ul>" +
        "<p>" + c.blurb + "</p>" +
        (showPrice
          ? '<div class="prices">' + (c.fullWeek ? '<div><b>' + c.fullWeek + "</b><span>full week</span></div>" : "") + (c.daily ? '<div><b>' + c.daily + "</b><span>daily rate</span></div>" : "") + "</div>"
          : '<p class="rates-note">Call or text for ' + (c.past ? "next year's details" : "rates") + ".</p>") +
        '<a class="btn" href="' + tel + '">' + icon("phone") + "Call " + S.phoneDisplay + "</a>" +
        "</div></article>";
    }).join("");
  }
  var nextCamp = d.getElementById("next-camp");
  if (nextCamp) {
    var nc = sortedCamps().filter(function (c) { return !c.past; })[0];
    if (nc) {
      nextCamp.innerHTML = '<a class="next-camp next-camp--' + (nc.color || "green") + ' reveal" href="/seasonal-camps">' +
        '<span class="chip">' + campStatus(nc) + "</span>" +
        '<span class="nc-name">' + nc.name + "</span>" +
        '<span class="nc-dates">' + campDates(nc) + "</span>" +
        '<span class="nc-more">See all camps</span></a>';
    } else { nextCamp.remove(); }
  }

  /* ---------- gallery ---------- */
  var grid = d.getElementById("gallery-grid");
  if (grid) {
    var filters = d.getElementById("gallery-filters"), failed = 0;
    var items = Array.prototype.slice.call(grid.querySelectorAll(".g-item"));
    var expected = items.length;
    var loadGalleryImage = function (img) {
      var src = img.getAttribute("data-src");
      if (!src) { return; }
      img.removeAttribute("data-src");
      img.src = src;
    };
    var galleryObserver = "IntersectionObserver" in window ? new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          currentObserver.unobserve(entry.target);
          loadGalleryImage(entry.target);
        }
      });
    }, { rootMargin: "250px 0px" }) : null;
    filters.innerHTML = '<button type="button" class="filter is-on" data-cat="all">All</button>' +
      S.gallery.map(function (g) { return '<button type="button" class="filter" data-cat="' + g.folder + '">' + g.name + "</button>"; }).join("");
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".filter"); if (!b) { return; }
      filters.querySelectorAll(".filter").forEach(function (x) { x.classList.toggle("is-on", x === b); });
      var cat = b.getAttribute("data-cat");
      grid.querySelectorAll(".g-item").forEach(function (it) {
        it.hidden = !(cat === "all" || it.getAttribute("data-cat") === cat);
      });
    });
    var showEmpty = function () {
      grid.innerHTML = '<p class="g-soon">Photos are on their way. Follow us on Instagram to see what we are up to.</p>';
    };
    items.forEach(function (el) {
      var img = el.querySelector("img");
      if (!img) { return; }
      img.onerror = function () {
        if (S.hideEmptyPhotos) {
          el.classList.add("is-hidden");
        } else {
          el.classList.add("is-empty");
          el.disabled = true;
          el.innerHTML = '<span class="ph-id">' + img.alt + '</span><span class="ph-note">Photo unavailable</span>';
        }
        failed += 1;
        if (failed === expected && S.hideEmptyPhotos) { showEmpty(); }
      };
      if (galleryObserver) { galleryObserver.observe(img); } else { loadGalleryImage(img); }
    });
    if (expected === 0) { showEmpty(); }
    var box = d.getElementById("lightbox");
    grid.addEventListener("click", function (e) {
      var it = e.target.closest(".g-item"); var im = it && it.querySelector("img");
      if (!im || !box.showModal) { return; }
      var src = im.getAttribute("data-full-src") || im.getAttribute("data-src") || im.src;
      if (im.hasAttribute("data-src")) {
        if (galleryObserver) { galleryObserver.unobserve(im); }
        loadGalleryImage(im);
      }
      box.querySelector("img").src = src; box.querySelector("img").alt = im.alt;
      box.showModal();
    });
    if (box) { box.addEventListener("click", function () { box.close(); }); }
  }

  initPhotos();

  /* ---------- logo: painted in, stroke by stroke (hair last), about 8.5 seconds in total. Tap to replay.
     To change the speed, change the "t" numbers (seconds per stroke) in STROKES below. ---------- */
  var draw = d.getElementById("logo-draw");
  if (draw) {
    var stage = draw.closest(".logo-stage");
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var hair = function () {
      var pts = [], i, t;
      for (i = 0; i <= 110; i += 1) { t = i / 110; pts.push((70 + 790 * t + 92 * Math.cos(6.283 * 6 * t)).toFixed(0) + "," + (445 - 92 * Math.sin(6.283 * 6 * t)).toFixed(0)); }
      for (i = 0; i <= 100; i += 1) { t = i / 100; pts.push((860 - 800 * t + 88 * Math.cos(6.283 * 5 * t)).toFixed(0) + "," + (190 - 88 * Math.sin(6.283 * 5 * t)).toFixed(0)); }
      return "M" + pts.join(" L");
    };
    /* each stroke: path, brush width, seconds, paint colour */
    var STROKES = [
      { d: "M478,696 L300,606 L78,654 L98,900 L116,1120 L250,1086 L478,1108", w: 150, t: 1.26, c: "#8EC5EA" },
      { d: "M474,676 L480,1112", w: 110, t: 0.38, c: "#8EC5EA" },
      { d: "M482,696 L700,640 L908,584 L892,850 L872,1084 L650,1088 L482,1108", w: 150, t: 1.26, c: "#8EC5EA" },
      { d: "M318,1010 C250,1040 250,1190 318,1215 C390,1190 390,1040 318,1010 L318,1130", w: 180, t: 0.69, c: "#F3A0B5" },
      { d: "M725,1010 C660,1040 660,1190 725,1215 C795,1190 795,1040 725,1010 L725,1130", w: 180, t: 0.69, c: "#F3A0B5" },
      { d: "M330,612 Q470,560 620,596 M470,610 L476,668", w: 160, t: 0.69, c: "#F8C9D2" },
      { d: hair(), w: 250, t: 3.43, c: "#F6BC2F", hair: true }
    ];
    var NS = "http://www.w3.org/2000/svg";
    var build = function () {
      var paths = STROKES.map(function (s, i) { return '<path class="m" d="' + s.d + '" stroke="#fff" stroke-width="' + s.w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }).join("");
      var tints = STROKES.map(function (s, i) { return '<path class="t" d="' + s.d + '" stroke="' + s.c + '" stroke-width="' + (s.w * 0.55) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }).join("");
      draw.innerHTML = '<svg viewBox="0 0 967 1264" aria-hidden="true">' +
        '<defs><filter id="lblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>' +
        '<mask id="lmask" maskUnits="userSpaceOnUse" x="0" y="0" width="967" height="1264"><rect class="full" width="967" height="1264" fill="#fff" opacity="0"/>' + paths + "</mask></defs>" +
        '<g filter="url(#lblur)" opacity=".2">' + tints + "</g>" +
        '<image href="assets/img/logo.png" width="967" height="1264" mask="url(#lmask)"/>' +
        '<g class="brush"><g transform="rotate(38)"><path class="tip" d="M0,0 C-16,-24 -20,-52 -13,-76 L13,-76 C20,-52 16,-24 0,0Z" fill="#8EC5EA"/><rect x="-15" y="-112" width="30" height="38" fill="#C9C7BF"/><rect x="-12" y="-360" width="24" height="250" rx="11" fill="#7A5230"/></g></g></svg>';
    };
    var run = function () {
      build();
      var svg = draw.querySelector("svg"), ms = svg.querySelectorAll("path.m"), ts = svg.querySelectorAll("path.t");
      var brush = svg.querySelector(".brush"), tip = svg.querySelector(".tip"), full = svg.querySelector(".full");
      var lens = [], i;
      for (i = 0; i < ms.length; i += 1) {
        lens[i] = ms[i].getTotalLength();
        ms[i].style.strokeDasharray = ts[i].style.strokeDasharray = lens[i];
        ms[i].style.strokeDashoffset = ts[i].style.strokeDashoffset = lens[i];
      }
      stage.classList.remove("s1", "s2", "done");
      if (still) {
        full.setAttribute("opacity", "1"); brush.style.display = "none";
        for (i = 0; i < ts.length; i += 1) { ts[i].style.strokeDashoffset = 0; }
        stage.classList.add("s1", "s2", "done"); return;
      }
      var k = 0, t0 = null, token = (draw._token = (draw._token || 0) + 1);
      var step = function (now) {
        if (draw._token !== token) { return; }
        if (t0 === null) { t0 = now; tip.setAttribute("fill", STROKES[k].c); if (k === 3) { stage.classList.add("s1"); } if (STROKES[k].hair) { stage.classList.add("s2"); } }
        var p = Math.min(1, (now - t0) / (STROKES[k].t * 1000));
        var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        var off = lens[k] * (1 - e), pt = ms[k].getPointAtLength(lens[k] * e);
        ms[k].style.strokeDashoffset = ts[k].style.strokeDashoffset = off;
        brush.setAttribute("transform", "translate(" + pt.x.toFixed(1) + " " + pt.y.toFixed(1) + ") rotate(" + (Math.sin(now / 90) * 5).toFixed(1) + ")");
        if (p >= 1) {
          k += 1; t0 = null;
          if (k >= STROKES.length) {
            full.setAttribute("opacity", "1"); brush.style.transition = "opacity .5s, transform .6s"; brush.style.opacity = "0";
            stage.classList.add("done"); return;
          }
        }
        window.requestAnimationFrame(step);
      };
      window.setTimeout(function () { window.requestAnimationFrame(step); }, 120);
    };
    run();
    draw.addEventListener("click", run);
  }

  /* ---------- living meadow: the flower painting grows in, sways, then settles and stays still ----------
     The sway fades out over about 8.5 seconds, the same time the logo takes to draw.
     The one painting is shown as several soft-edged strips that each lean a little on their own. */
  (function () {
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ok = window.CSS && CSS.supports && (CSS.supports("mask-image", "linear-gradient(#000,#000)") || CSS.supports("-webkit-mask-image", "linear-gradient(#000,#000)"));
    if (calm || !ok) { return; }
    var N = 9, F = 3.2;                       /* strips, and how wide the soft seam is (percent) */
    var PETALS = ["#F3A0B5", "#F6BC2F", "#C9B3EA", "#F7C3CE", "#FBE39A", "#F3A0B5", "#C9B3EA"];
    Array.prototype.forEach.call(d.querySelectorAll("img.meadow"), function (img, mi) {
      var box = d.createElement("div"), i, st, a, b, m, pt;
      box.className = img.className + " meadow-live";
      box.setAttribute("aria-hidden", "true");
      for (i = 0; i < N; i += 1) {
        a = i * 100 / N; b = (i + 1) * 100 / N;
        m = "linear-gradient(90deg,transparent " + (i ? a - F : -1) + "%,#000 " + (i ? a + F : -1) + "%,#000 " + (i < N - 1 ? b - F : 101) + "%,transparent " + (i < N - 1 ? b + F : 101) + "%)";
        st = d.createElement("div"); st.className = "m-strip";
        st.style.backgroundImage = "url(" + img.getAttribute("src") + ")";
        st.style.webkitMaskImage = m; st.style.maskImage = m;
        st.style.transformOrigin = ((a + b) / 2) + "% 100%";
        st.style.setProperty("--a", (1.3 + ((i * 7 + mi * 3) % 5) * 0.28) + "deg");
        st.style.setProperty("--t", (7.7 + ((i * 5 + mi) % 6) * 0.18) + "s");
        if (i % 2) { st.className += " m-b"; }
        st.style.setProperty("--i", String(Math.abs(i - (N - 1) / 2)));
        box.appendChild(st);
      }
      for (i = 0; i < PETALS.length; i += 1) {
        pt = d.createElement("i"); pt.className = "m-petal";
        pt.style.left = (6 + i * 13.5) + "%";
        pt.style.background = PETALS[i];
        pt.style.setProperty("--t", (4.5 + (i * 3 % 5) * 0.6) + "s");
        pt.style.setProperty("--d", (0.6 + (i * 2.7 % 3)) + "s");
        pt.style.setProperty("--x", ((i % 2 ? -1 : 1) * (30 + (i * 17 % 40))) + "px");
        box.appendChild(pt);
      }
      img.parentNode.replaceChild(box, img);
      if ("IntersectionObserver" in window) {
        var mo = new IntersectionObserver(function (es) {
          es.forEach(function (en) { if (en.isIntersecting) { box.classList.add("in"); mo.disconnect(); } });
        }, { rootMargin: "0px 0px -6% 0px" });
        mo.observe(box);
      } else { box.classList.add("in"); }
    });
  })();

  /* ---------- gentle reveal on scroll ---------- */
  var items = d.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }
})();
