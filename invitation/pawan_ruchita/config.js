/* ==========================================================================
   WEDDING DETAILS  |  Edit this file only.
   --------------------------------------------------------------------------
   Every name, date, venue and message on the website comes from here.
   Keep the quotes around each value. Save the file and refresh the page.

   One other place needs a hand edit, because WhatsApp cannot read this file:
   index.html, the <title> and the og: tags near the top. They control the
   preview card WhatsApp shows when you share the link.
   ========================================================================== */

window.WEDDING = {

  /* ---------- The couple -------------------------------------------------- */
  groom: {
    name: "Pawan",
    relation: "S/o",                                   // "Son of"
    parents: "Mrs. Rama & Mr. Ashok Kamble",
    address: "9, Chaitanyashwar Nagar, Kharbi Road, Nagpur"
  },

  bride: {
    name: "Ruchita",
    relation: "D/o",                                   // "Daughter of"
    parents: "Mrs. Varsha & Mr. Dilip Somkuwar",
    address: "Khaparkheda, Nagpur"
  },

  /* ---------- Line shown at the top, as on the printed card -------------- */
  motto: {
    text: "Atta Deep Bhava",
    meaning: "Be a light unto yourself"
  },

  /* ---------- Main wedding date and time ---------------------------------
     date: YYYY-MM-DD      time: 24-hour HH:MM (17:00 = 5:00 PM)
     The day of the week is worked out automatically.                       */
  wedding: {
    date: "2026-12-22",
    time: "17:00",
    timezone: "+05:30"                                 // India Standard Time
  },

  /* ---------- Page 1: opening screen ------------------------------------- */
  welcome: {
    heading: "Together with our Families",
    subheading: "We joyfully invite you to celebrate our wedding"
  },

  /* ---------- Page 2: the invitation ------------------------------------- */
  invitation: {
    message: "We have great pleasure in inviting you and your family to grace the auspicious occasion of the wedding ceremony of"
  },

  /* ---------- Page 3: wedding events -------------------------------------
     One block per function, in date order. Copy a block to add another.
     time:      24-hour HH:MM. Leave "" if not fixed yet (date shows alone).
     onwards:   true adds "onwards" after the time.
     mapsQuery: address searched when a guest taps "Map". Leave "" to hide.
     mapsUrl:   optional. Paste a Google Maps share link for an exact pin.
     icon:      "lotus", "chakra", "leaf" or "lamp"                         */
  events: [
    {
      name: "Haldi",
      date: "2026-12-21",
      time: "19:00",
      onwards: true,
      venue: "Katyayana, Kamble Residence",
      place: "9, Chaitanyashwar Nagar, Kharbi Road, Nagpur - 440034",
      mapsQuery: "Rameshwar Society, 2686/62, Lata, Mangeshkar Nagar, Kharbi, Nagpur, Maharashtra 440034",
      note: "",
      icon: "leaf"
    },
    {
      name: "Wedding Ceremony",
      date: "2026-12-22",
      time: "17:00",
      onwards: true,
      venue: "Rama Celebrations",
      place: "Near Outer Ring Road, Hudkeshwar-Khurd, Nagpur 440034",
      mapsQuery: "Rama Celebrations, Hudkeshwar, Outer Ring Road, Nagpur - 440034",
      note: "",
      icon: "lotus"
    },
    {
      name: "Pahunchar",
      date: "2026-12-24",
      time: "19:00",
      onwards: true,
      venue: "Shree Samarth Lawn",
      place: "Ring Road, Kharbi Gaon Road, Kharbi, Nagpur 440034",
      mapsQuery: "Shree Samarth Lawn, Kharbi Rd, Saibaba Nagar, Dighori, Nagpur, Maharashtra 440034",
      note: "",
      icon: "lamp"
    }
  ],

  /* ---------- Page 4: venue ----------------------------------------------
     mapsUrl: paste a Google Maps share link here for an exact pin.
     Leave it empty and the button searches Maps for the venue name and
     address below, which already finds the right place.                    */
  venue: {
    name: "Rama Celebrations",
    addressLines: [
      "Near Outer Ring Road,",
      "Hudkeshwar-Khurd,",
      "Nagpur 440034"
    ],
    mapsQuery: "Rama Celebrations, Hudkeshwar, Outer Ring Road, Nagpur",
    mapsUrl: ""
  },

  /* ---------- Page 5: families and blessings ----------------------------- */
  families: {
    message: "Your presence and blessings will mean the world to us and to our families as we begin this new journey together.",
    compliments: {
      title: "With Best Compliments From",
      names: [
        "Mrs. Rama & Mr. Ashok Kamble",
        "Mrs. Varsha & Mr. Krishna Kamble"
      ]
    },
    welcome: {
      title: "Awaiting to Welcome You",
      names: [
        "Mrs. Pallavi & Mr. Anup Sontakke",
        "Abhinav, Uddhav, Ayush, Akash & Pooja"
      ]
    },
    // A short note from a little one. Set text to "" to hide it.
    littleNote: {
      text: "Please, do join us for my beloved Bunty Mama's Wedding Ceremony",
      from: "Samaira"
    }
  },

  /* ---------- Page 6: RSVP and closing -----------------------------------
     whatsappNumber: country code + number, digits only, no + or spaces.
     Example for an Indian mobile: "919876543210"
     Until this is filled in, the RSVP form opens WhatsApp and lets the
     guest choose whom to send it to, and the direct chat button is hidden. */
  rsvp: {
    whatsappNumber: "",
    contactName: "Pawan",
    maxGuests: 10
  },

  closing: {
    heading: "Your Presence Will Make Our Celebration Special",
    message: "Thank you for being part of our story. We look forward to celebrating with you in Nagpur.",
    signature: "Pawan & Ruchita"
  },

  /* ---------- Background music --------------------------------------------
     Music is always off until a guest taps the music button.
     src: path to your own MP3, for example "assets/music.mp3".
     Leave empty to play a soft, generated singing-bowl ambience instead.   */
  music: {
    src: "assets/music.mp3"
  }
};
