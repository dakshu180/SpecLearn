const languageData = {
  en: {
    nav_dashboard: "Dashboard",
    nav_assignments: "Assignments",
    nav_scholarship: "Scholarship",
    nav_community: "Community",
    nav_attendance: "Attendance",
    btn_logout: "Logout",
    label_language: "Language:",
    welcome_message: "Welcome, Student!",
    dashboard_intro: "Here is a summary of your current progress and upcoming tasks."
  },
  hi: {
    nav_dashboard: "डैशबोर्ड",
    nav_assignments: "असाइनमेंट्स",
    nav_scholarship: "छात्रवृत्ति",
    nav_community: "समुदाय",
    nav_attendance: "उपस्थिति",
    btn_logout: "लॉगआउट",
    label_language: "भाषा:",
    welcome_message: "स्वागत है, छात्र!",
    dashboard_intro: "यहाँ आपकी वर्तमान प्रगति और आगामी कार्यों का सारांश है।"
  }
};

const select = document.getElementById('langSelect');
const savedLang = localStorage.getItem('userLang') || 'en';
select.value = savedLang;
applyLanguage(savedLang);

select.addEventListener('change', () => {
  const lang = select.value;
  localStorage.setItem('userLang', lang);
  applyLanguage(lang);
});

function applyLanguage(lang) {
  const elements = document.querySelectorAll('[data-key]');
  elements.forEach(el => {
    const key = el.getAttribute('data-key');
    if (languageData[lang] && languageData[lang][key]) {
      el.textContent = languageData[lang][key];
    }
  });
}

