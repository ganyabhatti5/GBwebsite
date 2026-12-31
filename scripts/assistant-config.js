/**
 * GB Overseas FZ-LLC — Web3Forms & AI Assistant Configuration
 * -----------------------------------------------------------
 * All website forms (Contact Us, Service Requests, AI Assistant Bookings)
 * submit directly to your inbox via Web3Forms.
 */
window.FORM_CONFIG = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "f31bec92-0508-43a5-a0d4-442d234366d1",
  fromName: "GB Overseas Website",
};

/**
 * Update phone, email, hours, pricing notes, or replies anytime below.
 */
window.ASSISTANT_CONFIG = {
  companyName: "GB Overseas FZ-LLC",
  assistantName: "GB Overseas Assistant",
  statusText: "Online · RAKEZ Licensed FZ-LLC",
  greeting:
    "Hi! I'm the GB Overseas FZ-LLC assistant. Ask me about our services, pricing & quotes, or book a consultation.",
  placeholder: "Ask about services, pricing, or booking...",

  contact: {
    email: "gboverseas27@gmail.com",
    phone: "+971 50 591 3777, +971 50 790 5333",
    hours: "Mon–Sat, 10:00 AM – 6:00 PM GST",
    location: "Ajman, Abu Dhabi, Dubai",
  },

  quickActions: [
    { label: "Our Services", query: "What services do you offer?" },
    { label: "Pricing & quotes", query: "Tell me about pricing and packages" },
    { label: "Book a consultation", action: "start_booking" },
  ],

  intents: [
    {
      id: "booking",
      keywords: [
        "book",
        "booking",
        "schedule",
        "call",
        "consult",
        "consultation",
        "meeting",
        "appointment",
        "talk to",
        "speak with",
        "advisor",
      ],
      startBooking: true,
      reply:
        "I'd be happy to arrange a consultation with GB Overseas FZ-LLC! Let's collect a few quick details.",
    },
    {
      id: "marketing",
      keywords: ["marketing", "social media", "instagram", "tiktok", "ads", "campaign", "branding", "content"],
      reply:
        "Our marketing solutions cover:\n\n• **Marketing Management** — Campaign planning, brand strategy, and performance oversight.\n• **Social Media Marketing** — Channel growth, content direction, and paid social campaigns.",
      actions: [
        { label: "Request a quote", action: "open_contact" },
        { label: "Book a consultation", action: "start_booking" },
      ],
    },
    {
      id: "trading",
      keywords: ["trading", "trade", "broker", "brokers", "brokerage", "import", "export", "supply", "commercial", "deal", "sourcing"],
      reply:
        "We support trading and brokerage through:\n\n• **General Trading** — Multi-product trading and supply-chain facilitation.\n• **Commercial Brokers** — B2B introductions, sourcing, and commercial deal facilitation.\n• **Services Broker** — Connecting businesses with vetted service partners.",
      actions: [
        { label: "Request a quote", action: "open_contact" },
        { label: "Book a consultation", action: "start_booking" },
      ],
    },
    {
      id: "documents",
      keywords: ["document", "documents", "clearing", "paperwork", "pro", "pr", "public relations", "businessmen", "visa", "attestation", "project"],
      reply:
        "Our business & PR solutions include:\n\n• **Public Relations Consultancy & Management**\n• **Documents Clearing Services**\n• **Businessmen Services**\n• **Project Management Consultancy**\n• **Services Broker**",
      actions: [
        { label: "Request a quote", action: "open_contact" },
        { label: "Book a consultation", action: "start_booking" },
      ],
    },
    {
      id: "services",
      keywords: ["service", "services", "offer", "offerings", "help with", "do you do", "activities", "what do you"],
      reply:
        "GB Overseas FZ-LLC delivers comprehensive business solutions across 4 core areas:\n\n• **Business & PR Services:** Public Relations Consultancy, PR Management, Project Management Consultancy, Documents Clearing Services, Businessmen Services, Services Broker\n• **General Trading:** Multi-category trading and sourcing\n• **Commercial Brokerage:** B2B deal facilitation and commercial introductions\n• **Marketing:** Marketing Management & Social Media Marketing",
      actions: [
        { label: "Pricing & quotes", query: "Tell me about pricing and packages" },
        { label: "Book a consultation", action: "start_booking" },
      ],
    },
    {
      id: "pricing",
      keywords: [
        "price",
        "pricing",
        "cost",
        "fee",
        "fees",
        "quote",
        "package",
        "packages",
        "rate",
        "rates",
        "budget",
        "how much",
      ],
      reply:
        "Every engagement is quoted transparently based on scope:\n\n• **Initial Discovery Call** — Free consultation to review your needs.\n• **Fixed-Scope Services** — Ideal for documents clearing, project consultancy, and PR setups.\n• **Monthly Retainers** — For ongoing PR management, marketing management, and social media marketing.\n• **Trading & Brokerage** — Custom commercial terms per mandate.",
      actions: [
        { label: "Request a quote", action: "open_contact" },
        { label: "Book a consultation", action: "start_booking" },
      ],
    },
    {
      id: "contact",
      keywords: ["contact", "email", "phone", "address", "office", "location", "where", "hours", "open", "ajman", "abu dhabi", "dubai", "rak", "ras al khaimah"],
      reply:
        "Here's where to find **GB Overseas FZ-LLC**:\n\n• **Address:** Ajman, Abu Dhabi, Dubai\n• **Email:** gboverseas27@gmail.com\n• **Phone:** +971 50 591 3777, +971 50 790 5333\n• **Hours:** Mon–Sat, 10:00 AM – 6:00 PM GST",
      actions: [
        { label: "Open contact form", action: "open_contact" },
        { label: "Book a consultation", action: "start_booking" },
      ],
    },
    {
      id: "greeting",
      keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening"],
      reply:
        "Hello! Welcome to **GB Overseas FZ-LLC**. How can I help you today—services, pricing, or booking a consultation?",
      actions: [
        { label: "Our Services", query: "What services do you offer?" },
        { label: "Pricing & quotes", query: "Tell me about pricing and packages" },
        { label: "Book a consultation", action: "start_booking" },
      ],
    },
    {
      id: "thanks",
      keywords: ["thank", "thanks", "thank you", "appreciate", "awesome", "great"],
      reply:
        "You're welcome! Let me know if you need anything else or want to schedule a call with GB Overseas FZ-LLC.",
      actions: [{ label: "Book a consultation", action: "start_booking" }],
    },
  ],

  fallbackReply:
    "I can help with **GB Overseas FZ-LLC** services, **pricing & quotes**, or **booking a consultation**.",
  fallbackActions: [
    { label: "Our Services", query: "What services do you offer?" },
    { label: "Pricing & quotes", query: "Tell me about pricing and packages" },
    { label: "Book a consultation", action: "start_booking" },
    { label: "Open contact form", action: "open_contact" },
  ],
};
