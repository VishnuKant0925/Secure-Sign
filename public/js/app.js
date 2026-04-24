/* ── SecureSign Frontend — Fixed File Upload ── */

// ── Tab Navigation ────────────────────────────────────────────────────────────
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

// ── Toggle Text / File ────────────────────────────────────────────────────────
document.querySelectorAll('.toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.dataset.panel;
    const mode  = btn.dataset.mode;
    document.querySelectorAll(`[data-panel="${panel}"].toggle-btn`).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const textArea = document.getElementById(panel + 'Text');
    const fileDrop = document.getElementById(panel + 'FileDrop');
    if (mode === 'text') {
      textArea?.classList.remove('hidden');
      fileDrop?.classList.add('hidden');
    } else {
      textArea?.classList.add('hidden');
      fileDrop?.classList.remove('hidden');
    }
  });
});

// ── Toast ─────────────────────────────────────────────────────────────────────
function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.borderColor = type === 'error' ? 'var(--danger)' : type === 'success' ? 'var(--success)' : 'var(--accent)';
  t.style.color       = type === 'error' ? 'var(--danger)' : type === 'success' ? 'var(--success)' : 'var(--accent)';
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3000);
}

// ── Format file size ──────────────────────────────────────────────────────────
function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1048576).toFixed(2) + ' MB';
}

// ── Show selected file badge inside the drop zone ─────────────────────────────
function showSelectedFile(panelId, file) {
  const drop  = document.getElementById(panelId + 'FileDrop');
  const label = document.getElementById(panelId + 'FileLabel');
  if (!drop || !label) return;
  drop.classList.add('file-selected');
  label.innerHTML = `
    <span style="font-size:2rem">✅</span>
    <span class="file-selected-name">📄 ${file.name}</span>
    <span class="file-selected-size">${formatSize(file.size)} · ${file.type || 'unknown type'}</span>
    <button class="file-clear-btn" onclick="clearFile('${panelId}', event)">✕ Remove file</button>
  `;
  showToast('File loaded: ' + file.name, 'success');
}

// ── Clear selected file ───────────────────────────────────────────────────────
function clearFile(panelId, e) {
  e.stopPropagation();
  const drop      = document.getElementById(panelId + 'FileDrop');
  const label     = document.getElementById(panelId + 'FileLabel');
  const fileInput = document.getElementById(panelId + 'File');
  if (!drop || !label) return;
  drop.classList.remove('file-selected');
  drop.style.borderColor = '';
  drop.style.background  = '';
  label.innerHTML = `
    <span class="drop-icon">📄</span>
    <span>Click here to browse &amp; select file</span>
    <span class="file-types">PDF, Word, Excel, TXT, Images supported</span>
  `;
  if (fileInput) fileInput.value = '';
}

// ── Wire up file inputs (click + drag-and-drop) ───────────────────────────────
['sign', 'verify', 'hash'].forEach(panelId => {
  const fileInput = document.getElementById(panelId + 'File');
  const fileDrop  = document.getElementById(panelId + 'FileDrop');
  if (!fileInput || !fileDrop) return;

  // File chosen via file dialog
  fileInput.addEventListener('change', () => {
    if (fileInput.files[0]) showSelectedFile(panelId, fileInput.files[0]);
  });

  // Drag over highlight
  fileDrop.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileDrop.style.borderColor = 'var(--accent)';
    fileDrop.style.background  = 'rgba(0,220,180,0.08)';
  });

  fileDrop.addEventListener('dragleave', () => {
    if (!fileDrop.classList.contains('file-selected')) {
      fileDrop.style.borderColor = '';
      fileDrop.style.background  = '';
    }
  });

  // Drop file onto zone
  fileDrop.addEventListener('drop', (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;
    // Inject dropped file into the hidden input
    try {
      const dt = new DataTransfer();
      dt.items.add(file);
      fileInput.files = dt.files;
    } catch (_) {}
    showSelectedFile(panelId, file);
  });
});

// ── Copy buttons ──────────────────────────────────────────────────────────────
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const id   = btn.dataset.target;
    const elId = btn.dataset.targetEl;
    const text = id
      ? document.getElementById(id)?.value
      : document.getElementById(elId)?.textContent;
    if (!text?.trim()) { showToast('Nothing to copy', 'error'); return; }
    navigator.clipboard.writeText(text.trim()).then(() => showToast('Copied!', 'success'));
  });
});

// ── Build hash grid HTML ──────────────────────────────────────────────────────
function buildHashGrid(hashes) {
  const labels = { md5: 'MD5', sha1: 'SHA-1', sha256: 'SHA-256', sha512: 'SHA-512' };
  return Object.entries(hashes).map(([k, v]) => `
    <div class="hash-item">
      <div class="hash-item-label ${k}">${labels[k] || k}</div>
      <div class="hash-item-value">${v}</div>
    </div>
  `).join('');
}

// ── Get input data for a panel ────────────────────────────────────────────────
async function getFormData(panel) {
  const mode = document.querySelector(`[data-panel="${panel}"].toggle-btn.active`)?.dataset.mode || 'text';
  if (mode === 'file') {
    const fileInput = document.getElementById(panel + 'File');
    if (!fileInput || !fileInput.files[0]) {
      showToast('No file selected — click the box above to choose a file', 'error');
      return null;
    }
    return { type: 'file', file: fileInput.files[0] };
  } else {
    const text = document.getElementById(panel + 'Text')?.value.trim();
    if (!text) { showToast('Please enter some text first', 'error'); return null; }
    return { type: 'text', text };
  }
}

// ── Button loading state ──────────────────────────────────────────────────────
function setLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled      = loading;
  btn.style.opacity = loading ? '0.6' : '1';
  if (loading) { btn.dataset.orig = btn.innerHTML; btn.innerHTML = '<span class="btn-icon">⏳</span> Processing…'; }
  else if (btn.dataset.orig) btn.innerHTML = btn.dataset.orig;
}

// ── KEY GENERATION ────────────────────────────────────────────────────────────
document.getElementById('generateKeysBtn').addEventListener('click', async () => {
  const spinner = document.getElementById('keySpinner');
  const output  = document.getElementById('keysOutput');
  spinner.classList.remove('hidden');
  output.classList.add('hidden');
  try {
    const res  = await fetch('/api/generate-keys');
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    document.getElementById('privateKeyOut').value = data.privateKey;
    document.getElementById('publicKeyOut').value  = data.publicKey;
    output.classList.remove('hidden');
    showToast('RSA-2048 key pair generated!', 'success');
  } catch (e) {
    showToast('Error: ' + e.message, 'error');
  } finally {
    spinner.classList.add('hidden');
  }
});

document.getElementById('downloadPrivate').addEventListener('click', () => {
  const val = document.getElementById('privateKeyOut').value;
  if (!val) { showToast('Generate keys first', 'error'); return; }
  downloadText(val, 'private_key.pem');
});
document.getElementById('downloadPublic').addEventListener('click', () => {
  const val = document.getElementById('publicKeyOut').value;
  if (!val) { showToast('Generate keys first', 'error'); return; }
  downloadText(val, 'public_key.pem');
});

function downloadText(content, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
  a.download = filename; a.click();
  URL.revokeObjectURL(a.href);
}

// ── SIGN ──────────────────────────────────────────────────────────────────────
document.getElementById('signBtn').addEventListener('click', async () => {
  const input = await getFormData('sign');
  if (!input) return;
  const privateKey = document.getElementById('signPrivateKey').value.trim();
  if (!privateKey) { showToast('Please paste your private key', 'error'); return; }

  setLoading('signBtn', true);
  const formData = new FormData();
  formData.append('privateKey', privateKey);
  if (input.type === 'file') formData.append('file', input.file);
  else formData.append('text', input.text);

  try {
    const res  = await fetch('/api/sign', { method: 'POST', body: formData });
    const data = await res.json();
    if (data.error) throw new Error(data.error);

    document.getElementById('signatureOut').textContent = data.signature;
    document.getElementById('signHashGrid').innerHTML   = buildHashGrid(data.hashes);

    const inputLabel = input.type === 'file'
      ? `File: <strong>${input.file.name}</strong> (${formatSize(input.file.size)})`
      : `Text input (${input.text.length} chars)`;

    document.querySelector('#signResult .result-header').innerHTML = `
      <span class="result-badge success">✔ Document Signed Successfully</span>
      <p style="margin-top:0.5rem;font-size:0.8rem;color:var(--text-dim)">Signed: ${inputLabel}</p>
    `;
    document.getElementById('signResult').classList.remove('hidden');
    showToast('Document signed!', 'success');
  } catch (e) {
    showToast('Signing failed: ' + e.message, 'error');
  } finally {
    setLoading('signBtn', false);
  }
});

// ── VERIFY ────────────────────────────────────────────────────────────────────
document.getElementById('verifyBtn').addEventListener('click', async () => {
  const input = await getFormData('verify');
  if (!input) return;
  const publicKey = document.getElementById('verifyPublicKey').value.trim();
  const signature = document.getElementById('verifySignature').value.trim();
  if (!publicKey) { showToast('Please paste the public key', 'error'); return; }
  if (!signature) { showToast('Please paste the signature', 'error'); return; }

  setLoading('verifyBtn', true);
  const formData = new FormData();
  formData.append('publicKey', publicKey);
  formData.append('signature', signature);
  if (input.type === 'file') formData.append('file', input.file);
  else formData.append('text', input.text);

  try {
    const res  = await fetch('/api/verify', { method: 'POST', body: formData });
    const data = await res.json();
    if (data.error) throw new Error(data.error);

    const badge  = document.getElementById('verifyBadge');
    const tamper = document.getElementById('tamperNote');
    const inputLabel = input.type === 'file'
      ? `File: <strong>${input.file.name}</strong> (${formatSize(input.file.size)})`
      : `Text input`;

    if (data.valid) {
      badge.innerHTML = `
        <span class="result-badge success">✔ Signature VALID — Document is authentic &amp; untampered</span>
        <p style="margin-top:0.5rem;font-size:0.8rem;color:var(--text-dim)">Verified: ${inputLabel}</p>`;
      tamper.classList.add('hidden');
      showToast('Signature is valid! ✔', 'success');
    } else {
      badge.innerHTML = `
        <span class="result-badge danger">✘ Signature INVALID — Document may have been tampered</span>
        <p style="margin-top:0.5rem;font-size:0.8rem;color:var(--text-dim)">Checked: ${inputLabel}</p>`;
      tamper.classList.remove('hidden');
      showToast('Signature is INVALID! ✘', 'error');
    }
    document.getElementById('verifyHashGrid').innerHTML = buildHashGrid(data.hashes);
    document.getElementById('verifyResult').classList.remove('hidden');
  } catch (e) {
    showToast('Verification failed: ' + e.message, 'error');
  } finally {
    setLoading('verifyBtn', false);
  }
});

// ── HASH EXPLORER ─────────────────────────────────────────────────────────────
document.getElementById('hashBtn').addEventListener('click', async () => {
  const input = await getFormData('hash');
  if (!input) return;

  setLoading('hashBtn', true);
  const formData = new FormData();
  if (input.type === 'file') formData.append('file', input.file);
  else formData.append('text', input.text);

  try {
    const res  = await fetch('/api/hash', { method: 'POST', body: formData });
    const data = await res.json();
    if (data.error) throw new Error(data.error);

    const grid  = document.getElementById('hashResult');
    const label = input.type === 'file'
      ? `<p style="font-size:0.8rem;color:var(--text-dim);margin-bottom:0.75rem">
           Hashes for: <strong style="color:var(--accent)">${input.file.name}</strong>
           &nbsp;·&nbsp; ${formatSize(input.file.size)}
         </p>`
      : '';
    grid.innerHTML = label + buildHashGrid(data);
    grid.classList.remove('hidden');
    showToast('Hashes computed!', 'success');
  } catch (e) {
    showToast('Error: ' + e.message, 'error');
  } finally {
    setLoading('hashBtn', false);
  }
});

// ── Live hash while typing ─────────────────────────────────────────────────────
let hashDebounce;
document.getElementById('hashText').addEventListener('input', (e) => {
  clearTimeout(hashDebounce);
  hashDebounce = setTimeout(async () => {
    const text = e.target.value.trim();
    if (!text) return;
    const fd = new FormData(); fd.append('text', text);
    try {
      const res  = await fetch('/api/hash', { method: 'POST', body: fd });
      const data = await res.json();
      const grid = document.getElementById('hashResult');
      grid.innerHTML = buildHashGrid(data);
      grid.classList.remove('hidden');
    } catch (_) {}
  }, 400);
});
