export type ServiceIconName =
  | "Flower2"
  | "Droplets"
  | "Footprints"
  | "Hand"
  | "Scissors"
  | "Eye"
  | "Brush"
  | "Gem"
  | "Crown"
  | "Sparkles"
  | "Heart"
  | "Stethoscope";

export type ServiceCategory = {
  id: string;
  number: string;
  label: string;
  tagline: string;
  icon: ServiceIconName;
  image: string;
  imageAlt: string;
  intro: string;
  /** What the service involves */
  involves: string[];
  /** How a session runs, step by step */
  process: { title: string; text: string }[];
  /** What a guest can expect */
  expect: string[];
  /** Options and styles inside this service */
  variations: string[];
  /** How to prepare */
  preparation: string[];
  /** Care after the appointment */
  aftercare: string[];
  /** Who the service suits */
  suitableFor: string[];
  /** Important clarity notes, shown as an information card */
  note?: string;
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "spa-massage",
    number: "01",
    label: "Spa & Body Massage",
    tagline: "Melt the week away.",
    icon: "Flower2",
    image: "/images/svc-spa-massage.jpg",
    imageAlt: "Relaxing back massage in a calm spa room",
    intro:
      "A quiet room, warm oils and a therapist who listens. Our massages are shaped around where you carry tension and how much pressure you enjoy — so the hour works for your body, not against it.",
    involves: [
      "A short consultation on pressure, comfort and areas of tension",
      "Warm oil or lotion applied with flowing massage strokes",
      "Focused work on the back, shoulders, neck and legs",
      "A calm wind-down with water and time to breathe",
    ],
    process: [
      { title: "Welcome & consultation", text: "We talk through your day-to-day posture, sore spots and the pressure you prefer." },
      { title: "Settle in", text: "You change in privacy and settle onto a warm, freshly prepared table." },
      { title: "The massage", text: "Your therapist works from your back and shoulders outward, adjusting pressure as they go." },
      { title: "Slow finish", text: "The session ends gently, with water and a few minutes to come back to yourself." },
    ],
    expect: [
      "A private treatment room and a clean, prepared table",
      "Pressure that is checked with you throughout",
      "No rushing — the room is yours for the booked time",
      "Sore spots may feel lighter for a day or two afterwards",
    ],
    variations: [
      "Relaxation full-body massage",
      "Deep tissue and targeted tension release",
      "Back, neck and shoulder focus",
      "Prenatal-friendly relaxation (after first trimester, with clearance from your doctor)",
    ],
    preparation: [
      "Eat lightly in the hour before your visit",
      "Arrive ten minutes early so you can settle without rushing",
      "Tell your therapist about injuries, recent surgery or pregnancy",
    ],
    aftercare: [
      "Drink water and take it easy for the rest of the day",
      "Warm showers and gentle stretching help keep muscles loose",
      "Book follow-up sessions a few weeks apart for ongoing tension",
    ],
    suitableFor: [
      "Desk workers with neck and shoulder tension",
      "Guests who want a proper reset after a busy season",
      "Anyone new to massage who wants a gentle start",
      "Gifting — a massage session makes a thoughtful treat",
    ],
  },
  {
    id: "body-care",
    number: "02",
    label: "Body Care & Relaxation",
    tagline: "Polished, soft, renewed.",
    icon: "Droplets",
    image: "/images/svc-body-care.jpg",
    imageAlt: "Body care treatment with smooth glowing skin",
    intro:
      "From gentle exfoliation to deep moisturising, body care at UNITOUCH is about how your skin feels when you step out — smooth, comfortable and cared for from shoulders to toes.",
    involves: [
      "A skin check and scrub choice matched to your skin type",
      "Exfoliation to lift dry, dull surface skin",
      "A warm rinse and rich oil or butter massage",
      "A moisturising finish selected for your skin",
    ],
    process: [
      { title: "Skin check", text: "We look at dryness, sensitivity and any areas to treat gently." },
      { title: "Exfoliation", text: "A fine scrub or polish is worked over the body in firm, even strokes." },
      { title: "Rinse & nourish", text: "Skin is rinsed warm and massaged with oils or butter." },
      { title: "Seal & finish", text: "A hydrating lotion or cream locks in softness before you dress." },
    ],
    expect: [
      "Skin that feels noticeably softer and smoother straight away",
      "A treatment room kept warm and private",
      "Products chosen for your skin, not a single standard routine",
      "A relaxed, unhurried pace",
    ],
    variations: [
      "Full-body exfoliation and polish",
      "Back and shoulder smoothing treatment",
      "Brightening body glow session",
      "Bridal body prep package before a big day",
    ],
    preparation: [
      "Avoid shaving or waxing the area 24 hours before your session",
      "Skip harsh at-home scrubs for three days before your visit",
      "Mention any allergies or sensitive areas when you arrive",
    ],
    aftercare: [
      "Moisturise daily, especially after showering",
      "Use sunscreen on exposed skin if you are heading outdoors",
      "Space exfoliating sessions two to four weeks apart",
    ],
    suitableFor: [
      "Dry, rough or dull body skin",
      "Guests preparing for a wedding, shoot or celebration",
      "Anyone who wants a relaxing, glow-boosting treatment",
      "Sensitive skin — we simply choose a gentler scrub",
    ],
  },
  {
    id: "pedicure",
    number: "03",
    label: "Pedicure & Foot Care",
    tagline: "A fresh start, from the ground up.",
    icon: "Footprints",
    image: "/images/svc-pedicure.jpg",
    imageAlt: "Pedicure treatment with neat, polished toenails",
    intro:
      "Your feet carry you everywhere — they deserve more than a quick coat of polish. Our pedicure is a full foot-care ritual: soak, shaping, cuticle care, exfoliation, massage and a clean, glossy finish.",
    involves: [
      "A warm soak with a gentle cleansing soak",
      "Nail trimming, shaping and careful cuticle care",
      "Exfoliation of heels and rough areas",
      "A lower-leg and foot massage, then polish or a natural buff",
    ],
    process: [
      { title: "Soak", text: "Feet rest in warm water to soften skin and nails before any work begins." },
      { title: "Shape & tidy", text: "Nails are trimmed and shaped, and cuticles are tended with sterile tools." },
      { title: "Smooth", text: "Heels and rough patches are gently exfoliated, followed by a scrub." },
      { title: "Massage & polish", text: "A rich foot massage finishes the care, then your chosen polish is applied." },
    ],
    expect: [
      "Clean, single-use or sterilised tools for every guest",
      "Comfortable seating and a relaxed, unhurried session",
      "A shape and finish chosen by you",
      "Careful work on dry skin and cracked heels — never painful",
    ],
    variations: [
      "Classic pedicure with regular polish",
      "Spa pedicure with extra exfoliation and mask",
      "Gel or acrylic toe finish for longer wear",
      "Pedicure-plus: pair with a manicure for a full reset",
    ],
    preparation: [
      "Come with comfortable, open-toe footwear if you can",
      "Tell us if you have diabetes, circulation concerns or ingrown nails",
      "Avoid cutting your nails short just before your visit",
    ],
    aftercare: [
      "Moisturise your feet daily and keep heels smooth",
      "Wear breathable footwear and dry between toes after bathing",
      "Book a refresh every three to four weeks for gel finishes",
    ],
    suitableFor: [
      "Anyone who wants neat, healthy-looking feet",
      "Dry, calloused heels",
      "Guests who stand or walk a lot through the week",
      "Bridal and event prep",
    ],
  },
  {
    id: "manicure",
    number: "04",
    label: "Manicure & Nail Art",
    tagline: "Your hands, finished beautifully.",
    icon: "Hand",
    image: "/images/svc-manicure.jpg",
    imageAlt: "Manicure in progress with elegant finished nails",
    intro:
      "From a clean, classic manicure to detailed nail art, extensions and gel colour — every set starts with careful prep, so your nails look good and stay healthy underneath.",
    involves: [
      "Nail shaping, cuticle care and a gentle hand exfoliation",
      "A moisturising hand and wrist massage",
      "Polish, gel, acrylic or extensions in your chosen style",
      "Optional art: chrome, French tips, line work, gems or custom design",
    ],
    process: [
      { title: "Consult & shape", text: "We agree on length, shape and finish, then tidy and shape the natural nail." },
      { title: "Prep", text: "Cuticles are cared for and hands are exfoliated and massaged." },
      { title: "Build & colour", text: "Base, colour or extensions are applied in thin, even layers; gel is cured under a lamp." },
      { title: "Art & seal", text: "Art is hand-painted or applied to your design, then sealed for shine and wear." },
    ],
    expect: [
      "A neat set with clean lines and an even finish",
      "Tools that are sanitised between guests",
      "Honest advice if your natural nails need a rest or strengthening",
      "A design discussion before any product touches your nails",
    ],
    variations: [
      "Classic manicure with regular polish",
      "Gel polish and gel extensions",
      "Acrylic full sets and refills",
      "Nail art: French, chrome, ombré, gems, custom sets",
      "Nail repair and strengthening care after damage",
    ],
    preparation: [
      "Arrive with clean hands and no fresh cut on the skin",
      "Avoid removing old gel or acrylic yourself",
      "Bring inspiration photos or colours you love",
    ],
    aftercare: [
      "Cuticle oil daily keeps the skin around nails neat",
      "Wear gloves for washing dishes and cleaning",
      "Book a removal or soak-off rather than peeling product off",
    ],
    suitableFor: [
      "Everyday neat, natural nails",
      "Events, weddings and photoshoots",
      "Anyone who loves detailed nail art",
      "Nails recovering from damage and needing gentle care",
    ],
  },
  {
    id: "salon-grooming",
    number: "05",
    label: "Unisex Salon & Grooming",
    tagline: "Sharp cuts, every texture.",
    icon: "Scissors",
    image: "/images/svc-salon.jpg",
    imageAlt: "Stylist working on a client's hair in a modern salon",
    intro:
      "A salon chair for everyone. Whether you want a precise fade, a fresh trim, a clean shave or a wash-and-style, our stylists work with your natural hair texture rather than against it.",
    involves: [
      "A consultation on your hair type, routine and styling goals",
      "Washing, trimming, clipping or shaping with clean tools",
      "Styling with products suited to your texture",
      "Aftercare tips that actually fit your daily routine",
    ],
    process: [
      { title: "Consult", text: "We look at your hair and talk about shape, length and maintenance." },
      { title: "Cleanse", text: "Hair is washed and prepared for the cut or style." },
      { title: "Cut or style", text: "Clippers, scissors or heat tools are used to build the agreed look." },
      { title: "Finish", text: "Edges are cleaned up, the style is set and you leave with simple care tips." },
    ],
    expect: [
      "A clear consultation before any cutting starts",
      "Styled results that match your hair texture and face shape",
      "Clean clippers, brushes and towels for each guest",
      "A welcome space for men, women and children",
    ],
    variations: [
      "Men's cut, fade, beard trim and clean shave",
      "Women's wash, trim, blow-out and styling",
      "Children's haircuts",
      "Braids, cornrows, twists and protective styling (ask when booking)",
      "Occasion hair for events and photoshoots",
    ],
    preparation: [
      "Come with your hair clean or washed — or add a wash when booking",
      "Bring a photo of the style you want if you have one",
      "Tell us about relaxers, colour or previous treatments",
    ],
    aftercare: [
      "Use products suited to your hair type and scalp",
      "Cover hair at night with a satin scarf or bonnet",
      "Keep trims and line-ups fresh every two to four weeks",
    ],
    suitableFor: [
      "Men, women and children — every hair texture",
      "Fades, beard work and sharp line-ups",
      "Protective and natural hair styling",
      "Events and occasion hair",
    ],
  },
  {
    id: "eyelash-extensions",
    number: "06",
    label: "Eyelash Extensions",
    tagline: "Wake up ready.",
    icon: "Eye",
    image: "/images/svc-lash.jpg",
    imageAlt: "Close-up of a client with long, wispy eyelash extensions",
    intro:
      "Light, carefully placed lashes that open up your eyes — applied one fan at a time to match your eye shape, natural lashes and lifestyle. From soft and natural to full and glamorous.",
    involves: [
      "An eye-shape and lifestyle consultation to pick a style",
      "Cleansing and prep of the natural lashes",
      "Individual extension application with medical-grade adhesive",
      "A final brush-out and aftercare walkthrough",
    ],
    process: [
      { title: "Style consult", text: "We choose length, curl and volume together, based on your eye shape and lash health." },
      { title: "Prep", text: "Lashes are cleansed and primed so the adhesive bonds properly." },
      { title: "Application", text: "You rest with eyes closed while extensions are placed lash by lash." },
      { title: "Check & care", text: "We brush through, check for comfort and explain how to care for your set." },
    ],
    expect: [
      "A relaxed, eyes-closed session of roughly one to two and a half hours",
      "A patch test available on request before your first appointment",
      "Lashes placed without pulling or sticking to your skin",
      "A full aftercare card to take home",
    ],
    variations: [
      "Classic — one extension per natural lash",
      "Hybrid — a mix of classic and volume",
      "Volume and mega volume fans",
      "Lash lifts and tints",
      "Refills every two to three weeks",
    ],
    preparation: [
      "Come with clean lashes — no mascara, oil or makeup around the eyes",
      "Avoid caffeine right before your appointment if you want to relax",
      "Request a patch test at least 24 hours before if you have sensitive eyes",
    ],
    aftercare: [
      "Keep lashes dry for the first 24 hours",
      "Brush daily and avoid oil-based products around the eyes",
      "Avoid rubbing or sleeping face-down where possible",
    ],
    suitableFor: [
      "Guests who want fuller, longer-looking lashes without mascara",
      "Special events and holidays",
      "Beginners — we can start with a soft, natural set",
      "Not advised during active eye infections or after recent eye surgery",
    ],
  },
  {
    id: "professional-makeup",
    number: "07",
    label: "Professional Makeup",
    tagline: "Looks built around your face.",
    icon: "Brush",
    image: "/images/svc-makeup.jpg",
    imageAlt: "Makeup artist applying makeup to a client",
    intro:
      "No one-size template. Every look starts with skin prep and a conversation about the occasion, your outfit and how long you need it to last — then we build a finish that still looks like you.",
    involves: [
      "Skin prep suited to your skin type",
      "A look plan for the occasion and outfit",
      "Product choices matched to your skin tone",
      "A setting finish for long wear and photos",
    ],
    process: [
      { title: "Consult", text: "We agree on the mood — soft, glam, editorial — and note your skin type and sensitivities." },
      { title: "Prep", text: "Skin is cleansed, hydrated and primed so makeup sits smoothly." },
      { title: "Build", text: "Base, brows, eyes, blush and lips are layered to suit your features." },
      { title: "Set", text: "The look is set for the hours ahead and you leave with a touch-up tip." },
    ],
    expect: [
      "A finish that photographs well in natural and flash lighting",
      "Skin prep before any makeup goes on",
      "Hygienic application with clean brushes and palettes",
      "A look that matches the brief you gave us",
    ],
    variations: [
      "Soft, natural everyday glam",
      "Full glam for birthdays and celebrations",
      "Photoshoot and editorial makeup",
      "Bridesmaid and family-of-the-couple makeup",
      "Makeup lessons and mini touch-up classes",
    ],
    preparation: [
      "Come with clean, moisturised skin and no makeup if possible",
      "Wear a button or wrap top that won't disturb your face when changing",
      "Share inspo photos and your outfit colour ahead of time",
    ],
    aftercare: [
      "Remove makeup gently with a cleanser before bed",
      "Hydrate and let skin breathe between makeup days",
      "Blot with tissue rather than adding powder when touching up",
    ],
    suitableFor: [
      "Events, dinners, shoots and celebrations",
      "Guests who prefer a natural finish",
      "Anyone who wants a professional look that lasts all day",
      "Sensitive skin — tell us your triggers when booking",
    ],
  },
  {
    id: "bridal-makeup",
    number: "08",
    label: "Bridal Makeup",
    tagline: "Radiant from aisle to after-party.",
    icon: "Gem",
    image: "/images/svc-bridal.jpg",
    imageAlt: "Bride with radiant makeup and elegant styling",
    intro:
      "Your wedding day deserves a look you trust from morning prep to the last dance. We plan your bridal makeup with a trial, work with your outfit and headpiece, and build a finish that lasts through tears, dancing and flash photography.",
    involves: [
      "A bridal trial to test the look and make adjustments",
      "Skin prep matched to your skin type",
      "Long-wear products set for photos and video",
      "Optional touch-up kit advice or on-site touch-ups",
    ],
    process: [
      { title: "Trial session", text: "We design the look with your dress, gele or headpiece and jewellery in mind." },
      { title: "Timeline", text: "We agree on a wedding-day schedule for you and anyone else being styled." },
      { title: "Wedding day", text: "Skin prep, then the agreed look built in stages with calm, unhurried timing." },
      { title: "Final touches", text: "We set everything, check in photos and leave you ready for the day." },
    ],
    expect: [
      "A trial before the wedding day so there are no surprises",
      "A look that lasts through the ceremony, photos and reception",
      "Professional presence and a timeline that keeps things calm",
      "Photos of the finished look before you leave the chair",
    ],
    variations: [
      "Traditional wedding: bridal glam with gele styling",
      "White wedding: soft, luminous bridal makeup",
      "Traditional + white wedding combined packages",
      "Bridesmaids, mothers and family makeup",
      "On-location bridal makeup (subject to availability and location)",
    ],
    preparation: [
      "Book your trial a few weeks before the wedding",
      "Bring your outfit photos, headpiece and jewellery to the trial",
      "Follow your usual skin routine and avoid new facials in the week before",
    ],
    aftercare: [
      "Carry a small touch-up kit: blotting papers, lipstick, setting mist",
      "Remove makeup gently after the celebration",
      "Book a post-wedding facial to refresh your skin",
    ],
    suitableFor: [
      "Brides and brides-to-be",
      "Traditional and white wedding celebrations",
      "Bridesmaids and family of the couple",
      "Destination brides getting ready in Lagos",
    ],
  },
  {
    id: "gele",
    number: "09",
    label: "Gele & Traditional Headgear",
    tagline: "Tied with precision, worn with pride.",
    icon: "Crown",
    image: "/images/svc-gele.jpg",
    imageAlt: "Intricately tied gele headgear on a Nigerian woman",
    intro:
      "Gele is a craft. Fabric choice, structure and the final shape all decide how your headgear holds through a long event. We tie traditional, bridal and contemporary styles that frame your face and finish your outfit.",
    involves: [
      "A style consult based on your outfit and occasion",
      "Fabric selection or preparation of your own gele",
      "Precise folding, pleating and tying to build the shape",
      "Pin-securing for a hold that lasts the event",
    ],
    process: [
      { title: "Consult", text: "We look at your outfit, jewellery and the shape you want." },
      { title: "Prepare", text: "The gele fabric is ironed and readied so it folds cleanly." },
      { title: "Tie", text: "The shape is built layer by layer, balanced to your face and neckline." },
      { title: "Secure", text: "Hidden pins hold the style in place so you can dance with confidence." },
    ],
    expect: [
      "A balanced shape that complements your face and outfit",
      "Pins placed to hold without discomfort",
      "A style that stays crisp through the ceremony and reception",
      "Optional coordination with bridal makeup",
    ],
    variations: [
      "Classic traditional gele",
      "Bridal gele with fan or peacock shapes",
      "Contemporary / minimalist knot styles",
      "Geles for mothers, aunties and guests",
      "Coral bead and accessory styling on request",
    ],
    preparation: [
      "Bring your own gele if you have a fabric that matches your outfit",
      "Arrive with hair neat or set aside so the base can be built properly",
      "Bring your jewellery and headpiece for final balancing",
    ],
    aftercare: [
      "Remove pins carefully and store the gele rolled, not folded",
      "Keep the fabric in a cool, dry place",
      "Steam gently before rewearing",
    ],
    suitableFor: [
      "Brides and traditional wedding guests",
      "Engagement and introduction ceremonies",
      "Naming ceremonies and cultural events",
      "Anyone who wants a professional finish to their outfit",
    ],
  },
  {
    id: "skincare-facial",
    number: "10",
    label: "Skincare & Facial Care",
    tagline: "Glow that starts with good skin.",
    icon: "Sparkles",
    image: "/images/svc-facial.jpg",
    imageAlt: "Facial treatment in a calm skincare studio",
    intro:
      "A facial at UNITOUCH is a proper reset for your skin: a consultation, deep cleanse, gentle exfoliation, a treatment mask and a moisturising finish — with a simple routine you can keep up at home.",
    involves: [
      "A skin consultation to understand type and concerns",
      "Cleansing, gentle exfoliation and steam where suitable",
      "A treatment mask or targeted serum application",
      "Moisturiser, eye care and simple home-routine advice",
    ],
    process: [
      { title: "Skin consult", text: "We talk about your skin, products and concerns, and plan the session." },
      { title: "Cleanse & exfoliate", text: "Skin is double cleansed and gently exfoliated to clear dullness." },
      { title: "Treat", text: "A mask or serum matched to your skin is applied and left to work." },
      { title: "Hydrate & protect", text: "We finish with moisturiser and SPF guidance for the day ahead." },
    ],
    expect: [
      "A relaxing treatment with no aggressive or painful steps",
      "Skin that looks clean, calm and hydrated afterwards",
      "Honest, simple advice — not a ten-step routine",
      "No guesswork: we explain what we use and why",
    ],
    variations: [
      "Deep-cleansing facial for congested skin",
      "Hydrating and brightening facial",
      "Express facial for busy days",
      "Facial with gentle extraction (where suitable)",
      "Bridal or pre-event radiance facial",
    ],
    preparation: [
      "Avoid new actives, facials or waxing for three days before",
      "Come with skin free of makeup if possible",
      "Share any allergies, medication or skin conditions",
    ],
    aftercare: [
      "Use SPF daily, even in cloudy weather",
      "Keep the routine simple for 24 hours after treatment",
      "Book facial sessions four to six weeks apart for maintenance",
    ],
    suitableFor: [
      "Dull, tired-looking skin",
      "Congested skin that needs a gentle reset",
      "Guests preparing for a wedding or event",
      "Anyone who wants a simple, effective routine",
    ],
    note: "Facials and cosmetic skincare services are non-medical. They are not a treatment for skin disease. Concerns such as persistent acne, eczema, rosacea, pigmentation disorders or suspected skin infection need a qualified medical professional — see our Dermatology & Skin Consultation section.",
  },
  {
    id: "lip-care",
    number: "11",
    label: "Lip Care",
    tagline: "Soft, smooth, ready for colour.",
    icon: "Heart",
    image: "/images/svc-lip-care.jpg",
    imageAlt: "Close-up of a lip care treatment with glossy, healthy lips",
    intro:
      "Dry, flaky or tight lips are uncomfortable — and makeup never sits right on them. Our lip care treatments gently smooth and deeply nourish, so lips feel soft and look healthy with or without colour.",
    involves: [
      "A gentle lip cleanse to remove dead skin",
      "A mild sugar-based exfoliation",
      "A nourishing mask or balm for deep moisture",
      "A finish with hydrating lip oil or a protective balm",
    ],
    process: [
      { title: "Cleanse", text: "Lips are cleansed and softened with a warm compress." },
      { title: "Smooth", text: "A mild exfoliant is worked gently across the lips." },
      { title: "Nourish", text: "A rich mask or butter blend is left on to absorb." },
      { title: "Finish", text: "Lips are sealed with oil or balm, with simple home tips to keep them soft." },
    ],
    expect: [
      "A gentle, relaxing treatment in ten to twenty minutes",
      "Lips that feel softer immediately",
      "No strong fragrance or sting",
      "Advice on lip balms, oils and habits that help",
    ],
    variations: [
      "Classic lip care treatment",
      "Lip care add-on before makeup or a shoot",
      "Tinted lip finish with balm or gloss",
      "Take-home lip care set from our shop",
    ],
    preparation: [
      "Avoid picking or biting your lips before your visit",
      "Come with clean lips, especially if you wear lipstick",
      "Tell us if you have cold sores or allergies",
    ],
    aftercare: [
      "Apply a balm or lip oil regularly, especially at night",
      "Drink water and avoid licking your lips",
      "Use lip colour with SPF when outdoors for long periods",
    ],
    suitableFor: [
      "Dry, chapped or flaky lips",
      "Guests preparing for makeup or an event",
      "Anyone who wants a simple, soothing treat",
      "Makeup wearers who want colour to sit smoothly",
    ],
  },
  {
    id: "dermatology",
    number: "12",
    label: "Dermatology & Skin Consultation",
    tagline: "Honest answers for deeper skin concerns.",
    icon: "Stethoscope",
    image: "/images/svc-derm.jpg",
    imageAlt: "Skin consultation between a client and a skin practitioner",
    intro:
      "Some skin concerns go beyond a facial. This section is for guests whose skin needs careful assessment and honest direction — starting with a thorough consultation, not a product sale.",
    involves: [
      "A detailed skin history and concern review",
      "A visual assessment of the skin under good lighting",
      "Clear feedback on cosmetic vs medical routes",
      "Referral guidance to a qualified dermatologist where needed",
    ],
    process: [
      { title: "History", text: "We talk about your skin, past treatments, products, diet and triggers." },
      { title: "Assessment", text: "Skin is examined in detail and any outside-scope findings are noted honestly." },
      { title: "Explanation", text: "We explain what cosmetic skincare can and cannot help with." },
      { title: "Plan & referral", text: "You leave with next steps, and a referral where a doctor's care is needed." },
    ],
    expect: [
      "A calm, private conversation with no pressure",
      "Honest guidance — including when a service is not right for you",
      "Clear boundaries between cosmetic care and medical treatment",
      "Referral information for qualified professionals where needed",
    ],
    variations: [
      "Cosmetic skin consultation for a tailored skincare plan",
      "Pre-event skin check and treatment roadmap",
      "Skincare routine audit (products, order, habits)",
      "Referral guidance for persistent or severe concerns",
    ],
    preparation: [
      "Come without makeup if possible",
      "Bring a list or photos of products and treatments you use",
      "Note when your concern started and what seems to trigger it",
    ],
    aftercare: [
      "Follow the agreed plan and give it time to work",
      "Attend any medical appointments you are referred to",
      "Ask us before starting strong actives or new products",
    ],
    suitableFor: [
      "Persistent breakouts or pigmentation concerns",
      "Sensitive or reactive skin",
      "Guests unsure which treatment to choose",
      "Anyone who wants a careful, professional second opinion before spending",
    ],
    note: "Important: cosmetic skincare and medical dermatology are different. Our skin consultations and facials are cosmetic services. They do not diagnose, treat or cure medical skin conditions, and they are not a substitute for care from a qualified doctor or dermatologist. We do not claim to have a resident medical dermatologist on site. When a concern calls for medical care, we will tell you clearly and guide you to a qualified professional.",
  },
];
