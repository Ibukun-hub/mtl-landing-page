# MoonTechLife Cohort 2 scholarship page (v4)

Files: scholarship.html, src/scripts/scholarship.js, src/data/scholarship.js, api/*, vercel.json, tailwind.config.js, vite.config.js, public/assets/images/{ai-robot,giveaway-couple,giveaway-laptop}.png

## Edit in src/data/scholarship.js (nothing is invented; unset values stay hidden or show a placeholder)
- deadlineISO / deadlineLabel: real closing date (shows the countdown). Until set: "Closing date announced soon".
- registrationsCount: real number of applications (shows "N applications"). Until set: "Limited places".
- scholarshipPlaces, eligibility[], selectionNote, prizeRulesNote: shown only when filled.
- paymentTimingNote: says when the 17,500 is paid. Replace with the real rule.
- collectPaymentOnApply: false = application only. true = Flutterwave opens after the application is sent (needs VITE_FLW_PUBLIC_KEY).
- awardNightVideo {mp4 | youtubeId, poster, caption}; communityTiles; videoTestimonials.
- tracks[]: per-path copy. Data Analysis copy is new and needs your review.
- SHOW_PLACEHOLDERS: set false before launch.

## Notes
- Flutterwave secret key and webhook hash stay server-side (api/flutterwave-webhook.js). The browser callback is never proof of payment.
- api/slots.js and api/_store.js are no longer used by the page.
- Hero image: the Canva generated image link was only a thumbnail here; swap public/assets/images/hero-students-transparent.png if you download a full-size one.
- Video testimonials: edit videoTestimonials[] in the data file (files in public/assets/videos).
- Webinar offer: set SCHOLARSHIP.webinarOffer.endISO (the seat window end). Needs VITE_FLW_PUBLIC_KEY for payment.
- Confirm you hold licences for the stock images (robot, laptop, couple).
