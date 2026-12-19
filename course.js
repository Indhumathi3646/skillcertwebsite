/* =====================================================
   COURSE DETAIL PAGE — course.js
   Needs (loaded before this file):
     config.js          -> SITE_CONFIG
     script.js          -> COURSES, HOURS, BADGE_LABEL
     course-details.js  -> COURSE_DETAILS
   Page address: course.html?id=e1
===================================================== */

/* ---------- icons (stroke style) ---------- */
const CD_ICONS = {
  pen:       '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  gear:      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  layers:    '<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  check:     '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  users:     '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  bolt:      '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
  trend:     '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  wrench:    '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7V21h3.3l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
  bot:       '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><path d="M9 14v1M15 14v1"/>',
  book:      '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2Z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7Z"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M12 12v3"/>',
  shield:    '<path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z"/>',
  building:  '<rect x="5" y="2" width="14" height="20" rx="1"/><path d="M9 6h2M13 6h2M9 10h2M13 10h2M9 14h2M13 14h2M10 22v-4h4v4"/>',
  monitor:   '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  cap:       '<path d="m22 9-10-5L2 9l10 5 10-5Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
  chip:      '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  brain:     '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M8 7c2 0 4 1 4 3M16 7c-2 0-4 1-4 3M8 17c2 0 4-1 4-3M16 17c-2 0-4-1-4-3"/>',
  send:      '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
  phone:     '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  pin:       '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  plane:     '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  code:      '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  network:   '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/>',
  pentool:   '<path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
  target:    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  camera:    '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/>',
  plug:      '<path d="M12 22v-5"/><path d="M9 8V2M15 8V2"/><path d="M18 8v5a6 6 0 0 1-12 0V8Z"/>',
  bulb:      '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/>',
  cloud:     '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10Z"/>',
  calendar:  '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  chart:     '<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/>',
  flask:     '<path d="M9 2h6M10 2v6L4 19a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 19l-6-11V2"/>',
  battery:   '<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2M6 11v2M10 11v2"/>'
};

function cdIcon(name) {
  const p = CD_ICONS[name] || CD_ICONS.check;
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
         'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
}

/* Items in course-details.js can be plain text; the icon is picked from the words */
const ICON_RULES = [
  [/student|graduate|aspirant|diploma|fresher|hobbyist/i,                       'cap'],
  [/drone|uav|flight|aero|airframe|aircraft/i,                                  'plane'],
  [/\bev\b|electric vehicle|battery|charging|powertrain|propulsion|motor/i,     'battery'],
  [/program|script|code|mavlink|dronekit|macro|dynamo|visual scripting/i,       'code'],
  [/simulat|\bfea\b|cfd|ansys|meshing|validation|verification|dfmea|failure/i,  'flask'],
  [/schedul|baseline|critical path|timeline|planning|planner/i,                 'calendar'],
  [/cost|budget|portfolio|report|dashboard|earned value|progress|\broi\b/i,     'chart'],
  [/render|visuali|walkthrough|lighting|camera|animation|photoreal|texture/i,   'camera'],
  [/cloud|collaborat|worksharing|\bcde\b/i,                                     'cloud'],
  [/clash|coordinat|\bbim\b|lifecycle|digital twin/i,                           'layers'],
  [/structur|steel|concrete|rcc|foundation|beam|building|construction|architect|civil|site/i, 'building'],
  [/standard|compliance|governance|quality|safety|regulation|risk/i,            'shield'],
  [/electric|circuit|panel|wiring|\bplc\b|schematic|power/i,                    'bolt'],
  [/assembl|mechanical|manufactur|sheet metal|weld|fabricat|maintenance|tooling|fixture/i, 'wrench'],
  [/\bai\b|intelligent|smart|generative|optimi[sz]/i,                           'brain'],
  [/draft|\bcad\b|sketch|drawing|design|model/i,                                'pen'],
  [/project|capstone|deliver|team|lead|stakeholder/i,                           'briefcase']
];

function pickIcon(text, i, fallback) {
  for (const [re, name] of ICON_RULES) {
    if (re.test(text)) return name;
  }
  return fallback[i % fallback.length];
}

const FB_WHY    = ['pen', 'gear', 'layers', 'check', 'users', 'bolt', 'trend', 'shield'];
const FB_SKILL  = ['check'];
const FB_CAREER = ['monitor', 'layers', 'gear', 'building', 'brain', 'briefcase'];
const FB_ENROLL = ['cap', 'pen', 'monitor', 'wrench', 'chip', 'briefcase', 'bulb'];

/* string -> {icon, text};  {icon, text} stays as is */
function norm(item, i, fallback) {
  if (typeof item === 'string') {
    return { icon: pickIcon(item, i, fallback), text: item };
  }
  return { icon: item.icon || fallback[i % fallback.length], text: item.text };
}

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const stagger = i => Math.min(i * 70, 450);

function esc(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

function hide(id) {
  const el = $(id);
  if (el) el.hidden = true;
}

function telHref() {
  return 'tel:+' + SITE_CONFIG.whatsapp;
}

/* ---------- build page ---------- */
function initCoursePage() {

  const id = new URLSearchParams(window.location.search).get('id');
  const course = COURSES.find(c => c.id === id);

  /* contact info works even when the course is missing */
  $('cdPhoneLink').textContent = SITE_CONFIG.phoneDisplay;
  $('cdPhoneLink').href = telHref();
  $('cdLocation').textContent = SITE_CONFIG.location;
  $('cdCallBtn').href = telHref();
  $('cdCallBtn').textContent = 'Call ' + SITE_CONFIG.phoneDisplay;

  if (!course) {
    document.querySelector('.cd-hero').hidden = true;
    document.querySelector('.cd-layout').hidden = true;
    document.querySelector('.cd-closing').hidden = true;
    document.querySelector('.cd-fab').hidden = true;
    $('cdNotFound').hidden = false;
    return;
  }

  const hrs = HOURS[course.category];
  const det = (typeof COURSE_DETAILS !== 'undefined' && COURSE_DETAILS[course.id]) || {};
  const levelName = BADGE_LABEL[course.category];

  document.title = course.title + ' | SkillCert Global';

  /* ---- hero ---- */
  $('cdCrumb').textContent = levelName;
  $('cdBadge').textContent = levelName;
  $('cdTitle').textContent = course.title;
  $('cdHeroDesc').textContent = course.desc || (det.overview ? det.overview[0] : '');

  $('cdWaBtn').href =
    'https://wa.me/' + SITE_CONFIG.whatsapp + '?text=' +
    encodeURIComponent('Hi SkillCert Global, I want to know more about: ' + course.title);

  $('cdHeroTools').innerHTML = course.tools.length
    ? 'TOOLS &nbsp;' + course.tools.map(t => '<b>' + esc(t) + '</b>').join(' &nbsp;·&nbsp; ')
    : '';

  /* ---- snapshot (hours + theory/practical bar) ---- */
  const total = parseInt(hrs.duration, 10);
  const th = parseInt(hrs.theory, 10);
  const pr = parseInt(hrs.practical, 10);

  $('cdDuration').textContent = isNaN(total) ? hrs.duration : total;
  $('cdTheory').textContent = hrs.theory;
  $('cdPractical').textContent = hrs.practical;

  const mods = det.modules ? det.modules.length : 0;
  $('cdLevelNote').textContent = mods
    ? mods + ' courses + capstone projects in one structured track.'
    : 'Focused, tool-based specialist program with hands-on practice.';

  if (!isNaN(th) && !isNaN(pr) && th + pr > 0) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $('cdBarTheory').style.width = (th / (th + pr) * 100) + '%';
      $('cdBarPractical').style.width = (pr / (th + pr) * 100) + '%';
    }));
  }

  /* ---- overview ---- */
  const overview = det.overview || [course.desc];
  $('cdOverview').innerHTML = overview.map(p => '<p>' + esc(p) + '</p>').join('');

  if (course.tools.length) {
    $('cdTools').innerHTML = course.tools.map(t => '<li>' + esc(t) + '</li>').join('');
    $('cdToolsRow').hidden = false;
  }

  /* ---- why this course ---- */
  if (det.why && det.why.length) {
    $('cdWhy').innerHTML = det.why.map((w, i) => {
      const it = norm(w, i, FB_WHY);
      return '<li data-aos="fade-up" data-aos-delay="' + stagger(i % 2) + '">' +
             '<span class="cd-ico">' + cdIcon(it.icon) + '</span><span>' + esc(it.text) + '</span></li>';
    }).join('');
  } else {
    hide('why');
  }

  /* ---- key topics: module cards or numbered list ---- */
  if (det.modules && det.modules.length) {

    $('cdTopics').hidden = true;

    const sub = $('cdTopicsSub');
    sub.textContent = 'Structured across ' + det.modules.length +
      ' courses and capstone projects for complete mastery.';
    sub.hidden = false;

    const box = $('cdModules');
    box.hidden = false;
    box.innerHTML = det.modules.map((m, i) =>
      '<article class="cd-module" data-aos="fade-up" data-aos-delay="' + ((i % 2) * 120) + '">' +
        '<header><b>' + String(i + 1).padStart(2, '0') + '</b><h3>' + esc(m.title) + '</h3></header>' +
        '<ul>' + m.points.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>' +
      '</article>'
    ).join('');

  } else {

    const topics = det.topics || course.skills.concat(course.tools);
    $('cdTopics').innerHTML = topics.map((t, i) =>
      '<li data-aos="fade-up" data-aos-delay="' + ((i % 2) * 90) + '"><b>' +
      String(i + 1).padStart(2, '0') + '</b><span>' + esc(t) + '</span></li>'
    ).join('');
  }

  /* ---- skills you will master ---- */
  const master = det.master || course.skills;
  $('cdMaster').innerHTML = master.map((m, i) => {
    const it = norm(m, i, FB_SKILL);
    return '<li data-aos="zoom-in" data-aos-delay="' + stagger(i) + '">' +
           '<span>' + cdIcon('check') + '</span><span>' + esc(it.text) + '</span></li>';
  }).join('');

  /* ---- career outcomes + who should enroll ---- */
  fillList('cdCareers', 'blkCareers', det.careers, FB_CAREER, 'fade-right');
  fillList('cdEnroll',  'blkEnroll',  det.enroll,  FB_ENROLL, 'fade-left');
  if (!det.careers && !det.enroll) hide('careers');

  /* ---- static icons in the markup ---- */
  document.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = cdIcon(el.dataset.icon);
  });

  initEnquiry(course);

  /* start scroll animations AFTER the content exists */
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 50 });
  }
}

function fillList(listId, blockId, items, fallback, effect) {
  if (!items || !items.length) { hide(blockId); return; }
  $(listId).innerHTML = items.map((x, i) => {
    const it = norm(x, i, fallback);
    return '<li data-aos="' + effect + '" data-aos-delay="' + stagger(i) + '">' +
           '<span>' + cdIcon(it.icon) + '</span><span>' + esc(it.text) + '</span></li>';
  }).join('');
}

/* ---------- enquiry form -> EMAIL + WhatsApp ---------- */
function initEnquiry(course) {

  const form = $('enquiryForm');
  const msg  = $('formMsg');
  const btn  = form.querySelector('.cd-send');

  $('fCourse').value = course.title;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const name  = $('fName').value.trim();
    const phone = $('fPhone').value.trim();
    const email = $('fEmail').value.trim();

    msg.className = 'cd-form-msg';
    msg.textContent = '';

    if (!name || !/^[0-9+\-\s]{8,15}$/.test(phone) || !/^\S+@\S+\.\S+$/.test(email)) {
      msg.textContent = 'Please enter a valid name, phone number and email.';
      msg.classList.add('is-error');
      return;
    }

    /* honeypot: bots fill this hidden field, real people never see it */
    if (form.elements.botcheck && form.elements.botcheck.checked) return;

    const waText =
      'Hi SkillCert Global, I would like to enquire about:\n' +
      course.title + '\n\n' +
      'Name: ' + name + '\n' +
      'Phone: ' + phone + '\n' +
      'Email: ' + email;

    const waUrl =
      'https://wa.me/' + SITE_CONFIG.whatsapp + '?text=' + encodeURIComponent(waText);

    /* open the WhatsApp tab NOW (inside the click) so browsers don't block it;
       it is pointed to WhatsApp after the email request finishes */
    const waWindow = window.open('', '_blank');

    btn.disabled = true;
    const btnHTML = btn.innerHTML;
    btn.textContent = 'Sending...';

    /* ---- 1) EMAIL ---- */
    const key = SITE_CONFIG.web3formsKey;
    const emailEnabled = key && !key.startsWith('PASTE_');
    let emailOk = false;

    if (emailEnabled) {
      try {
        const res = await fetch(SITE_CONFIG.web3formsUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            access_key: key,
            subject: 'New enquiry: ' + course.title,
            from_name: 'SkillCert Website',
            course: course.title,
            category: BADGE_LABEL[course.category],
            name: name,
            phone: phone,
            email: email
          })
        });
        const data = await res.json();
        emailOk = !!data.success;
      } catch (err) {
        emailOk = false;
      }
    }

    /* ---- 2) WHATSAPP (always, so an enquiry is never lost) ---- */
    let waOpened = false;
    if (waWindow) {
      waWindow.location.href = waUrl;
      waOpened = true;
    }

    /* ---- message to the user ---- */
    btn.disabled = false;
    btn.innerHTML = btnHTML;
    btn.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = cdIcon(el.dataset.icon); });

    if (emailOk) {
      msg.textContent = 'Thank you! Your enquiry has been sent. Please tap Send in WhatsApp to chat with us.';
      msg.classList.add('is-ok');
    } else if (emailEnabled) {
      msg.textContent = 'We could not send the email. Please send your enquiry on WhatsApp.';
      msg.classList.add('is-error');
    } else {
      msg.textContent = 'Please tap Send in WhatsApp to submit your enquiry.';
      msg.classList.add('is-ok');
    }

    /* popup blocked -> give a link the user can tap */
    if (!waOpened) {
      const a = document.createElement('a');
      a.href = waUrl;
      a.target = '_blank';
      a.rel = 'noopener';
      a.className = 'cd-wa-link';
      a.textContent = 'Open WhatsApp';
      msg.appendChild(document.createElement('br'));
      msg.appendChild(a);
    }

    if (emailOk || !emailEnabled) {
      form.reset();
      $('fCourse').value = course.title;
    }
  });
}

document.addEventListener('DOMContentLoaded', initCoursePage);