/* =====================================================================
   REVITAL DAYCARE  ·  SITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONE file to edit for facts that appear on every page:
   phone, email, hours, license number, Instagram and camp dates.

   Rules:
     - Only change the text between the "quotes".
     - Keep the quotes, commas and brackets exactly as they are.
     - Save the file, then refresh the page in your browser.
   ===================================================================== */

window.SITE = {

  name:    "Revital Daycare",
  tagline: "Beyond the Ordinary",

  /* ---------- CONTACT ---------- */
  phoneDisplay: "(818) 943-5983",      // how the number looks on the page
  phoneDial:    "+18189435983",        // same number, digits only, with +1 in front
  email:        "revitaldaycare@gmail.com",
  instagram:    "revital_daycare",     // without the @
  location:     "Winnetka, CA",        // we never show the street address

  /* ---------- LICENSE ---------- */
  licenseNumber: "195700750",          // CHECK against the paper license before publishing

  /* ---------- YEAR-ROUND HOURS ---------- */
  hours: [
    { days: "Monday to Thursday", time: "8:00 AM to 4:00 PM" },
    { days: "Friday",             time: "8:00 AM to 3:00 PM" }
  ],

  /* ---------- AGES ---------- */
  agesYearRound:  "3 to 5",
  agesCamps:      "3 to 5",
  agesEnrichment: "3 to 5",

  /* ---------- AREAS (one sentence in the footer, helps local searches) ---------- */
  serviceAreas: "Serving families in Winnetka, Woodland Hills, Tarzana, Northridge, Canoga Park, Chatsworth and all surrounding areas.",

  /* ---------- PHOTOS ----------
     false = empty photo spots show a labelled box (A1, B2...) so you know where photos go.
     true  = empty photo spots are hidden. Switch to true before publishing
             if some photos are still missing. */
  hideEmptyPhotos: false,

  /* true  = each photo shows its number (A2, B1...) in the bottom right corner,
             so you know which file to swap.
     false = the numbers are hidden. Switch to false before publishing. */
  showPhotoNumbers: false,

  /* ---------- SEASONAL CAMPS ----------
     The site sorts these by itself: the next camp is always on top,
     and a camp that has ended moves to the bottom as "Back next year".

     Each year, update "start" and "end" (format: "YYYY-MM-DD").
     If you don't know the dates yet, set datesConfirmed to false and
     the page shows the "datesText" line instead.
     Leave a price as "" to show "Call or text for rates". */
  camps: [
    {
      name:  "Thanksgiving Camp",
      start: "2026-11-23",
      end:   "2026-11-27",
      datesConfirmed: true,
      datesText: "",
      hours: "8:30 AM to 3:30 PM",
      fullWeek: "$500",
      daily:    "$120",
      blurb: "Thanksgiving Camp includes breakfast, snack, and a HOT lunch each day. Campers will enjoy plenty of fun, fall themed activities and games. We will celebrate the season with creativity, laughter, and exciting hands-on experiences. It’s a wonderful way for children to make memories and enjoy their holiday break!",
      photo: "C1",
      color: "sun"            // sun, blue or green
    },
    {
      name:  "Winter Break Camp",
      start: "2026-12-21",
      end:   "2027-01-01",
      datesConfirmed: true,
      datesText: "",
      hours: "8:30 AM to 3:30 PM",
      fullWeek: "$500",
      daily:    "$120",
      blurb: "Winter Break Camp includes breakfast, snack, and HOT lunch. Children will explore winter weather through engaging enrichment activities, hands on projects, and play based learning. With plenty of opportunities to create, discover, and play. Campers will enjoy a fun filled winter experience while making wonderful memories!",
      photo: "C2",
      color: "blue"
    },
    {
      name:  "Summer Camp",
      start: "2027-06-21",     // placeholder so the camp sorts correctly, replace with real dates
      end:   "2027-08-27",
      datesConfirmed: false,
      datesText: "Summer 2027 · Dates Coming Soon",
      hours: "",
      fullWeek: "$500",
      daily:    "$120",
      blurb: "Our Summer Camp includes breakfast, snack, and HOT lunch. Campers will enjoy water activities, exciting games, sensory play, enrichment activities, cooking, and creative art projects. With a summer full of fun, learning, and adventure.",
      photo: "C3",
      color: "green"
    }
  ],

  /* ---------- GALLERY ----------
     Each category has its own folder inside photos/gallery/.
     Add category names here and matching photo cards in gallery.html.
     Each card needs optimized full-size and square thumbnail WebP files. */
  gallery: [
    { name: "Exploring Nature", folder: "exploring-nature" },
    { name: "Life Skills",      folder: "life-skills" },
    { name: "Loose Parts",      folder: "loose-parts" },
    { name: "Process Art",      folder: "process-art" },
    { name: "Science",          folder: "science" }
  ]
};
