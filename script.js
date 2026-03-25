const root = document.documentElement;
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const themeToggle = document.getElementById('theme-toggle');
const yearNode = document.getElementById('year');

const bookingForm = document.querySelector('form[name="booking"]');
const phoneInput = document.getElementById('phone');
const serviceInput = document.getElementById('service');
const barberInput = document.getElementById('barber');
const messageInput = document.getElementById('message');
const quickBookingInput = document.getElementById('quick-booking');
const detailsBlock = document.getElementById('details-block');
const detailsMessage = document.getElementById('details-message');
const consentInput = document.getElementById('consent');

const submitButton = document.getElementById('submit-btn');
const formMessage = document.getElementById('form-message');

const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.querySelector('.lightbox-close');
const heroBg = document.querySelector('.hero-bg');
const mobileBookCta = document.querySelector('.mobile-book-cta');
const servicesSection = document.getElementById('services');
const bookingSection = document.getElementById('booking');

const langButtons = document.querySelectorAll('.lang-btn');
const reviewsList = document.getElementById('reviews-list');

// Optional: add a real key and own place ID.
const GOOGLE_REVIEWS_API_KEY = '';
const GOOGLE_PLACE_ID = 'ChIJN1t_tDeuEmsRUsoyG83frY4';

const translations = {
  en: {
    'nav.services': 'Services',
    'nav.barbers': 'Barbers',
    'nav.portfolio': 'Portfolio',
    'nav.reviews': 'Reviews',
    'nav.contact': 'Contact',
    'cta.bookNow': 'Book Now',
    'cta.viewWork': 'View Work',
    'hero.eyebrow': "Premium Men's Grooming",
    'hero.title': 'Precision Cuts. Sharp Style.',
    'hero.subtitle': 'Clean fades, sculpted beards, and premium grooming built for confidence.',
    'hero.metric1': '4.9 Google Rating',
    'hero.metric2': '10K+ Clients',
    'hero.metric3': 'Since 2014',
    'services.eyebrow': 'Services',
    'services.title': 'Premium Grooming Menu',
    'services.items.classic.title': 'Classic Haircut',
    'services.items.classic.desc': 'Precision cut tailored to your face shape and style goals.',
    'services.items.beard.title': 'Beard Trim',
    'services.items.beard.desc': 'Detailed shaping, line-up, and conditioning for a sharp finish.',
    'services.items.full.title': 'Full Grooming',
    'services.items.full.desc': 'Haircut, beard treatment, hot towel, and styling in one session.',
    'services.items.fade.title': 'Skin Fade',
    'services.items.fade.desc': 'Clean transition fade with expert detailing and texture work.',
    'services.items.shave.title': 'Razor Shave',
    'services.items.shave.desc': 'Traditional hot towel shave with soothing post-shave care.',
    'services.items.vip.title': 'VIP Package',
    'services.items.vip.desc': 'Luxury grooming experience with extra styling and consultation.',
    'barbers.eyebrow': 'Barbers',
    'barbers.title': 'Craftsmen of the Chair',
    'barbers.spec1': 'Specialty: Skin fades & texture',
    'barbers.spec2': 'Specialty: Beard sculpting',
    'barbers.spec3': 'Specialty: Classic executive cuts',
    'portfolio.eyebrow': 'Portfolio',
    'portfolio.title': 'Recent Work',
    'reviews.eyebrow': 'Reviews',
    'reviews.title': 'Google Reviews',
    'reviews.note': 'Live Google reviews load automatically if API key is set in script.js.',
    'booking.eyebrow': 'Booking',
    'booking.title': 'Reserve Your Chair',
    'booking.subtitle': 'Lock in your preferred slot in under a minute. Walk-ins welcome, appointments prioritized.',
    'booking.perk1': 'Instant confirmation flow',
    'booking.perk2': 'Priority for booked clients',
    'booking.perk3': 'Flexible service selection',
    'form.name': 'Name *',
    'form.phone': 'Phone *',
    'form.phonePlaceholder': '(555) 123-4567',
    'form.service': 'Service',
    'form.barber': 'Preferred barber',
    'form.noPreference': 'No preference',
    'form.quickBooking': 'Just contact me to arrange all details for me',
    'form.detailsTitle': 'Detailed preferences',
    'form.message': 'Message (optional)',
    'form.messagePlaceholder': 'Any style notes or special request?',
    'form.consent': 'I agree to be contacted regarding this booking.',
    'form.submit': 'Confirm Booking',
    'form.sending': 'Sending...',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Visit the Shop',
    'contact.addressLabel': 'Address:',
    'contact.hoursLabel': 'Hours:',
    'contact.phoneLabel': 'Phone:',
    'footer.rights': 'All rights reserved.',
    'message.invalidName': 'Please enter your name.',
    'message.invalidPhone': 'Please enter a valid phone number.',
    'message.invalidConsent': 'Please agree to be contacted before submitting.',
    'message.success': 'Booking request sent. We will contact you shortly.',
    'message.error': 'Something went wrong. Please try again in a moment.',
    'reviews.fallback1': 'Very clean cut and sharp attention to detail.',
    'reviews.fallback2': 'Best beard trim in the area, highly recommended.',
    'reviews.fallback3': 'Booked online, arrived on time, perfect service.'
  },
  ru: {
    'nav.services': 'Услуги',
    'nav.barbers': 'Барберы',
    'nav.portfolio': 'Портфолио',
    'nav.reviews': 'Отзывы',
    'nav.contact': 'Контакты',
    'cta.bookNow': 'Записаться',
    'cta.viewWork': 'Смотреть работы',
    'hero.eyebrow': 'Премиальный мужской груминг',
    'hero.title': 'Точные стрижки. Острый стиль.',
    'hero.subtitle': 'Чистые фейды, точная работа с бородой и премиальный сервис для уверенного образа.',
    'hero.metric1': '4.9 рейтинг Google',
    'hero.metric2': '10K+ клиентов',
    'hero.metric3': 'С 2014 года',
    'services.eyebrow': 'Услуги',
    'services.title': 'Премиум-меню',
    'services.items.classic.title': 'Классическая стрижка',
    'services.items.classic.desc': 'Точная форма с учетом ваших черт лица и стиля.',
    'services.items.beard.title': 'Оформление бороды',
    'services.items.beard.desc': 'Детальная окантовка, форма и уход для аккуратного результата.',
    'services.items.full.title': 'Полный груминг',
    'services.items.full.desc': 'Стрижка, уход за бородой, горячее полотенце и укладка.',
    'services.items.fade.title': 'Скин-фейд',
    'services.items.fade.desc': 'Чистый переход и точная проработка текстуры.',
    'services.items.shave.title': 'Опасное бритье',
    'services.items.shave.desc': 'Классическое бритье с горячим полотенцем и уходом.',
    'services.items.vip.title': 'VIP пакет',
    'services.items.vip.desc': 'Люксовый формат с расширенной консультацией и укладкой.',
    'barbers.eyebrow': 'Барберы',
    'barbers.title': 'Мастера своего дела',
    'barbers.spec1': 'Специализация: скин-фейды и текстура',
    'barbers.spec2': 'Специализация: оформление бороды',
    'barbers.spec3': 'Специализация: классические стрижки',
    'portfolio.eyebrow': 'Портфолио',
    'portfolio.title': 'Свежие работы',
    'reviews.eyebrow': 'Отзывы',
    'reviews.title': 'Отзывы из Google',
    'reviews.note': 'Живые отзывы подгружаются автоматически, если указать API-ключ в script.js.',
    'booking.eyebrow': 'Запись',
    'booking.title': 'Забронируйте кресло',
    'booking.subtitle': 'Выберите удобный слот за минуту. Живая очередь есть, но запись в приоритете.',
    'booking.perk1': 'Быстрое подтверждение',
    'booking.perk2': 'Приоритет по записи',
    'booking.perk3': 'Гибкий выбор услуг',
    'form.name': 'Имя *',
    'form.phone': 'Телефон *',
    'form.phonePlaceholder': '(999) 123-4567',
    'form.service': 'Услуга',
    'form.barber': 'Предпочитаемый барбер',
    'form.noPreference': 'Без предпочтений',
    'form.quickBooking': 'Просто свяжитесь со мной и подберите все детали',
    'form.detailsTitle': 'Детальные пожелания',
    'form.message': 'Комментарий (необязательно)',
    'form.messagePlaceholder': 'Опишите пожелания по стилю или детали визита',
    'form.consent': 'Согласен на связь со мной по этой записи.',
    'form.submit': 'Подтвердить запись',
    'form.sending': 'Отправка...',
    'contact.eyebrow': 'Контакты',
    'contact.title': 'Приходите в барбершоп',
    'contact.addressLabel': 'Адрес:',
    'contact.hoursLabel': 'Часы работы:',
    'contact.phoneLabel': 'Телефон:',
    'footer.rights': 'Все права защищены.',
    'message.invalidName': 'Пожалуйста, введите имя.',
    'message.invalidPhone': 'Пожалуйста, введите корректный номер телефона.',
    'message.invalidConsent': 'Подтвердите согласие на связь перед отправкой.',
    'message.success': 'Заявка отправлена. Мы свяжемся с вами в ближайшее время.',
    'message.error': 'Что-то пошло не так. Попробуйте снова через минуту.',
    'reviews.fallback1': 'Очень чистая стрижка и внимательная работа к деталям.',
    'reviews.fallback2': 'Лучшее оформление бороды в районе, рекомендую.',
    'reviews.fallback3': 'Записался онлайн, пришел вовремя, сервис идеальный.'
  },
  hu: {
    'nav.services': 'Szolgaltatasok',
    'nav.barbers': 'Borberek',
    'nav.portfolio': 'Portfolio',
    'nav.reviews': 'Velemenyek',
    'nav.contact': 'Kapcsolat',
    'cta.bookNow': 'Idopontfoglalas',
    'cta.viewWork': 'Munkak megtekintese',
    'hero.eyebrow': 'Premium ferfi grooming',
    'hero.title': 'Preciz vagas. Eles stilus.',
    'hero.subtitle': 'Tiszta fadek, formalt szakall es premium kiszolgalas az onbiztos megjeleneshez.',
    'hero.metric1': '4.9 Google ertekeles',
    'hero.metric2': '10K+ ugyfel',
    'hero.metric3': '2014 ota',
    'services.eyebrow': 'Szolgaltatasok',
    'services.title': 'Premium szolgaltatasi menu',
    'services.items.classic.title': 'Klasszikus hajvagas',
    'services.items.classic.desc': 'Preciz vagas az arcformahoz es stilushoz igaztiva.',
    'services.items.beard.title': 'Szakall igazitas',
    'services.items.beard.desc': 'Reszletes forma, kontur es apolas a tokeletes eredmenyert.',
    'services.items.full.title': 'Teljes grooming',
    'services.items.full.desc': 'Hajvagas, szakallkezeles, meleg torolkozo es stilizalas egyben.',
    'services.items.fade.title': 'Borre vagas',
    'services.items.fade.desc': 'Tiszta atmenet es profi texturazas.',
    'services.items.shave.title': 'Borotvas borotvalas',
    'services.items.shave.desc': 'Hagyomanyos borotvalas meleg torolkozovel es utokezelessel.',
    'services.items.vip.title': 'VIP csomag',
    'services.items.vip.desc': 'Luxus elmeny extra konzultacioval es stilizalassal.',
    'barbers.eyebrow': 'Borberek',
    'barbers.title': 'A szek mesterei',
    'barbers.spec1': 'Specialitas: skin fade es texturazas',
    'barbers.spec2': 'Specialitas: szakallformazas',
    'barbers.spec3': 'Specialitas: klasszikus executive vagasok',
    'portfolio.eyebrow': 'Portfolio',
    'portfolio.title': 'Friss munkak',
    'reviews.eyebrow': 'Velemenyek',
    'reviews.title': 'Google velemenyek',
    'reviews.note': 'Az elo Google velemenyek automatikusan betoltodnek, ha megadod az API-kulcsot a script.js-ben.',
    'booking.eyebrow': 'Foglalas',
    'booking.title': 'Foglald le a szeked',
    'booking.subtitle': 'Foglalj idopontot egy perc alatt. Betero vendegeket fogadunk, de a foglalas elonyt elvez.',
    'booking.perk1': 'Azonnali visszaigazolas folyamat',
    'booking.perk2': 'Elsobbseg foglalt vendegeknek',
    'booking.perk3': 'Rugalmas szolgaltatas valasztas',
    'form.name': 'Nev *',
    'form.phone': 'Telefon *',
    'form.phonePlaceholder': '(555) 123-4567',
    'form.service': 'Szolgaltatas',
    'form.barber': 'Preferalt borber',
    'form.noPreference': 'Nincs preferencia',
    'form.quickBooking': 'Csak kerem, hogy vegyek fel velem a kapcsolatot es egyeztessunk mindent',
    'form.detailsTitle': 'Reszletes preferenciak',
    'form.message': 'Uzenet (opcionalis)',
    'form.messagePlaceholder': 'Stilusigeny vagy egyeb keres',
    'form.consent': 'Hozzajarulok, hogy a foglalas kapcsan felvegyek velem a kapcsolatot.',
    'form.submit': 'Foglalas megerositese',
    'form.sending': 'Kuldes...',
    'contact.eyebrow': 'Kapcsolat',
    'contact.title': 'Latogasd meg a szalont',
    'contact.addressLabel': 'Cim:',
    'contact.hoursLabel': 'Nyitvatartas:',
    'contact.phoneLabel': 'Telefon:',
    'footer.rights': 'Minden jog fenntartva.',
    'message.invalidName': 'Kerlek add meg a neved.',
    'message.invalidPhone': 'Kerlek adj meg ervenyes telefonszamot.',
    'message.invalidConsent': 'Bekuldes elott jelold be a hozzajarulast.',
    'message.success': 'A foglalasi kerest elkuldtuk. Hamarosan felvesszuk veled a kapcsolatot.',
    'message.error': 'Valami hiba tortent. Probald ujra kicsit kesobb.',
    'reviews.fallback1': 'Nagyon tiszta vagas es remek figyelem a reszletekre.',
    'reviews.fallback2': 'A kornyeken a legjobb szakalligazitas, csak ajanlani tudom.',
    'reviews.fallback3': 'Online foglaltam, pontos kezdes, tokeletes kiszolgalas.'
  }
};

const encodeForm = (data) =>
  Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');

const setTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
};

const initTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  const preferredDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(savedTheme || (preferredDark ? 'dark' : 'light'));
};

const t = (key, lang) => translations[lang]?.[key] || translations.en[key] || key;

const setLanguage = (lang) => {
  const activeLang = translations[lang] ? lang : 'en';
  document.documentElement.lang = activeLang;
  localStorage.setItem('lang', activeLang);

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n, activeLang);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder, activeLang);
  });

  langButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === activeLang);
  });
};

const initLanguage = () => {
  const savedLang = localStorage.getItem('lang') || 'en';
  setLanguage(savedLang);
};

const toggleMenu = () => {
  const isOpen = header.classList.toggle('nav-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
};

const closeMenu = () => {
  header.classList.remove('nav-open');
  menuToggle.setAttribute('aria-expanded', 'false');
};

const applyPhoneMask = (value) => {
  const numbers = value.replace(/\D/g, '').slice(0, 10);
  const p1 = numbers.slice(0, 3);
  const p2 = numbers.slice(3, 6);
  const p3 = numbers.slice(6, 10);

  if (numbers.length <= 3) {
    return p1;
  }

  if (numbers.length <= 6) {
    return `(${p1}) ${p2}`;
  }

  return `(${p1}) ${p2}-${p3}`;
};

const updateSubmitAvailability = () => {
  submitButton.disabled = !consentInput.checked;
};

const toggleDetailedFields = (isQuick) => {
  const fields = [serviceInput, barberInput, messageInput];
  fields.forEach((field) => {
    field.disabled = isQuick;
    if (isQuick) {
      if (field.tagName === 'SELECT') {
        field.value = 'No preference';
      } else {
        field.value = '';
      }
    }
  });

  detailsBlock.classList.toggle('is-disabled', isQuick);
  detailsMessage.classList.toggle('is-disabled', isQuick);
};

const validateBookingForm = () => {
  const lang = document.documentElement.lang || 'en';
  formMessage.className = 'form-message';
  formMessage.textContent = '';

  const name = bookingForm.name.value.trim();
  const phone = bookingForm.phone.value.trim();
  const consent = bookingForm.consent.checked;

  if (!name) {
    return t('message.invalidName', lang);
  }

  if (phone.replace(/\D/g, '').length < 10) {
    return t('message.invalidPhone', lang);
  }

  if (!consent) {
    return t('message.invalidConsent', lang);
  }

  return null;
};

const setFormState = (isLoading) => {
  submitButton.classList.toggle('is-loading', isLoading);
  submitButton.disabled = isLoading ? true : !consentInput.checked;
};

const handleFormSubmit = async (event) => {
  event.preventDefault();
  const lang = document.documentElement.lang || 'en';

  const error = validateBookingForm();
  if (error) {
    formMessage.classList.add('error');
    formMessage.textContent = error;
    return;
  }

  setFormState(true);

  const formData = new FormData(bookingForm);
  const payload = Object.fromEntries(formData.entries());

  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: encodeForm(payload),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok.');
    }

    bookingForm.reset();
    toggleDetailedFields(false);
  updateSubmitAvailability();

    formMessage.classList.add('success');
    formMessage.textContent = t('message.success', lang);
  } catch (submitError) {
    console.error(submitError);
    formMessage.classList.add('error');
    formMessage.textContent = t('message.error', lang);
  } finally {
    setFormState(false);
  }
};

const renderReviews = (reviews) => {
  reviewsList.innerHTML = reviews
    .map(
      (review) => `
      <article class="review-card reveal visible">
        <h3>${review.author}</h3>
        <p class="rating" aria-label="${review.rating} out of 5 stars">${'★'.repeat(Math.round(review.rating))}</p>
        <p>${review.text}</p>
      </article>
    `
    )
    .join('');
};

const fallbackReviews = (lang) => [
  { author: 'Daniel K.', rating: 5, text: t('reviews.fallback1', lang) },
  { author: 'Michael R.', rating: 5, text: t('reviews.fallback2', lang) },
  { author: 'Alex T.', rating: 5, text: t('reviews.fallback3', lang) },
];

const loadGoogleReviews = async () => {
  const lang = document.documentElement.lang || 'en';

  if (!GOOGLE_REVIEWS_API_KEY) {
    renderReviews(fallbackReviews(lang));
    return;
  }

  const endpoint = `https://places.googleapis.com/v1/places/${GOOGLE_PLACE_ID}?languageCode=${lang}`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        'X-Goog-Api-Key': GOOGLE_REVIEWS_API_KEY,
        'X-Goog-FieldMask': 'displayName,rating,userRatingCount,reviews',
      },
    });

    if (!response.ok) {
      throw new Error('Cannot fetch Google reviews.');
    }

    const payload = await response.json();
    const rawReviews = payload.reviews || [];

    if (!rawReviews.length) {
      renderReviews(fallbackReviews(lang));
      return;
    }

    const mapped = rawReviews.slice(0, 5).map((item) => ({
      author: item.authorAttribution?.displayName || 'Google User',
      rating: Number(item.rating) || 5,
      text: item.text?.text || '',
    }));

    renderReviews(mapped);
  } catch (error) {
    console.error(error);
    renderReviews(fallbackReviews(lang));
  }
};

const initReveals = () => {
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealElements.forEach((element) => observer.observe(element));
};

const initLightbox = () => {
  const closeLightbox = () => {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const fullImage = item.dataset.full;
      const image = item.querySelector('img');
      lightboxImage.src = fullImage;
      lightboxImage.alt = image ? image.alt : 'Portfolio image';
      lightbox.classList.add('show');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('show')) {
      closeLightbox();
    }
  });
};

const initParallax = () => {
  let ticking = false;

  const onScroll = () => {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(() => {
      const offset = Math.min(window.scrollY * 0.1, 42);
      heroBg.style.transform = `scale(1.06) translateY(${offset}px)`;
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
};

const initSmoothCloseOnNavigate = () => {
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
};

const initMobileBookCta = () => {
  if (!mobileBookCta || !servicesSection) {
    return;
  }

  let ticking = false;
  const mobileQuery = window.matchMedia('(max-width: 739px)');

  const updateVisibility = () => {
    if (!mobileQuery.matches) {
      mobileBookCta.classList.remove('is-visible');
      return;
    }

    const triggerPoint = servicesSection.offsetTop + servicesSection.offsetHeight * 0.72;
    const scrolledPastTrigger = window.scrollY + window.innerHeight >= triggerPoint;
    const nearBooking = bookingSection
      ? bookingSection.getBoundingClientRect().top <= window.innerHeight * 0.65
      : false;

    mobileBookCta.classList.toggle('is-visible', scrolledPastTrigger && !nearBooking);
  };

  const onScroll = () => {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(() => {
      updateVisibility();
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateVisibility);
  mobileQuery.addEventListener('change', updateVisibility);
  updateVisibility();
};

initTheme();
initLanguage();
initReveals();
initLightbox();
initParallax();
initSmoothCloseOnNavigate();
initMobileBookCta();
loadGoogleReviews();
updateSubmitAvailability();

yearNode.textContent = String(new Date().getFullYear());

menuToggle.addEventListener('click', toggleMenu);
themeToggle.addEventListener('click', () => {
  const activeTheme = root.getAttribute('data-theme');
  setTheme(activeTheme === 'dark' ? 'light' : 'dark');
});

langButtons.forEach((button) => {
  button.addEventListener('click', async () => {
    const lang = button.dataset.lang;
    setLanguage(lang);
    await loadGoogleReviews();
  });
});

phoneInput.addEventListener('input', (event) => {
  event.target.value = applyPhoneMask(event.target.value);
});

quickBookingInput.addEventListener('change', (event) => {
  toggleDetailedFields(event.target.checked);
});

consentInput.addEventListener('change', updateSubmitAvailability);

bookingForm.addEventListener('submit', handleFormSubmit);

toggleDetailedFields(false);

window.addEventListener('resize', () => {
  if (window.innerWidth >= 740) {
    closeMenu();
  }
});
