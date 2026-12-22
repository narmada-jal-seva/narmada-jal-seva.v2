/* ============================================================
   EDIT THIS FILE to change names, phone numbers, prices and shipping.
   Nothing else needs to be touched for day-to-day changes.
   ============================================================ */
window.SITE = {
  brand: "Narmada Jal Seva",
  brandHi: "नर्मदा जल सेवा",
  sevakName: "Pitaji",                    // REPLACE with your father's name as you want it shown
  sevakNameHi: "पिताजी",
  baseTown: "Omkareshwar / Sanawad, Madhya Pradesh",

  // WhatsApp number that receives orders: country code + number, digits only (no +, no spaces)
  whatsapp: "917354547757",
  phoneDisplay: "+91 73545 47757",
  email: "narmadajalseva@gmail.com",

  // Order emails and the order register. Paste the Google Apps Script "Web app URL" here (see order_email/SETUP.md).
  // While this is empty, the site sends no emails and works by WhatsApp only.
  orderEndpoint: "https://script.google.com/macros/s/AKfycbwLkHBDVsnT7Y9vCMGiWaus0Roc7YvJaxmzgpjiFDgaOBqnbUUw2L9_DijQGyEqDWvL/exec",

  // UPI details for the payment QR. Use a business/merchant UPI id in the account holder's name.
  // LEAVE upiId EMPTY ("") until you have the real one. Never type a made-up ID here: a made-up ID can
  // belong to a real stranger, and customers' money would go to them. While it is empty the site shows no QR
  // and tells the customer that payment details will be sent on WhatsApp.
  upiId: "7354547757@ybl",
  upiPayeeName: "Rajkumar Malviya",   // the account-holder name exactly as the UPI app shows it when the QR is scanned

  instagram: "https://www.instagram.com/narmadajalseva",   // PLACEHOLDER: change to the real handle once the account exists
  youtube: "https://www.youtube.com/@narmadajalseva",       // PLACEHOLDER: change to the real channel once it exists

  // Sizes and prices (INR). FREE DELIVERY: the price is the full amount the customer pays, anywhere in India.
  // It includes the filling, the name label, the video, packing and postage.
  // "packed" is the packed weight in grams; it is only used to estimate your own postage cost.
  sizes: [
    { id: "100",  label: "100 ml", labelHi: "100 मि.ली.", price: 249, packed: 220 },
    { id: "250",  label: "250 ml", labelHi: "250 मि.ली.", price: 349, packed: 400 },
    { id: "500",  label: "500 ml", labelHi: "500 मि.ली.", price: 449, packed: 700 },
    { id: "1000", label: "1 litre", labelHi: "1 लीटर",    price: 599, packed: 1300 }
  ],

  // Postage estimate by packed weight (grams -> INR, GST included), India Post Speed Post parcel slabs.
  // With free delivery this is YOUR cost, not the customer's. "days" is still shown to the customer.
  shipping: {
    MP:    { slabs: [[500, 90], [1000, 120]],  perExtraKg: 71,  days: "3–5" },
    OTHER: { slabs: [[500, 106], [1000, 169]], perExtraKg: 142, days: "5–8" }
  },
  freeDelivery: true,                     // true = the customer pays only the price above. Set to false to charge packing and postage separately again.
  packingCharge: 30,                      // only charged when freeDelivery is false

  // Videos shown in the "Watch" section. Paste YouTube links here (watch or shorts links both work).
  videos: [
    // { title: "Filling jal at Omkareshwar ghat", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
  ],

  // Photos for the top slideshow. Put files in the images/ folder and list them here.
  // If a file is missing, the page shows a painted scene instead, so the site never looks broken.
  slides: [
    { img: "images/slide1.jpg", en: "Narmada at sunrise", hi: "सूर्योदय पर माँ नर्मदा" },
    { img: "images/slide2.jpg", en: "Filling the jal at the ghat", hi: "घाट पर जल भरते हुए" },
    { img: "images/slide3.jpg", en: "Sealed with your name on it", hi: "आपके नाम के साथ सीलबंद" }
  ]
};
