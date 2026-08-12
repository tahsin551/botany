document.addEventListener('DOMContentLoaded', () => {
  // APK button click handler
  const apkBtn = document.getElementById('apk-btn');
  const apkMsg = document.getElementById('apk-msg');

  apkBtn.addEventListener('click', (e) => {
    // If href is still '#', show message instead of navigating
    if (apkBtn.getAttribute('href') === '#') {
      e.preventDefault();
      apkMsg.classList.remove('hidden');
      setTimeout(() => apkMsg.classList.add('hidden'), 4000);
    }
  });

  // Word count listener
  const reportBody = document.getElementById('report-body');
  if (reportBody) {
    reportBody.addEventListener('input', updateWordCount);
  }
});

function openWebEditor() {
  const editorSection = document.getElementById('editor-section');
  if (editorSection) {
    editorSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      document.getElementById('report-title').focus();
    }, 600);
  }
}

function insertTemplate() {
  const title = document.getElementById('report-title');
  const body = document.getElementById('report-body');
  const today = new Date().toLocaleDateString('en-GB');

  title.value = 'Botanical Field Tour Report — Kaptai Lake, Rangamati';
  body.value = `Date: ${today}
Location: Kaptai Lake, Rangamati Hill District
Objective: Survey of littoral vegetation and aquatic macrophytes.

Observations:
- Hydrilla verticillata dominant in shallow bays.
- Eichhornia crassipes forming dense mats near inlets.
- Shoreline colonised by Typha angustifolia and Phragmites karka.

Specimens Collected:
1. Hydrilla verticillata (Hydrocharitaceae)
2. Eichhornia crassipes (Pontederiaceae)
3. Typha angustifolia (Typhaceae)

Remarks:
Water level fluctuations appear to influence zonation. Recommend follow-up during monsoon season.`;

  updateWordCount();
}

function clearEditor() {
  document.getElementById('report-title').value = '';
  document.getElementById('report-body').value = '';
  updateWordCount();
}

function saveReport() {
  const title = document.getElementById('report-title').value.trim();
  const body = document.getElementById('report-body').value.trim();
  const msg = document.getElementById('save-msg');

  if (!title && !body) {
    msg.textContent = 'Nothing to save — write something first!';
    msg.classList.remove('hidden');
    setTimeout(() => msg.classList.add('hidden'), 2500);
    return;
  }

  // Save to localStorage
  const draft = {
    title: title,
    body: body,
    savedAt: new Date().toISOString()
  };
  localStorage.setItem('cuTourReportDraft', JSON.stringify(draft));

  msg.textContent = 'Draft saved locally!';
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 2500);
}

function updateWordCount() {
  const text = document.getElementById('report-body').value;
  const count = text.trim() ? text.trim().split(/\s+/).length : 0;
  document.getElementById('word-count').textContent = count + ' words';
}

// Load draft on page load
window.addEventListener('load', () => {
  const saved = localStorage.getItem('cuTourReportDraft');
  if (saved) {
    try {
      const draft = JSON.parse(saved);
      if (draft.title) document.getElementById('report-title').value = draft.title;
      if (draft.body) document.getElementById('report-body').value = draft.body;
      updateWordCount();
    } catch (e) {
      console.error('Failed to load draft', e);
    }
  }
});
