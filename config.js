/* =========================================================================
   FARMINGTON VALLEY RACQUET CLUB — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Farmington Valley Racquet Club",
    shortName: "FVR",
    tagline: "Tennis in Simsbury",
  },

  contact: {
    venueName: "Farmington Valley Racquet Club",
    address: "241 Hopmeadow Street, Simsbury, CT 06070",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Farmington+Valley+Racquet+Club+Simsbury+CT",
    phone: "860-658-5800",
    phoneHref: "tel:+18606585800",
    email: "billjdonahue@yahoo.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.farmington-valley-racquet.example/schedule",
      title: "Book a Court",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}],
      fallbackEmail: {
        to: "billjdonahue@yahoo.com",
        subject: "Book a Court",
        body: "Hi Farmington Valley Racquet Club,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    camp: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.farmington-valley-racquet.example/schedule",
      title: "Register for Camp",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}],
      fallbackEmail: {
        to: "billjdonahue@yahoo.com",
        subject: "Register for Camp",
        body: "Hi,\n\nI'd like to register for Register for Camp.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.farmington-valley-racquet.example/schedule",
      title: "Come See the Club",
      subtitle: "Have a look around, meet whoever is on that day, and decide from there. No pressure either way.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}],
      fallbackEmail: {
        to: "billjdonahue@yahoo.com",
        subject: "Come See the Club",
        body: "Hi Farmington Valley Racquet Club,\n\nI'm interested in Come See the Club.\n\nThank you!",
      },
    },
  },
};
