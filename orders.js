/* ============================================================
   ORDER STATUS — what customers see when they type their order number in "Track your order".
   To update an order: copy the sample block, change the order number, and add a line to "steps"
   each time something happens. Paste a YouTube/Instagram link in "video" to show a "Watch" button.

   Stage names to use (in this order):
     received, paid, going, filled, packed, posted, delivered
   ============================================================ */
window.ORDERS = {
  "NJ-DEMO-0001": {
    name: "Gaurav Kumar",
    item: "500 ml × 1",
    city: "Pune, Maharashtra",
    steps: [
      { stage: "received",  date: "12 Dec 2026, 9:10 am",  note: "Order received on WhatsApp." },
      { stage: "paid",      date: "12 Dec 2026, 9:25 am",  note: "Payment received by UPI. Thank you." },
      { stage: "going",     date: "13 Dec 2026, 6:00 am",  note: "Leaving for Narmada ji this morning for your jal." },
      { stage: "filled",    date: "13 Dec 2026, 7:40 am",  note: "Jal filled in your name at the ghat.", video: "https://www.youtube.com/" },
      { stage: "packed",    date: "13 Dec 2026, 11:00 am", note: "Bottle sealed, labelled with your name and packed." },
      { stage: "posted",    date: "13 Dec 2026, 2:15 pm",  note: "Posted by Speed Post from Sanawad.", tracking: "EM123456789IN" }
    ]
  }
};
