// GB Overseas FZ-LLC — Interactive Controls, Service Request Portal & AI Assistant
(() => {
  // Web3Forms submission helper (configured in scripts/assistant-config.js)
  const formConfig = window.FORM_CONFIG || {};

  const submitToWeb3Forms = async (payload) => {
    if (!formConfig.endpoint || !formConfig.accessKey) {
      throw new Error("Form endpoint is not configured.");
    }
    const response = await fetch(formConfig.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: formConfig.accessKey,
        from_name: formConfig.fromName || "GB Overseas Website",
        botcheck: "",
        ...payload,
      }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.success === false) {
      throw new Error(data.message || "Unable to send your request right now.");
    }
    return data;
  };

  // Sticky header turns deep logo red when scrolled past the hero top
  const siteHeader = document.getElementById("site-header");
  if (siteHeader) {
    const updateHeader = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 80);
    };
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  // Mobile menu toggle
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Floating RAKEZ Licence badge drawer toggle
  const reviewsToggle = document.getElementById("reviews-toggle");
  const reviewsDrawer = document.getElementById("reviews-drawer");
  if (reviewsToggle && reviewsDrawer) {
    reviewsToggle.addEventListener("click", () => {
      const willOpen = reviewsDrawer.hidden;
      reviewsDrawer.hidden = !willOpen;
      reviewsToggle.setAttribute("aria-expanded", String(willOpen));
    });
  }

  // On-page Contact section form & country code selector
  const countryBtn = document.getElementById("country-btn");
  const countryMenu = document.getElementById("country-menu");
  const selectedFlag = document.getElementById("selected-flag");
  const phoneInput = document.getElementById("contact-phone");
  const pageContactForm = document.getElementById("page-contact-form");
  const pageContactStatus = document.getElementById("page-contact-status");

  const flagSvgs = {
    AE: '<svg viewBox="0 0 24 16" class="flag-svg"><rect width="24" height="5.33" fill="#00732f"/><rect y="5.33" width="24" height="5.34" fill="#ffffff"/><rect y="10.67" width="24" height="5.33" fill="#000000"/><rect width="6.5" height="16" fill="#ff0000"/></svg>',
    GB: '<svg viewBox="0 0 24 16" class="flag-svg"><rect width="24" height="16" fill="#012169"/><path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="3"/><path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.4"/><path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="4.5"/><path d="M12 0v16M0 8h24" stroke="#C8102E" stroke-width="2.5"/></svg>',
    US: '<svg viewBox="0 0 24 16" class="flag-svg"><rect width="24" height="16" fill="#ffffff"/><path d="M0 1h24M0 3.5h24M0 6h24M0 8.5h24M0 11h24M0 13.5h24" stroke="#b22234" stroke-width="1.25"/><rect width="10" height="8.5" fill="#3c3b6e"/></svg>',
    IN: '<svg viewBox="0 0 24 16" class="flag-svg"><rect width="24" height="5.33" fill="#ff9933"/><rect y="5.33" width="24" height="5.34" fill="#ffffff"/><rect y="10.67" width="24" height="5.33" fill="#138808"/><circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" stroke-width="0.7"/></svg>',
    SA: '<svg viewBox="0 0 24 16" class="flag-svg"><rect width="24" height="16" fill="#006c35"/><rect x="5" y="7" width="14" height="2" rx="1" fill="#ffffff"/></svg>',
    CA: '<svg viewBox="0 0 24 16" class="flag-svg"><rect width="6" height="16" fill="#ff0000"/><rect x="6" width="12" height="16" fill="#ffffff"/><rect x="18" width="6" height="16" fill="#ff0000"/><rect x="10.5" y="6" width="3" height="4" fill="#ff0000"/></svg>',
  };

  if (countryBtn && countryMenu) {
    countryBtn.addEventListener("click", () => {
      const willOpen = countryMenu.hidden;
      countryMenu.hidden = !willOpen;
      countryBtn.setAttribute("aria-expanded", String(willOpen));
    });

    countryMenu.querySelectorAll("li").forEach((option) => {
      option.addEventListener("click", () => {
        const country = option.getAttribute("data-country");
        const code = option.getAttribute("data-code");
        if (selectedFlag && country && flagSvgs[country]) {
          selectedFlag.innerHTML = flagSvgs[country];
        }
        if (phoneInput && code && !phoneInput.value.trim()) {
          phoneInput.value = `${code} `;
        }
        countryMenu.hidden = true;
        countryBtn.setAttribute("aria-expanded", "false");
        phoneInput?.focus();
      });
    });

    document.addEventListener("click", (e) => {
      if (!countryMenu.hidden && !e.target.closest("#country-picker")) {
        countryMenu.hidden = true;
        countryBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (pageContactForm && pageContactStatus) {
    const contactSubmitBtn = pageContactForm.querySelector('button[type="submit"]');
    pageContactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!pageContactForm.checkValidity()) {
        pageContactStatus.textContent = "Please complete all required fields.";
        pageContactStatus.classList.add("is-error");
        pageContactStatus.hidden = false;
        pageContactForm.reportValidity();
        return;
      }

      const nameVal = document.getElementById("contact-name")?.value.trim() || "";
      const emailVal = document.getElementById("contact-email")?.value.trim() || "";
      const phoneVal = document.getElementById("contact-phone")?.value.trim() || "";
      const reqVal = document.getElementById("contact-requirement")?.value.trim() || "";
      const enquiryVal = document.getElementById("contact-enquiry")?.value || "General Enquiry";

      const originalText = contactSubmitBtn?.textContent || "SUBMIT";
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.textContent = "SENDING...";
      }
      pageContactStatus.classList.remove("is-error");
      pageContactStatus.textContent = "Sending your message...";
      pageContactStatus.hidden = false;

      try {
        await submitToWeb3Forms({
          subject: `New Contact Inquiry: ${enquiryVal} — ${nameVal}`,
          name: nameVal,
          email: emailVal,
          phone: phoneVal,
          service_type: enquiryVal,
          message: reqVal,
          replyto: emailVal,
        });
        pageContactStatus.classList.remove("is-error");
        pageContactStatus.textContent =
          "Thank you! Your message has been emailed to GB Overseas FZ-LLC. Our team will be in touch shortly.";
        pageContactForm.reset();
      } catch (err) {
        pageContactStatus.classList.add("is-error");
        pageContactStatus.textContent =
          err?.message || "Could not send your message. Please try again or call us directly.";
      } finally {
        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = false;
          contactSubmitBtn.textContent = originalText;
        }
      }
    });
  }

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        document.getElementById("contact-name")?.focus({ preventScroll: true });
      }, 450);
    }
  };

  // Licensed Services Catalog, Filters & Raise a Service Request flow
  const services = Array.isArray(window.SERVICES_DATA) ? window.SERVICES_DATA : [];
  const servicesGrid = document.getElementById("services-grid");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const reqModal = document.getElementById("service-request-modal");
  const reqClose = document.getElementById("service-request-close");
  const reqForm = document.getElementById("service-request-form");
  const reqSvcId = document.getElementById("req-svc-id");
  const reqSvcRef = document.getElementById("req-svc-ref");
  const reqSvcTitle = document.getElementById("req-svc-title");
  const reqSvcSub = document.getElementById("req-svc-sub");
  const reqConfirmation = document.getElementById("req-confirmation");

  const myRequestsBtn = document.getElementById("open-requests-btn");
  const requestsCountEl = document.getElementById("requests-count");
  const myRequestsModal = document.getElementById("my-requests-modal");
  const myRequestsClose = document.getElementById("my-requests-close");
  const requestsListEl = document.getElementById("requests-list");

  const REQUESTS_KEY = "gb_overseas_requests_v1";

  const loadRequests = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(REQUESTS_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const saveRequests = (items) => {
    try {
      localStorage.setItem(REQUESTS_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  };

  const updateRequestsBadge = () => {
    if (requestsCountEl) {
      requestsCountEl.textContent = String(loadRequests().length);
    }
  };

  const openServiceRequest = (svc) => {
    if (!reqModal || !svc) return;
    if (reqSvcId) reqSvcId.value = svc.id;
    if (reqSvcRef) reqSvcRef.textContent = `${svc.categoryLabel}`;
    if (reqSvcTitle) reqSvcTitle.textContent = svc.title;
    if (reqSvcSub) reqSvcSub.textContent = "GB Overseas FZ-LLC";
    if (reqConfirmation) {
      reqConfirmation.hidden = true;
      reqConfirmation.textContent = "";
    }
    reqModal.hidden = false;
    setTimeout(() => document.getElementById("req-name")?.focus(), 60);
  };

  const renderSavedRequests = () => {
    if (!requestsListEl) return;
    const items = loadRequests();
    requestsListEl.innerHTML = "";
    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "requests-empty";
      empty.textContent = "You haven't raised any service requests yet.";
      requestsListEl.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "saved-request-card";

      const top = document.createElement("div");
      top.className = "saved-request-top";
      const title = document.createElement("strong");
      title.textContent = item.serviceTitle;
      const status = document.createElement("span");
      status.className = "saved-request-status";
      status.textContent = item.requestType;
      top.append(title, status);
      card.appendChild(top);

      const meta = document.createElement("div");
      meta.textContent = `Ref: ${item.ticketId} · ${item.name} (${item.phone})`;
      card.appendChild(meta);

      if (item.preferredTime) {
        const when = document.createElement("div");
        when.textContent = `Preferred time: ${item.preferredTime}`;
        card.appendChild(when);
      }

      if (item.notes) {
        const notes = document.createElement("div");
        notes.textContent = `Details: ${item.notes}`;
        card.appendChild(notes);
      }

      const actions = document.createElement("div");
      actions.className = "saved-request-actions";
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "saved-request-remove";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        const next = loadRequests().filter((r) => r.ticketId !== item.ticketId);
        saveRequests(next);
        updateRequestsBadge();
        renderSavedRequests();
      });
      actions.appendChild(removeBtn);
      card.appendChild(actions);

      requestsListEl.appendChild(card);
    });
  };

  const renderServices = (filter = "all") => {
    if (!servicesGrid) return;
    servicesGrid.innerHTML = "";
    const filtered =
      filter === "all" ? services : services.filter((s) => s.category === filter);

    filtered.forEach((svc) => {
      const card = document.createElement("article");
      card.className = "service-card";

      const top = document.createElement("div");
      top.className = "service-card-top";
      const badge = document.createElement("span");
      badge.className = `service-badge${
        svc.category === "trading"
          ? " is-trading"
          : svc.category === "marketing"
          ? " is-marketing"
          : ""
      }`;
      badge.textContent = svc.categoryLabel;
      top.append(badge);

      const title = document.createElement("h3");
      title.className = "service-card-title";
      title.textContent = svc.title;

      const summary = document.createElement("p");
      summary.className = "service-card-summary";
      summary.textContent = svc.summary;

      const cta = document.createElement("button");
      cta.type = "button";
      cta.className = "property-cta";
      cta.textContent = "RAISE A REQUEST";
      cta.addEventListener("click", () => openServiceRequest(svc));

      card.append(top, title, summary, cta);
      servicesGrid.appendChild(card);
    });
  };

  const applyFilter = (filter) => {
    filterTabs.forEach((t) => {
      const active = t.getAttribute("data-filter") === filter;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    renderServices(filter);
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => applyFilter(tab.getAttribute("data-filter") || "all"));
  });

  // Expertise card "EXPLORE ACTIVITIES" links jump to filtered solutions
  document.querySelectorAll(".expertise-link[data-jump-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetFilter = link.getAttribute("data-jump-filter");
      if (targetFilter) applyFilter(targetFilter);
    });
  });

  if (reqClose && reqModal) {
    reqClose.addEventListener("click", () => {
      reqModal.hidden = true;
    });
    reqModal.addEventListener("click", (e) => {
      if (e.target === reqModal) reqModal.hidden = true;
    });
  }

  if (myRequestsBtn && myRequestsModal) {
    myRequestsBtn.addEventListener("click", () => {
      renderSavedRequests();
      myRequestsModal.hidden = false;
    });
  }

  if (myRequestsClose && myRequestsModal) {
    myRequestsClose.addEventListener("click", () => {
      myRequestsModal.hidden = true;
    });
    myRequestsModal.addEventListener("click", (e) => {
      if (e.target === myRequestsModal) myRequestsModal.hidden = true;
    });
  }

  if (reqForm && reqConfirmation) {
    const reqSubmitBtn = reqForm.querySelector('button[type="submit"]');
    reqForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!reqForm.checkValidity()) {
        reqForm.reportValidity();
        return;
      }
      const svc = services.find((s) => s.id === reqSvcId?.value);
      const ticketId = `GB-${Math.floor(1000 + Math.random() * 9000)}`;
      const entry = {
        ticketId,
        serviceId: svc?.id || "",
        serviceTitle: svc?.title || "Service",
        licenceNo: svc?.licenceNo || "",
        requestType: document.getElementById("req-type")?.value || "Request a Consultation",
        preferredTime: document.getElementById("req-preferred-time")?.value.trim() || "",
        name: document.getElementById("req-name")?.value.trim() || "",
        phone: document.getElementById("req-phone")?.value.trim() || "",
        email: document.getElementById("req-email")?.value.trim() || "",
        notes: document.getElementById("req-notes")?.value.trim() || "",
        createdAt: new Date().toISOString(),
      };

      const originalText = reqSubmitBtn?.textContent || "SUBMIT REQUEST";
      if (reqSubmitBtn) {
        reqSubmitBtn.disabled = true;
        reqSubmitBtn.textContent = "SENDING...";
      }

      try {
        await submitToWeb3Forms({
          subject: `Service Request ${ticketId}: ${entry.serviceTitle}`,
          ticket_id: ticketId,
          service: entry.serviceTitle,
          request_type: entry.requestType,
          preferred_time: entry.preferredTime || "Not specified",
          name: entry.name,
          phone: entry.phone,
          email: entry.email,
          replyto: entry.email,
          message: entry.notes || "No additional details provided.",
        });

        const existing = loadRequests();
        existing.unshift(entry);
        saveRequests(existing);
        updateRequestsBadge();

        reqConfirmation.style.backgroundColor = "";
        reqConfirmation.style.borderColor = "";
        reqConfirmation.style.color = "";
        reqConfirmation.textContent = `Request ${ticketId} submitted & emailed for ${entry.serviceTitle}! Our GB Overseas FZ-LLC team will reach out shortly. View it anytime under "My Requests".`;
        reqConfirmation.hidden = false;
        reqForm.reset();
      } catch (err) {
        reqConfirmation.style.backgroundColor = "#fef2f2";
        reqConfirmation.style.borderColor = "#fecaca";
        reqConfirmation.style.color = "#991b1b";
        reqConfirmation.textContent =
          err?.message || "Could not send your request. Please try again shortly.";
        reqConfirmation.hidden = false;
      } finally {
        if (reqSubmitBtn) {
          reqSubmitBtn.disabled = false;
          reqSubmitBtn.textContent = originalText;
        }
      }
    });
  }

  renderServices("all");
  updateRequestsBadge();

  // Custom Company AI Assistant (config lives in scripts/assistant-config.js)
  const config = window.ASSISTANT_CONFIG || {};
  const chatToggle = document.getElementById("chat-toggle");
  const chatClose = document.getElementById("chat-close");
  const chatReset = document.getElementById("chat-reset");
  const chatPanel = document.getElementById("chat-panel");
  const chatTitle = document.getElementById("chat-title");
  const chatStatusText = document.getElementById("chat-status-text");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  if (chatTitle && config.assistantName) chatTitle.textContent = config.assistantName;
  if (chatStatusText && config.statusText) chatStatusText.textContent = config.statusText;
  if (chatInput && config.placeholder) chatInput.placeholder = config.placeholder;

  const bookingSteps = [
    { key: "name", prompt: "First, what's your **full name**?", placeholder: "e.g., Sarah Ahmed" },
    {
      key: "contact",
      prompt: "Thanks! What's the best **email or phone number** to reach you?",
      placeholder: "e.g., sarah@example.com or +971 50...",
    },
    {
      key: "time",
      prompt: "When works best for a call? (e.g., Tomorrow at 2 PM)",
      placeholder: "Preferred day & time...",
    },
    {
      key: "topic",
      prompt: "Which service would you like to discuss?",
      placeholder: "e.g., PR, Documents Clearing, Trading, Marketing...",
    },
  ];

  let bookingActive = false;
  let bookingStepIndex = 0;
  let bookingData = {};
  let pendingReplyTimer = null;

  const scrollToBottom = () => {
    if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const appendFormattedText = (el, text) => {
    const lines = String(text).split("\n");
    lines.forEach((line, lineIdx) => {
      if (lineIdx > 0) el.appendChild(document.createElement("br"));
      const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
      parts.forEach((part) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          const strong = document.createElement("strong");
          strong.textContent = part.slice(2, -2);
          el.appendChild(strong);
        } else if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          const code = document.createElement("code");
          code.textContent = part.slice(1, -1);
          el.appendChild(code);
        } else if (part) {
          el.appendChild(document.createTextNode(part));
        }
      });
    });
  };

  const addUserMessage = (text) => {
    if (!chatMessages) return;
    const bubble = document.createElement("div");
    bubble.className = "chat-msg chat-msg-user";
    bubble.textContent = text;
    chatMessages.appendChild(bubble);
    scrollToBottom();
  };

  const addBotMessage = (text, actions) => {
    if (!chatMessages) return;
    const bubble = document.createElement("div");
    bubble.className = "chat-msg chat-msg-bot";
    appendFormattedText(bubble, text);
    chatMessages.appendChild(bubble);

    if (Array.isArray(actions) && actions.length > 0) {
      addChips(actions);
    }
    scrollToBottom();
  };

  const addChips = (items) => {
    if (!chatMessages) return;
    const row = document.createElement("div");
    row.className = "chat-chips";
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chat-chip";
      btn.textContent = item.label;
      btn.addEventListener("click", () => handleAction(item));
      row.appendChild(btn);
    });
    chatMessages.appendChild(row);
    scrollToBottom();
  };

  const addSummaryCard = (data, statusNote) => {
    if (!chatMessages) return;
    const card = document.createElement("div");
    card.className = "chat-summary-card";

    const title = document.createElement("div");
    title.className = "chat-summary-title";
    title.textContent = "Consultation Request Saved";
    card.appendChild(title);

    [
      ["Name", data.name],
      ["Contact", data.contact],
      ["Preferred time", data.time],
      ["Topic", data.topic],
    ].forEach(([label, value]) => {
      const line = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = `${label}: `;
      line.appendChild(strong);
      line.appendChild(document.createTextNode(value));
      card.appendChild(line);
    });

    const note = document.createElement("div");
    note.style.marginTop = "6px";
    note.textContent =
      statusNote || `Our ${config.companyName || "team"} advisor will confirm shortly.`;
    card.appendChild(note);

    chatMessages.appendChild(card);
    scrollToBottom();
    return note;
  };

  const showTypingThen = (fn) => {
    if (!chatMessages) return;
    if (pendingReplyTimer) clearTimeout(pendingReplyTimer);
    const typing = document.createElement("div");
    typing.className = "chat-typing";
    typing.setAttribute("aria-label", "Assistant is typing");
    typing.innerHTML = "<span></span><span></span><span></span>";
    chatMessages.appendChild(typing);
    scrollToBottom();

    pendingReplyTimer = setTimeout(() => {
      typing.remove();
      pendingReplyTimer = null;
      fn();
    }, 400);
  };

  const setPlaceholder = (text) => {
    if (chatInput) chatInput.placeholder = text || config.placeholder || "Type a message...";
  };

  const startBooking = (introText) => {
    bookingActive = true;
    bookingStepIndex = 0;
    bookingData = {};
    const step = bookingSteps[0];
    showTypingThen(() => {
      if (introText) addBotMessage(introText);
      addBotMessage(step.prompt, [{ label: "Cancel booking", action: "cancel_booking" }]);
      setPlaceholder(step.placeholder);
    });
  };

  const handleBookingInput = (text) => {
    const lower = text.toLowerCase();
    if (lower === "cancel" || lower === "stop" || lower === "exit") {
      bookingActive = false;
      setPlaceholder();
      showTypingThen(() => {
        addBotMessage("No problem—booking canceled. How else can I help?", config.quickActions);
      });
      return;
    }

    const currentStep = bookingSteps[bookingStepIndex];
    bookingData[currentStep.key] = text;
    bookingStepIndex += 1;

    if (bookingStepIndex < bookingSteps.length) {
      const nextStep = bookingSteps[bookingStepIndex];
      showTypingThen(() => {
        addBotMessage(nextStep.prompt, [{ label: "Cancel booking", action: "cancel_booking" }]);
        setPlaceholder(nextStep.placeholder);
      });
    } else {
      const completed = { ...bookingData };
      bookingActive = false;
      bookingData = {};
      bookingStepIndex = 0;
      setPlaceholder();
      showTypingThen(async () => {
        const noteEl = addSummaryCard(completed, "Sending request to our team...");
        addChips([
          { label: "All Services", query: "What services do you offer?" },
          { label: "Pricing & quotes", query: "Tell me about pricing and packages" },
        ]);

        try {
          await submitToWeb3Forms({
            subject: `AI Assistant Consultation: ${completed.name} — ${completed.topic}`,
            source: "AI Assistant Booking",
            name: completed.name,
            contact: completed.contact,
            preferred_time: completed.time,
            message: completed.topic,
          });
          if (noteEl) {
            noteEl.textContent = `Sent! Our ${config.companyName || "team"} advisor will confirm shortly.`;
          }
        } catch {
          if (noteEl) {
            noteEl.textContent =
              "Saved here, but couldn't send email automatically. Please use the Contact Us form below.";
          }
        }
      });
    }
  };

  const matchIntent = (text) => {
    const normalized = text.toLowerCase().trim();
    const intents = Array.isArray(config.intents) ? config.intents : [];
    for (const intent of intents) {
      if (
        Array.isArray(intent.keywords) &&
        intent.keywords.some((kw) => {
          const k = kw.toLowerCase();
          if (k.length <= 3) {
            return new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(normalized);
          }
          return normalized.includes(k);
        })
      ) {
        return intent;
      }
    }
    return null;
  };

  const handleUserMessage = (text) => {
    addUserMessage(text);
    if (bookingActive) {
      handleBookingInput(text);
      return;
    }

    const intent = matchIntent(text);
    if (intent?.startBooking) {
      startBooking(intent.reply);
      return;
    }

    showTypingThen(() => {
      if (intent) {
        addBotMessage(intent.reply, intent.actions);
      } else {
        addBotMessage(
          config.fallbackReply ||
            "I can help with GB Overseas FZ-LLC services, RAKEZ licences, pricing, or booking a consultation.",
          config.fallbackActions || config.quickActions
        );
      }
    });
  };

  const handleAction = (item) => {
    if (item.action === "start_booking") {
      addUserMessage(item.label);
      startBooking("I'd be happy to arrange a consultation with GB Overseas FZ-LLC!");
    } else if (item.action === "cancel_booking") {
      bookingActive = false;
      setPlaceholder();
      addUserMessage("Cancel");
      showTypingThen(() => {
        addBotMessage("Booking canceled. Feel free to ask me anything else!", config.quickActions);
      });
    } else if (item.action === "open_contact") {
      setChatOpen(false);
      scrollToContact();
    } else if (item.query) {
      handleUserMessage(item.query);
    }
  };

  const resetChat = () => {
    if (pendingReplyTimer) {
      clearTimeout(pendingReplyTimer);
      pendingReplyTimer = null;
    }
    bookingActive = false;
    bookingStepIndex = 0;
    bookingData = {};
    setPlaceholder();
    if (!chatMessages) return;
    chatMessages.innerHTML = "";
    addBotMessage(
      config.greeting || "Hello! How can I help you today?",
      config.quickActions || []
    );
  };

  const setChatOpen = (open) => {
    if (!chatPanel || !chatToggle) return;
    chatPanel.hidden = !open;
    chatToggle.setAttribute("aria-expanded", String(open));
    if (open && chatInput) chatInput.focus();
  };

  resetChat();

  if (chatToggle) {
    chatToggle.addEventListener("click", () => setChatOpen(chatPanel?.hidden ?? false));
  }
  if (chatClose) {
    chatClose.addEventListener("click", () => setChatOpen(false));
  }
  if (chatReset) {
    chatReset.addEventListener("click", resetChat);
  }
  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      chatInput.value = "";
      handleUserMessage(text);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (reqModal && !reqModal.hidden) reqModal.hidden = true;
      if (myRequestsModal && !myRequestsModal.hidden) myRequestsModal.hidden = true;
      if (chatPanel && !chatPanel.hidden) setChatOpen(false);
    }
  });
})();
