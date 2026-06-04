// ============================================
// SKILL-TRACKER.JS
// Day 3 - JavaScript DOM Manipulation
// ============================================

// ── VARIABLE — ambil elemen dari DOM ────────
const form               = document.getElementById('skillForm');
const skillNameInput     = document.getElementById('skillName');
const skillLevelInput    = document.getElementById('skillLevel');
const skillCategoryInput = document.getElementById('skillCategory');
const skillList          = document.getElementById('skillList');
const emptyState         = document.getElementById('emptyState');
const skillCount         = document.getElementById('skillCount');

let skills = []; // Array untuk menyimpan semua skill

// ── FUNCTION: Format tanggal ─────────────────
function getToday() {
  const d = new Date();
  return d.toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
}

// ── FUNCTION: Update counter ─────────────────
function updateCount() {
  const n = skills.length;
  skillCount.textContent = n + (n === 1 ? ' skill' : ' skills');
}

// ── FUNCTION: Render semua skill ke DOM ───────
function renderSkills() {
  skillList.innerHTML = '';

  // Looping semua skill di array
  for (let i = 0; i < skills.length; i++) {
    const skill = skills[i];

    const li = document.createElement('li');
    li.classList.add('skill-item');

    li.innerHTML =
      '<div class="skill-item-left">' +
        '<div class="skill-icon">' +
          '<i class="fa-solid ' + skill.category + '"></i>' +
        '</div>' +
        '<div>' +
          '<div class="skill-name">' + skill.name + '</div>' +
          '<div class="skill-date">Ditambahkan ' + skill.date + '</div>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:4px;">' +
        '<span class="level-badge level-' + skill.level + '">' + skill.level + '</span>' +
        '<button class="btn-delete" onclick="deleteSkill(' + i + ')" aria-label="Hapus">' +
          '<i class="fa-solid fa-xmark"></i>' +
        '</button>' +
      '</div>';

    skillList.appendChild(li);
  }

  emptyState.style.display = skills.length === 0 ? 'block' : 'none';
  updateCount();
}

// ── FUNCTION: Hapus skill ─────────────────────
function deleteSkill(index) {
  skills.splice(index, 1);
  renderSkills();
}

// ── EVENT: Submit form ────────────────────────
form.addEventListener('submit', function(event) {
  event.preventDefault(); // cegah halaman refresh

  // Simpan value input ke variable
  const name     = skillNameInput.value.trim();
  const level    = skillLevelInput.value;
  const category = skillCategoryInput.value;

  if (name === '') return;

  // Buat object skill baru
  const newSkill = {
    name:     name,
    level:    level,
    category: category,
    date:     getToday()
  };

  skills.push(newSkill);
  renderSkills();

  // Kosongkan input setelah submit
  skillNameInput.value     = '';
  skillLevelInput.value    = 'beginner';
  skillCategoryInput.value = 'fa-code';
  skillNameInput.focus();
});

// ── Scroll Reveal footer ──────────────────────
const footer = document.getElementById('footer');
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      footer.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
observer.observe(footer);

// ── Pre-load skill dari Day 1 & 2 ────────────
const preloaded = [
  { name: 'HTML',       level: 'beginner', category: 'fa-code',    date: getToday() },
  { name: 'CSS',        level: 'beginner', category: 'fa-palette', date: getToday() },
  { name: 'JavaScript', level: 'beginner', category: 'fa-code',    date: getToday() },
  { name: 'Git',        level: 'beginner', category: 'fa-tools',   date: getToday() },
  { name: 'Bootstrap',  level: 'beginner', category: 'fa-code',    date: getToday() },
];

for (let i = 0; i < preloaded.length; i++) {
  skills.push(preloaded[i]);
}

renderSkills();
