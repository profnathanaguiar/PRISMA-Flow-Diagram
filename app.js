/**
 * PRISMA 2020 Flowchart Generator • Version: Mark 4.3 (2026-12-09)
 * Versioning rule: Same day -> Mark 4.1, 4.2, 4.3... | Different days -> Mark 5, Mark 6...
 * Modern Standalone Web App for PRISMA 2020 Flow Diagrams
 * Designed for Nathan - Systematic Review
 * Compliant with Cochrane Handbook (4.6.1), PRISMA 2020 & MECIR (C44)
 */

// GLOBAL APPLICATION STATE (Default initialized with Nathan's Systematic Review data)
const state = {
  options: {
    lang: 'en', // Default English as requested for research
    theme: 'scientific_teal', // 'official', 'classic', 'modern_blue', 'scientific_teal'
    fontFamily: 'system', // 'system', 'poppins', 'inter', 'roboto', 'times', 'merriweather'
    fontSize: 10,
    textColor: '', // Empty = theme default, or hex like '#014E62'
    borderColor: '', // Custom border & arrow color
    boxBgColor: '', // Custom main box fill color
    otherBoxBgColor: '', // Custom other-methods box fill color
    headerDbBg: '', // Custom main header fill color
    headerOtherBg: '', // Custom other-methods header fill color
    stageBadgeBg: '', // Custom side stage badge fill color
    boxRadius: 0,
    borderWidth: 1.0,
    transparentBg: false,
    transparentBoxes: false,
    darkMode: false,
    customCss: '',
    textReplacements: [],
    previous: false,
    other: true,
    dbDetail: true,
    regDetail: false,
    dataExtraction: true, // Separate stage for exclusions during data extraction
    metaAnalysis: false,
    hideZero: true, // Hide fields with n = 0 (e.g. Registers n = 0, unused automation)
    includeNew: false, // Default false: "Studies included", "Identification of studies" (Original review)
    showFootnotes: false // Default false: clean without * or **
  },
  data: {
    previous_studies: 0,
    previous_reports: 0,
    database_results: 3594,
    register_results: 0,
    databases: [
      { name: "PubMed", count: 672 },
      { name: "Embase", count: 636 },
      { name: "Scopus", count: 511 },
      { name: "Web of Science", count: 575 },
      { name: "CENTRAL", count: 1200 }
    ],
    registers: [],
    website_results: 0,
    organisation_results: 0,
    citations_results: 10,
    duplicates: 1086,
    excluded_automatic: 0,
    excluded_other: 0,
    records_screened: 2508,
    records_excluded: 2377,
    screening_reasons: [],
    dbr_sought_reports: 131,
    dbr_notretrieved_reports: 0,
    dbr_assessed: 131,
    dbr_reasons: [
      { reason: "Wrong publication type", count: 22 },
      { reason: "Wrong study design", count: 11 },
      { reason: "Wrong population", count: 25 },
      { reason: "Wrong intervention", count: 2 },
      { reason: "Wrong outcome", count: 17 }
    ],
    dbr_extraction_assessed: 54,
    extraction_reasons: [
      { reason: "Insufficient data*", count: 33 },
      { reason: "Wrong study design", count: 7 },
      { reason: "Wrong population", count: 2 },
      { reason: "Wrong outcome", count: 2 }
    ],
    other_sought_reports: 10,
    other_notretrieved_reports: 0,
    other_assessed: 10,
    other_reasons: [
      { reason: "Insufficient data*", count: 6 },
      { reason: "Wrong study design", count: 1 },
      { reason: "Wrong population", count: 1 },
      { reason: "Wrong outcome", count: 2 }
    ],
    new_studies: 10,
    new_reports: 10,
    total_studies: 10,
    total_reports: 10,
    total_studies_ma: 0,
    total_reports_ma: 0
  }
};

// I18N DICTIONARY FOR TEXTS (ENGLISH & PORTUGUESE)
const i18n = {
  en: {
    stage_ident: "Identification",
    stage_screen: "Screening",
    stage_inc: "Included",
    header_db: "Identification of studies via databases and registers",
    header_db_new: "Identification of new studies via databases and registers",
    header_other: "Identification of studies via other methods",
    header_other_new: "Identification of new studies via other methods",
    header_prev: "Previous studies",
    rec_identified_from: "Records identified from:",
    rec_identified_from_fn: "Records identified from*:",
    databases: "Databases",
    registers: "Registers",
    removed_before_screening: "Records removed before screening:",
    duplicates: "Duplicate records removed",
    auto_excluded: "Records marked as ineligible by automation tools",
    other_removed: "Records removed for other reasons",
    none_removed: "None removed",
    reason_placeholder: "Reason 1",
    records_screened: "Records screened",
    records_excluded: "Records excluded",
    records_excluded_fn: "Records excluded**",
    reports_sought: "Reports sought for retrieval",
    reports_not_retrieved: "Reports not retrieved",
    reports_assessed: "Reports assessed for eligibility",
    reports_excluded: "Reports excluded:",
    reports_extraction_assessed: "Reports included in data extraction",
    reports_extraction_excluded: "Reports excluded during data extraction:",
    websites: "Websites",
    organisations: "Organisations",
    citations: "Citation searching",
    studies_inc: "Studies included in review",
    new_studies_inc: "New studies included in review",
    reports_inc: "Reports of included studies",
    new_reports_inc: "Reports of new included studies",
    prev_studies_inc: "Studies included in previous version of review",
    prev_reports_inc: "Reports of studies included in previous version of review",
    total_studies_inc: "Total studies included in review",
    total_reports_inc: "Total reports of studies included",
    ma_studies_inc: "Studies included in meta-analysis",
    ma_reports_inc: "Reports of studies included in meta-analysis"
  },
  pt: {
    stage_ident: "Identificação",
    stage_screen: "Triagem",
    stage_inc: "Incluídos",
    header_db: "Identificação de estudos via bases de dados e repositórios",
    header_db_new: "Identificação de novos estudos via bases de dados e repositórios",
    header_other: "Identificação de estudos por outros métodos",
    header_other_new: "Identificação de novos estudos por outros métodos",
    header_prev: "Estudos prévios",
    rec_identified_from: "Registros identificados de:",
    rec_identified_from_fn: "Registros identificados de*:",
    rec_identified_from_other: "Registros identificados em:",
    databases: "Bases de dados",
    registers: "Repositórios de registros",
    removed_before_screening: "Registros removidos antes da triagem:",
    duplicates: "Registros duplicados removidos",
    auto_excluded: "Registros marcados como não elegíveis por ferramentas de automação",
    other_removed: "Registros removidos por outros motivos",
    none_removed: "Nenhum removido",
    reason_placeholder: "Motivo 1",
    records_screened: "Registros triados",
    records_excluded: "Registros excluídos",
    records_excluded_fn: "Registros excluídos**",
    reports_sought: "Publicações recuperadas",
    reports_not_retrieved: "Publicações não recuperadas",
    reports_assessed: "Publicações avaliadas para elegibilidade",
    reports_excluded: "Publicações excluídas:",
    reports_extraction_assessed: "Publicações incluídas na extração de dados",
    reports_extraction_excluded: "Publicações excluídas durante a extração de dados:",
    websites: "Sites",
    organisations: "Organizações",
    citations: "Buscas por citações",
    studies_inc: "Estudos incluídos na revisão",
    new_studies_inc: "Novos estudos incluídos na revisão",
    reports_inc: "Publicações dos estudos incluídos",
    new_reports_inc: "Publicações dos novos estudos incluídos",
    prev_studies_inc: "Estudos incluídos em versões anteriores da revisão",
    prev_reports_inc: "Publicações de estudos incluídos em versões anteriores da revisão",
    total_studies_inc: "Total de estudos incluídos na revisão",
    total_reports_inc: "Publicações do total de estudos incluídos",
    ma_studies_inc: "Estudos incluídos na metanálise",
    ma_reports_inc: "Publicações de estudos incluídos na metanálise"
  }
};

// VISUAL THEMES
const themes = {
  official: {
    headerDbBg: "#f5b133", // Official Amber/Goldenrod
    headerDbText: "#000000",
    headerOtherBg: "#dcdcdc", // Official Gainsboro Grey
    headerOtherText: "#000000",
    headerPrevBg: "#e2e8f0",
    headerPrevText: "#000000",
    stageBadgeBg: "#adcbf0", // Official Soft Periwinkle Blue
    stageBadgeText: "#1e293b",
    mainBoxBg: "#ffffff",
    mainBoxBorder: "#000000",
    otherBoxBg: "#dcdcdc",
    otherBoxBorder: "none",
    textColor: "#000000",
    arrowColor: "#000000"
  },
  classic: {
    headerDbBg: "#ffffff",
    headerDbText: "#000000",
    headerOtherBg: "#ffffff",
    headerOtherText: "#000000",
    headerPrevBg: "#ffffff",
    headerPrevText: "#000000",
    stageBadgeBg: "#f1f5f9",
    stageBadgeText: "#334155",
    mainBoxBg: "#ffffff",
    mainBoxBorder: "#000000",
    otherBoxBg: "#f8fafc",
    otherBoxBorder: "#000000",
    textColor: "#000000",
    arrowColor: "#000000"
  },
  modern_blue: {
    headerDbBg: "#3b82f6",
    headerDbText: "#ffffff",
    headerOtherBg: "#64748b",
    headerOtherText: "#ffffff",
    headerPrevBg: "#94a3b8",
    headerPrevText: "#ffffff",
    stageBadgeBg: "#dbeafe",
    stageBadgeText: "#1e40af",
    mainBoxBg: "#ffffff",
    mainBoxBorder: "#2563eb",
    otherBoxBg: "#f1f5f9",
    otherBoxBorder: "#94a3b8",
    textColor: "#0f172a",
    arrowColor: "#1e40af"
  },
  scientific_teal: {
    headerDbBg: "#014e62",
    headerDbText: "#ffffff",
    headerOtherBg: "#00ada0",
    headerOtherText: "#ffffff",
    headerPrevBg: "#e8eaec",
    headerPrevText: "#00202b",
    stageBadgeBg: "#e8eaec",
    stageBadgeText: "#014e62",
    mainBoxBg: "#ffffff",
    mainBoxBorder: "#014e62",
    otherBoxBg: "#e8eaec",
    otherBoxBorder: "#00ada0",
    textColor: "#00202b",
    arrowColor: "#014e62"
  }
};

// PAN & ZOOM AND INTERACTIVE DRAG STATE
let zoomLevel = 1.0;
let panX = 0;
let panY = 0;
let isDragging = false;
let dragMoved = false;
let startDragX = 0;
let startDragY = 0;

// INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  loadSavedState();
  renderFormLists();
  syncUIFromState();
  renderStylePresetsDropdown();
  initPanAndZoom();
  initProjectManagement();
  bindEvents();
  initAiAssistant();
  applyCustomCss();
  renderDiagram();
  renderCharts();

  // Re-render once Google Fonts (e.g. Poppins) finish loading for exact text metrics
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      renderDiagram();
      renderCharts();
    });
  }

  // Fit diagram to viewport initially after DOM render
  setTimeout(() => {
    fitToScreen();
  }, 100);

  // Automatically synchronize with Cloud Storage on startup
  syncFromCloudOnStartup();
}

// =========================================================================
// REAL CLOUD SYNC ENGINE (PRIMARY: GITHUB REPOSITORY API -> prisma-data.json
// WITH HONEST LEGACY FALLBACK)
// Works reliably across file:// (Local) and https://*.github.io (GitHub Pages)
// =========================================================================
const DEFAULT_GH_CONFIG = {
  owner: "profnathanaguiar",
  repo: "PRISMA-Flow-Diagram",
  branch: "main",
  filePath: "prisma-data.json"
};

const CLOUD_KV_BASE = "https://keyvalue.immanuel.co/api/KeyVal";
const CLOUD_APP_KEY = "fbgldz3q";
const BYTEBIN_POST_URL = "https://bytebin.lucko.me/post";
const BYTEBIN_GET_BASE = "https://bytebin.lucko.me/";
const CLOUD_CHUNK_SIZE = 160;

let hasLocalSavedData = false;
let lastLoadedTimestamp = 0;
let cloudSyncTimeout = null;
let isSyncingCloud = false;
let lastKnownGitHubSha = null;

function getGitHubSyncConfig() {
  return {
    owner: (localStorage.getItem("prisma2020_gh_owner") || DEFAULT_GH_CONFIG.owner).trim(),
    repo: (localStorage.getItem("prisma2020_gh_repo") || DEFAULT_GH_CONFIG.repo).trim(),
    branch: (localStorage.getItem("prisma2020_gh_branch") || DEFAULT_GH_CONFIG.branch).trim(),
    filePath: (localStorage.getItem("prisma2020_gh_filepath") || DEFAULT_GH_CONFIG.filePath).trim(),
    token: (localStorage.getItem("prisma2020_gh_token") || "").trim()
  };
}

function saveGitHubSyncConfig(cfg) {
  if (cfg.owner) localStorage.setItem("prisma2020_gh_owner", cfg.owner.trim());
  if (cfg.repo) localStorage.setItem("prisma2020_gh_repo", cfg.repo.trim());
  if (cfg.branch) localStorage.setItem("prisma2020_gh_branch", cfg.branch.trim());
  if (cfg.filePath) localStorage.setItem("prisma2020_gh_filepath", cfg.filePath.trim());
  if (typeof cfg.token === "string") {
    if (cfg.token.trim()) {
      localStorage.setItem("prisma2020_gh_token", cfg.token.trim());
    } else {
      localStorage.removeItem("prisma2020_gh_token");
    }
  }
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToUtf8(b64) {
  const clean = String(b64 || "").replace(/\s+/g, "");
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

async function fetchGitHubStore() {
  const cfg = getGitHubSyncConfig();
  const headers = { "Accept": "application/vnd.github+json" };
  if (cfg.token) {
    headers["Authorization"] = `Bearer ${cfg.token}`;
  }

  // 1. Primary: GitHub Contents API (always returns latest commit immediately, CORS-enabled)
  try {
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${cfg.filePath}?ref=${encodeURIComponent(cfg.branch)}&_t=${Date.now()}`;
    const res = await fetch(apiUrl, { method: "GET", headers, cache: "no-store" });
    if (res.ok) {
      const meta = await res.json();
      if (meta && meta.content) {
        const jsonText = base64ToUtf8(meta.content);
        const parsed = JSON.parse(jsonText);
        lastKnownGitHubSha = meta.sha || null;
        return { store: parsed, sha: meta.sha || null, source: "github-api" };
      }
    } else if (res.status === 404) {
      lastKnownGitHubSha = null;
      return { store: null, sha: null, source: "github-api-404" };
    }
  } catch (e) {
    console.warn("GitHub API fetch warning:", e);
  }

  // 2. Fallback: raw.githubusercontent.com (no 60 req/hr API rate limit)
  try {
    const rawUrl = `https://raw.githubusercontent.com/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/${encodeURIComponent(cfg.branch)}/${cfg.filePath}?_t=${Date.now()}`;
    const rawRes = await fetch(rawUrl, { method: "GET", cache: "no-store" });
    if (rawRes.ok) {
      const parsed = await rawRes.json();
      return { store: parsed, sha: lastKnownGitHubSha, source: "github-raw" };
    }
  } catch (e) {}

  // 3. Fallback: Relative ./prisma-data.json when served over HTTP(S) (e.g. GitHub Pages)
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    try {
      const localRes = await fetch(`./${cfg.filePath}?_t=${Date.now()}`, { cache: "no-store" });
      if (localRes.ok) {
        const parsed = await localRes.json();
        return { store: parsed, sha: lastKnownGitHubSha, source: "pages-file" };
      }
    } catch (e) {
      console.warn("Relative prisma-data.json fetch warning:", e);
    }
  }

  return null;
}

function normalizeGitHubStore(rawStore) {
  if (rawStore && rawStore.projects && typeof rawStore.projects === "object") {
    return {
      version: 2,
      activeProject: rawStore.activeProject || "revisao-nathan",
      updatedAt: rawStore.updatedAt || new Date().toISOString(),
      projects: { ...rawStore.projects }
    };
  }
  if (rawStore && (rawStore.state || (rawStore.options && rawStore.data))) {
    const id = rawStore.id || "revisao-nathan";
    const savedAt = rawStore.savedAt || new Date().toISOString();
    const st = rawStore.state || rawStore;
    return {
      version: 2,
      activeProject: id,
      updatedAt: savedAt,
      projects: {
        [id]: { id, savedAt, state: st }
      }
    };
  }
  return {
    version: 2,
    activeProject: currentActiveProject || "revisao-nathan",
    updatedAt: new Date().toISOString(),
    projects: {}
  };
}

async function pushProjectToGitHub(projId, payload, retryOnConflict = true) {
  const cfg = getGitHubSyncConfig();
  if (!cfg.token) {
    return { ok: false, reason: "no_token", message: "Configure um GitHub Token na aba GitHub Sync para salvar na nuvem." };
  }

  // Fetch latest remote store & SHA so we merge cleanly and never lose other projects
  const remote = await fetchGitHubStore();
  const store = normalizeGitHubStore(remote ? remote.store : null);
  const sha = remote ? remote.sha : lastKnownGitHubSha;

  // Also include any local cloud projects that are newer than remote
  const localProjects = scanAndListLocalProjects().filter(p => p.key.startsWith("prisma2020_cloud_"));
  localProjects.forEach(lp => {
    const existing = store.projects[lp.id];
    const existingTs = existing?.savedAt ? new Date(existing.savedAt).getTime() : 0;
    const localTs = lp.savedAt ? new Date(lp.savedAt).getTime() : 0;
    if (!existing || localTs > existingTs) {
      store.projects[lp.id] = {
        id: lp.id,
        savedAt: lp.savedAt || new Date().toISOString(),
        state: lp.state
      };
    }
  });

  // Always write the project being saved right now (+ saved style presets!)
  store.projects[projId] = payload;
  store.activeProject = projId;
  store.updatedAt = payload.savedAt || new Date().toISOString();
  store.stylePresets = loadStylePresets();

  const contentB64 = utf8ToBase64(JSON.stringify(store, null, 2) + "\n");
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${cfg.filePath}`;
  const body = {
    message: `Update PRISMA diagram data (${projId})`,
    content: contentB64,
    branch: cfg.branch
  };
  if (sha) {
    body.sha = sha;
  }

  try {
    const res = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        "Accept": "application/vnd.github+json",
        "Authorization": `Bearer ${cfg.token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    if (res.ok) {
      const data = await res.json();
      if (data?.content?.sha) {
        lastKnownGitHubSha = data.content.sha;
      }
      return { ok: true, source: "github", commitUrl: data?.commit?.html_url || "" };
    }

    if (res.status === 409 && retryOnConflict) {
      return await pushProjectToGitHub(projId, payload, false);
    }

    let errMsg = `Erro HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      if (errJson?.message) errMsg = `${res.status}: ${errJson.message}`;
    } catch (e) {}
    return { ok: false, reason: "api_error", status: res.status, message: errMsg };
  } catch (err) {
    return { ok: false, reason: "network_error", message: err?.message || "Erro de rede ao conectar ao GitHub." };
  }
}

function updateGitHubModalStatus(type, text) {
  const el = document.getElementById("gh-sync-status");
  if (!el) return;
  el.classList.remove("hidden");
  if (type === "success") {
    el.className = "text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5";
  } else if (type === "error") {
    el.className = "text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2.5";
  } else if (type === "info") {
    el.className = "text-xs font-medium text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg p-2.5";
  } else {
    el.className = "text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-2.5";
  }
  el.innerHTML = text;
}

function sanitizeCloudKey(id) {
  return String(id || "revisao-nathan")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_")
    .slice(0, 32) || "revisao_nathan";
}

// Encode any string into 100% URL-path-safe alphanumeric [A-Za-z0-9_]
function encodeCloudSafe(str) {
  const lz = LZString.compressToEncodedURIComponent(str);
  return lz.replace(/\+/g, "_A").replace(/-/g, "_B").replace(/\$/g, "_C");
}

function decodeCloudSafe(safeStr) {
  if (!safeStr || typeof safeStr !== "string") return null;
  const lz = safeStr.replace(/_A/g, "+").replace(/_B/g, "-").replace(/_C/g, "$");
  return LZString.decompressFromEncodedURIComponent(lz);
}

async function kvGet(key) {
  try {
    const res = await fetch(`${CLOUD_KV_BASE}/GetValue/${CLOUD_APP_KEY}/${key}?_t=${Date.now()}`, {
      method: "GET",
      cache: "no-store"
    });
    if (!res.ok) return null;
    const text = await res.text();
    return text.replace(/^"|"$/g, "").trim() || null;
  } catch (e) {
    return null;
  }
}

async function kvSet(key, val) {
  try {
    const res = await fetch(`${CLOUD_KV_BASE}/UpdateValue/${CLOUD_APP_KEY}/${key}/${val}`, {
      method: "POST",
      body: ""
    });
    return res.ok;
  } catch (e) {
    return false;
  }
}

function updateCloudBadge(status, text) {
  const badge = document.getElementById("save-status");
  if (!badge) return;
  badge.classList.remove("hidden");
  if (status === "syncing") {
    badge.className = "flex items-center text-xs font-medium text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200 transition-all";
    badge.innerHTML = `<i class="fa-solid fa-cloud-arrow-up mr-1.5 animate-bounce text-indigo-500"></i><span>${text || "Sincronizando nuvem..."}</span>`;
  } else if (status === "synced") {
    badge.className = "flex items-center text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 transition-all";
    badge.innerHTML = `<i class="fa-solid fa-cloud mr-1.5 text-emerald-500"></i><span>${text || "Salvo no GitHub"}</span>`;
  } else if (status === "local") {
    badge.className = "flex items-center text-xs font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 transition-all";
    badge.innerHTML = `<i class="fa-solid fa-hard-drive mr-1.5 text-amber-500"></i><span>${text || "Salvo localmente"}</span>`;
  }
}

async function syncProjectToCloud(projId, payload, options = { silent: true }) {
  const cleanId = (projId || currentActiveProject || "revisao-nathan").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-");
  const cfg = getGitHubSyncConfig();

  isSyncingCloud = true;
  updateCloudBadge("syncing", cfg.token ? "Enviando ao GitHub..." : "Sincronizando nuvem...");

  // 1. PRIMARY: Direct GitHub Repository Sync (permanent, reliable, versioned)
  if (cfg.token) {
    const ghRes = await pushProjectToGitHub(cleanId, payload);
    isSyncingCloud = false;
    if (ghRes.ok) {
      updateCloudBadge("synced", "Salvo no GitHub ☁️");
      updateGitHubModalStatus("success", `<i class="fa-solid fa-circle-check mr-1"></i> Projeto <strong>${escapeHtml(cleanId)}</strong> salvo no repositório <strong>${escapeHtml(cfg.owner)}/${escapeHtml(cfg.repo)}</strong> (${new Date().toLocaleTimeString()}).`);
      if (!options.silent) {
        showToast(`☁️ Projeto '${cleanId}' salvo no GitHub (${cfg.filePath})!`);
      }
      return true;
    } else {
      updateCloudBadge("local", "Erro GitHub (salvo local)");
      updateGitHubModalStatus("error", `<i class="fa-solid fa-triangle-exclamation mr-1"></i> Falha ao enviar ao GitHub: ${escapeHtml(ghRes.message)}`);
      if (!options.silent) {
        showToast(`⚠️ Salvo localmente. Erro no GitHub: ${ghRes.message}`);
      }
      return false;
    }
  }

  // 2. If no GitHub token is configured, save locally cleanly without calling CORS-blocked legacy servers
  isSyncingCloud = false;
  updateCloudBadge("local", "Salvo localmente");
  if (!options.silent) {
    showToast(`💾 Projeto '${cleanId}' salvo localmente! Configure o GitHub Token em "Nuvem" para sincronizar entre computadores.`);
  }
  return false;
}

async function registerProjectInCloudIndex(projId) {
  try {
    let list = [projId];
    const rawList = await kvGet("prisma_proj_list");
    if (rawList) {
      const decoded = decodeCloudSafe(rawList);
      if (decoded) {
        const parsed = JSON.parse(decoded);
        if (Array.isArray(parsed)) {
          list = Array.from(new Set([projId, ...parsed])).slice(0, 15);
        }
      }
    }
    const localProjs = scanAndListLocalProjects()
      .filter(p => p.key.startsWith("prisma2020_cloud_"))
      .map(p => p.id);
    list = Array.from(new Set([projId, ...localProjs, ...list])).slice(0, 15);
    await kvSet("prisma_proj_list", encodeCloudSafe(JSON.stringify(list)));
  } catch (e) {}
}

async function fetchProjectMetaFromCloud(projId) {
  const safeKey = sanitizeCloudKey(projId);
  const rawMeta = await kvGet(`p_${safeKey}_meta`);
  if (!rawMeta) return null;
  try {
    const decoded = decodeCloudSafe(rawMeta);
    return decoded ? JSON.parse(decoded) : null;
  } catch (e) {
    return null;
  }
}

async function fetchProjectFromCloud(projId, preloadedMeta = null) {
  const safeKey = sanitizeCloudKey(projId);
  const meta = preloadedMeta || (await fetchProjectMetaFromCloud(projId));
  if (!meta) return null;

  // 1. Try fast single-request fetch from Bytebin
  if (meta.b) {
    try {
      const res = await fetch(`${BYTEBIN_GET_BASE}${meta.b}`, { method: "GET", cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && (data.state || data.data)) {
          return data;
        }
      }
    } catch (e) {}
  }

  // 2. Fallback: Reassemble permanent chunks from KeyValue store
  if (meta.c && meta.c > 0) {
    try {
      const chunkPromises = [];
      for (let i = 0; i < meta.c; i++) {
        chunkPromises.push(kvGet(`p_${safeKey}_${i}`));
      }
      const chunks = await Promise.all(chunkPromises);
      if (chunks.every(Boolean)) {
        const fullSafeStr = chunks.join("");
        const jsonStr = decodeCloudSafe(fullSafeStr);
        if (jsonStr) {
          const parsed = JSON.parse(jsonStr);
          if (parsed && (parsed.state || parsed.data)) {
            return parsed;
          }
        }
      }
    } catch (e) {}
  }

  return null;
}

async function syncFromCloudOnStartup(options = { forcePull: false, silent: false }) {
  const cfg = getGitHubSyncConfig();
  updateCloudBadge("syncing", "Verificando GitHub...");
  try {
    // 1. PRIMARY: Load prisma-data.json from GitHub repository (works with ZERO token for public repos!)
    const ghResult = await fetchGitHubStore();
    if (ghResult && ghResult.store) {
      if (ghResult.store.stylePresets && typeof ghResult.store.stylePresets === "object") {
        const mergedPresets = { ...loadStylePresets(), ...ghResult.store.stylePresets };
        saveStylePresets(mergedPresets);
        renderStylePresetsDropdown();
      }
      const store = normalizeGitHubStore(ghResult.store);
      const remoteProjects = store.projects || {};
      const remoteIds = Object.keys(remoteProjects);

      let activeCloudPayload = null;
      let activeCloudTime = 0;
      const targetProjId = store.activeProject || currentActiveProject || "revisao-nathan";

      remoteIds.forEach(pid => {
        const proj = remoteProjects[pid];
        if (!proj || !(proj.state || proj.data)) return;
        const remoteTime = proj.savedAt ? new Date(proj.savedAt).getTime() : 0;
        const localKey = `prisma2020_cloud_${pid}`;
        let localTime = 0;
        try {
          const localRaw = localStorage.getItem(localKey);
          if (localRaw) {
            const localParsed = JSON.parse(localRaw);
            localTime = localParsed.savedAt ? new Date(localParsed.savedAt).getTime() : 0;
          }
        } catch (e) {}

        if (options.forcePull || !localTime || remoteTime > localTime) {
          localStorage.setItem(localKey, JSON.stringify(proj));
          if (pid === targetProjId || pid === currentActiveProject) {
            activeCloudPayload = proj;
            activeCloudTime = remoteTime || Date.now();
          }
        }
      });

      if (!activeCloudPayload && remoteProjects[targetProjId] && (options.forcePull || !hasLocalSavedData)) {
        activeCloudPayload = remoteProjects[targetProjId];
        activeCloudTime = activeCloudPayload.savedAt ? new Date(activeCloudPayload.savedAt).getTime() : Date.now();
      }

      if (activeCloudPayload && (options.forcePull || !hasLocalSavedData || activeCloudTime > lastLoadedTimestamp)) {
        currentActiveProject = activeCloudPayload.id || targetProjId;
        localStorage.setItem("prisma2020_active_project", currentActiveProject);
        localStorage.setItem("prisma2020_nathan_state", JSON.stringify(activeCloudPayload));
        lastLoadedTimestamp = activeCloudTime;
        hasLocalSavedData = true;

        updateActiveProjectLabel();
        applyLoadedState(activeCloudPayload);
        updateUrlHashFromState(activeCloudPayload);
        renderSavedProjectsList();
        renderHeaderProjectsList();
        updateCloudBadge("synced", cfg.token ? "Sincronizado no GitHub ☁️" : "GitHub carregado ☁️");
        if (!options.silent) {
          showToast(`☁️ Dados de '${currentActiveProject}' sincronizados do GitHub!`);
        }
        document.getElementById("recovery-banner")?.classList.add("hidden");
        return true;
      } else if (hasLocalSavedData && cfg.token && !options.forcePull) {
        const remoteActive = remoteProjects[currentActiveProject];
        const remoteTs = remoteActive?.savedAt ? new Date(remoteActive.savedAt).getTime() : 0;
        if (lastLoadedTimestamp > remoteTs) {
          const payload = {
            id: currentActiveProject,
            savedAt: new Date(lastLoadedTimestamp).toISOString(),
            state: JSON.parse(JSON.stringify(state))
          };
          await syncProjectToCloud(currentActiveProject, payload, { silent: true });
        } else {
          updateCloudBadge("synced", "Sincronizado no GitHub ☁️");
        }
        renderSavedProjectsList();
        renderHeaderProjectsList();
        return true;
      } else {
        renderSavedProjectsList();
        renderHeaderProjectsList();
        updateCloudBadge(cfg.token ? "synced" : "local", cfg.token ? "Sincronizado no GitHub ☁️" : "GitHub (leitura) • Local");
        return true;
      }
    }

    // 2. FALLBACK: Legacy KeyValue store (only if GitHub file wasn't available)
    const [rawActive, rawList] = await Promise.all([
      kvGet("prisma_active_proj"),
      kvGet("prisma_proj_list")
    ]);

    if (rawActive || rawList) {
      const cloudActiveProj = rawActive ? (decodeCloudSafe(rawActive) || "revisao-nathan") : currentActiveProject;
      let cloudProjIds = ["revisao-nathan"];
      if (rawList) {
        try {
          const parsed = JSON.parse(decodeCloudSafe(rawList));
          if (Array.isArray(parsed)) cloudProjIds = parsed;
        } catch (e) {}
      }
      cloudProjIds = Array.from(new Set([cloudActiveProj, currentActiveProject, ...cloudProjIds].filter(Boolean)));

      let activeCloudPayload = null;
      let activeCloudTime = 0;

      for (const pid of cloudProjIds) {
        const meta = await fetchProjectMetaFromCloud(pid);
        if (!meta) continue;

        const localKey = `prisma2020_cloud_${pid}`;
        let localTime = 0;
        try {
          const localRaw = localStorage.getItem(localKey);
          if (localRaw) {
            const localParsed = JSON.parse(localRaw);
            localTime = localParsed.savedAt ? new Date(localParsed.savedAt).getTime() : 0;
          }
        } catch (e) {}

        if (options.forcePull || !localTime || (meta.t && meta.t > localTime)) {
          const cloudPayload = await fetchProjectFromCloud(pid, meta);
          if (cloudPayload) {
            localStorage.setItem(localKey, JSON.stringify(cloudPayload));
            if (pid === cloudActiveProj || pid === currentActiveProject) {
              activeCloudPayload = cloudPayload;
              activeCloudTime = meta.t || Date.now();
            }
          }
        }
      }

      if (activeCloudPayload && (options.forcePull || !hasLocalSavedData || activeCloudTime > lastLoadedTimestamp)) {
        currentActiveProject = activeCloudPayload.id || cloudActiveProj || "revisao-nathan";
        localStorage.setItem("prisma2020_active_project", currentActiveProject);
        localStorage.setItem("prisma2020_nathan_state", JSON.stringify(activeCloudPayload));
        lastLoadedTimestamp = activeCloudTime;
        hasLocalSavedData = true;

        updateActiveProjectLabel();
        applyLoadedState(activeCloudPayload);
        updateUrlHashFromState(activeCloudPayload);
        renderSavedProjectsList();
        renderHeaderProjectsList();
        updateCloudBadge("synced", "Sincronizado na nuvem ☁️");
        if (!options.silent) {
          showToast(`☁️ Dados do projeto '${currentActiveProject}' carregados da nuvem!`);
        }
        document.getElementById("recovery-banner")?.classList.add("hidden");
        return true;
      }
    }

    updateCloudBadge("local", "Modo local");
    return false;
  } catch (err) {
    console.warn("Cloud startup sync warning:", err);
    updateCloudBadge("local", "Modo local");
    return false;
  }
}

function updateUrlHashFromState(payloadOrState) {
  try {
    const compressed = LZString.compressToEncodedURIComponent(JSON.stringify(payloadOrState));
    history.replaceState(null, "", "#data=" + compressed);
  } catch (e) {}
}

// RESTORE STATE FROM URL HASH, CLOUD OR LOCAL STORAGE
function loadSavedState() {
  const savedActiveProj = localStorage.getItem("prisma2020_active_project");
  if (savedActiveProj) {
    currentActiveProject = savedActiveProj;
  }

  const candidates = [];

  // 1. Check URL Hash (#data=...)
  const hash = window.location.hash;
  if (hash && hash.startsWith("#data=")) {
    try {
      const compressed = hash.replace("#data=", "");
      const jsonStr = LZString.decompressFromEncodedURIComponent(compressed);
      if (jsonStr) {
        const loaded = JSON.parse(jsonStr);
        const st = loaded.state || loaded;
        if (st && st.data) {
          const ts = loaded.savedAt ? new Date(loaded.savedAt).getTime() : 1;
          candidates.push({
            source: "hash",
            id: loaded.id || currentActiveProject,
            savedAt: ts,
            payload: loaded
          });
        }
      }
    } catch (e) {
      console.warn("Error decoding URL data hash:", e);
    }
  }

  // 2. Check autosave session in localStorage
  const localSaved = localStorage.getItem("prisma2020_nathan_state");
  if (localSaved) {
    try {
      const loaded = JSON.parse(localSaved);
      const st = loaded.state || loaded;
      if (st && st.data) {
        // Legacy format (saved directly as state without savedAt) was always the latest edit in that browser
        const isLegacy = !loaded.savedAt && !!loaded.data;
        const ts = loaded.savedAt ? new Date(loaded.savedAt).getTime() : (isLegacy ? Date.now() - 500 : 2);
        candidates.push({
          source: "autosave",
          id: loaded.id || currentActiveProject,
          savedAt: ts,
          payload: isLegacy ? { id: currentActiveProject, savedAt: new Date(ts).toISOString(), state: st } : loaded
        });
      }
    } catch (e) {
      console.warn("Error decoding localStorage state:", e);
    }
  }

  // 3. Scan all saved projects in localStorage
  const localProjects = scanAndListLocalProjects();
  const cloudProjects = localProjects.filter(p => p.key.startsWith("prisma2020_cloud_"));
  cloudProjects.forEach(p => {
    const ts = p.savedAt ? new Date(p.savedAt).getTime() : 3;
    candidates.push({
      source: "project",
      id: p.id,
      savedAt: ts,
      payload: { id: p.id, savedAt: p.savedAt, state: p.state }
    });
  });

  if (candidates.length > 0) {
    // Pick the candidate with the newest timestamp
    candidates.sort((a, b) => b.savedAt - a.savedAt);
    const best = candidates[0];
    hasLocalSavedData = true;
    lastLoadedTimestamp = best.savedAt > 1000 ? best.savedAt : Date.now();
    if (best.id && best.id !== "Sessão Atual (Auto-save)") {
      currentActiveProject = best.id;
    }
    applyLoadedState(best.payload);
  }

  updateActiveProjectLabel();
}

// APPLY LOADED STATE OBJECT TO RUNTIME STATE
function applyLoadedState(loaded) {
  const st = loaded.state || loaded;
  if (st.options) Object.assign(state.options, st.options);
  if (st.data) Object.assign(state.data, st.data);
  renderFormLists();
  syncUIFromState();
  renderDiagram();
  fitToScreen();
}

// SCAN ALL LOCAL STORAGE KEYS FOR PRISMA PROJECTS
function scanAndListLocalProjects() {
  const projects = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;

      if (key.startsWith("prisma2020_cloud_")) {
        const id = key.replace("prisma2020_cloud_", "");
        try {
          const val = JSON.parse(localStorage.getItem(key));
          const st = val.state || val;
          const total = (st.data?.database_results || 0) + (st.data?.register_results || 0);
          projects.push({
            key: key,
            id: id,
            savedAt: val.savedAt || null,
            total: total,
            state: st
          });
        } catch (e) {}
      } else if (key === "prisma2020_nathan_state") {
        try {
          const val = JSON.parse(localStorage.getItem(key));
          const st = val.state || val;
          const total = (st.data?.database_results || 0) + (st.data?.register_results || 0);
          projects.push({
            key: key,
            id: "Sessão Atual (Auto-save)",
            savedAt: null,
            total: total,
            state: st
          });
        } catch (e) {}
      }
    }
  } catch (err) {
    console.warn("Error scanning localStorage:", err);
  }

  // Sort: Cloud projects first, then by most recent date descending
  projects.sort((a, b) => {
    if (a.key.startsWith("prisma2020_cloud_") && !b.key.startsWith("prisma2020_cloud_")) return -1;
    if (!a.key.startsWith("prisma2020_cloud_") && b.key.startsWith("prisma2020_cloud_")) return 1;
    const tA = a.savedAt ? new Date(a.savedAt).getTime() : 0;
    const tB = b.savedAt ? new Date(b.savedAt).getTime() : 0;
    return tB - tA;
  });

  return projects;
}

// SHOW TOP RECOVERY BANNER
function showRecoveryBanner(project) {
  const banner = document.getElementById("recovery-banner");
  const bannerText = document.getElementById("recovery-banner-text");
  if (!banner) return;

  const totalStudies = project.total || 0;
  const dateStr = project.savedAt ? ` em ${new Date(project.savedAt).toLocaleDateString()}` : "";
  if (bannerText) {
    bannerText.innerHTML = `<strong>Versão salva encontrada:</strong> Projeto <em>"${escapeHtml(project.id)}"</em> (${totalStudies} artigos recuperados${dateStr}).`;
  }
  banner.classList.remove("hidden");

  const btnRestore = document.getElementById("btn-recovery-restore");
  if (btnRestore) {
    btnRestore.onclick = () => {
      loadProjectFromKey(project.key);
      banner.classList.add("hidden");
    };
  }

  const btnDismiss = document.getElementById("btn-recovery-dismiss");
  if (btnDismiss) {
    btnDismiss.onclick = () => {
      banner.classList.add("hidden");
    };
  }
}

// RENDER DETECTED PROJECTS IN CLOUD MODAL
function renderSavedProjectsList() {
  const listEl = document.getElementById("saved-projects-list");
  if (!listEl) return;

  const projects = scanAndListLocalProjects();
  if (projects.length === 0) {
    listEl.innerHTML = `
      <div class="text-[11px] text-slate-400 p-2.5 text-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
        Nenhum projeto salvo encontrado neste navegador ainda.
      </div>
    `;
    return;
  }

  listEl.innerHTML = projects.map(p => `
    <div class="p-2.5 bg-white border border-slate-200 rounded-lg flex items-center justify-between shadow-xs hover:border-indigo-300 transition">
      <div class="flex-1 min-w-0 mr-2">
        <div class="flex items-center space-x-1.5">
          <span class="font-bold text-xs text-slate-800 truncate">${escapeHtml(p.id)}</span>
          <span class="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold">${p.total} artigos</span>
        </div>
        <div class="text-[10px] text-slate-400">
          ${p.savedAt ? new Date(p.savedAt).toLocaleString() : 'Salvo localmente'}
        </div>
      </div>
      <div class="flex items-center space-x-1.5 shrink-0">
        <button type="button" class="btn-load-proj px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[11px] font-semibold transition" data-key="${p.key}">
          Restaurar
        </button>
        ${p.key !== 'prisma2020_nathan_state' ? `
          <button type="button" class="btn-del-proj p-1 text-slate-400 hover:text-rose-600 rounded transition" data-key="${p.key}" title="Excluir">
            <i class="fa-solid fa-trash-can text-xs"></i>
          </button>
        ` : ''}
      </div>
    </div>
  `).join("");
}

// LOAD PROJECT FROM SPECIFIC KEY (WITH CLOUD SYNC)
async function loadProjectFromKey(key) {
  let projId = key.startsWith("prisma2020_cloud_") ? key.replace("prisma2020_cloud_", "") : (currentActiveProject || "revisao-nathan");
  let loaded = null;

  // Check local first
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      loaded = JSON.parse(saved);
    } catch (e) {}
  }

  // Also check if Cloud has this project (or a newer version of it)
  if (key.startsWith("prisma2020_cloud_")) {
    try {
      const cloudMeta = await fetchProjectMetaFromCloud(projId);
      const localTime = loaded?.savedAt ? new Date(loaded.savedAt).getTime() : 0;
      if (cloudMeta && (!loaded || (cloudMeta.t && cloudMeta.t > localTime))) {
        const cloudData = await fetchProjectFromCloud(projId, cloudMeta);
        if (cloudData) {
          loaded = cloudData;
          localStorage.setItem(key, JSON.stringify(cloudData));
        }
      }
    } catch (e) {}
  }

  if (loaded) {
    currentActiveProject = projId;
    localStorage.setItem("prisma2020_active_project", currentActiveProject);
    lastLoadedTimestamp = loaded.savedAt ? new Date(loaded.savedAt).getTime() : Date.now();
    hasLocalSavedData = true;
    updateActiveProjectLabel();
    applyLoadedState(loaded);
    autoSave();
    showToast(`Projeto '${currentActiveProject}' carregado com sucesso!`);
    document.getElementById("cloud-modal")?.classList.add("hidden");
  } else {
    alert("Nenhum projeto encontrado local ou na nuvem com esta chave.");
  }
}

// RESTORE FROM HASH / URL INPUT
function restoreFromHashInput() {
  const input = document.getElementById("inp-restore-hash");
  if (!input) return;
  let val = input.value.trim();
  if (!val) {
    alert("Por favor, cole um link ou código #data=...");
    return;
  }

  let compressed = "";
  if (val.includes("#data=")) {
    compressed = val.split("#data=")[1];
  } else if (val.startsWith("data=")) {
    compressed = val.replace("data=", "");
  } else {
    compressed = val;
  }

  try {
    const jsonStr = LZString.decompressFromEncodedURIComponent(compressed);
    if (!jsonStr) throw new Error("Decompression failed");
    const loaded = JSON.parse(jsonStr);
    applyLoadedState(loaded);
    autoSave();
    showToast("Projeto restaurado com sucesso do link!");
    document.getElementById("cloud-modal")?.classList.add("hidden");
    input.value = "";
  } catch (err) {
    alert("Código ou link inválido. Verifique se copiou o link completo com o #data=...");
  }
}

// =========================================================================
// MULTI-PROJECT MANAGEMENT & 1-CLICK QUICK SAVE (FLOPPY DISK 💾)
// =========================================================================
let currentActiveProject = "revisao-nathan";

function initProjectManagement() {
  const btnProjMenu = document.getElementById("btn-project-menu");
  const projMenu = document.getElementById("project-menu");
  if (btnProjMenu && projMenu) {
    btnProjMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      renderHeaderProjectsList();
      projMenu.classList.toggle("hidden");
    });
    document.addEventListener("click", (e) => {
      if (!btnProjMenu.contains(e.target) && !projMenu.contains(e.target)) {
        projMenu.classList.add("hidden");
      }
    });
  }

  // 1-Click Quick Save Floppy Disk
  document.getElementById("btn-quick-save")?.addEventListener("click", quickSaveActiveProject);

  // New Project Button in Dropdown
  document.getElementById("btn-header-new-proj")?.addEventListener("click", () => {
    projMenu?.classList.add("hidden");
    createNewProject();
  });

  // Manage Projects in Header Dropdown
  document.getElementById("btn-header-manage-projs")?.addEventListener("click", () => {
    projMenu?.classList.add("hidden");
    prepareCloudModal();
    switchModalTab('cloud');
    document.getElementById("cloud-modal")?.classList.remove("hidden");
  });

  updateActiveProjectLabel();
}

function updateActiveProjectLabel() {
  const lbl = document.getElementById("label-active-project");
  if (lbl) {
    lbl.textContent = currentActiveProject || "Sem projeto";
  }
}

function renderHeaderProjectsList() {
  const listEl = document.getElementById("header-projects-list");
  if (!listEl) return;

  const projects = scanAndListLocalProjects();
  if (projects.length === 0) {
    listEl.innerHTML = `<div class="p-2.5 text-center text-xs text-slate-400">Nenhum projeto salvo encontrado.</div>`;
    return;
  }

  listEl.innerHTML = projects.map(p => {
    const isCloudKey = p.key.startsWith("prisma2020_cloud_");
    const projName = isCloudKey ? p.id : "Auto-save (Sessão)";
    const isActive = isCloudKey && (p.id === currentActiveProject);
    return `
      <div class="flex items-center justify-between p-2 rounded-lg text-xs hover:bg-slate-100 cursor-pointer transition ${isActive ? 'bg-indigo-50 font-bold text-indigo-900 border border-indigo-200' : 'text-slate-700'}" data-header-proj-key="${p.key}">
        <div class="flex items-center space-x-2 truncate flex-1 min-w-0">
          <i class="fa-solid fa-${isActive ? 'folder-open text-indigo-600' : 'folder text-slate-400'}"></i>
          <span class="truncate">${escapeHtml(projName)}</span>
          <span class="text-[10px] text-slate-400 font-normal">(${p.total} arts)</span>
        </div>
        ${isActive ? '<i class="fa-solid fa-circle-check text-emerald-600 text-xs ml-1"></i>' : ''}
      </div>
    `;
  }).join("");

  listEl.querySelectorAll("[data-header-proj-key]").forEach(item => {
    item.addEventListener("click", () => {
      const key = item.getAttribute("data-header-proj-key");
      loadProjectFromKey(key);
      document.getElementById("project-menu")?.classList.add("hidden");
    });
  });
}

async function quickSaveActiveProject() {
  let projId = currentActiveProject;
  if (!projId || projId === "Sem projeto" || projId === "Sessão Atual (Auto-save)") {
    const entered = prompt("Digite o nome para salvar este projeto:", "revisao-nathan");
    if (!entered || !entered.trim()) return;
    projId = entered.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-');
    currentActiveProject = projId;
    updateActiveProjectLabel();
  }

  const nowIso = new Date().toISOString();
  lastLoadedTimestamp = new Date(nowIso).getTime();
  hasLocalSavedData = true;

  const payload = {
    id: projId,
    savedAt: nowIso,
    state: JSON.parse(JSON.stringify(state))
  };

  localStorage.setItem(`prisma2020_cloud_${projId}`, JSON.stringify(payload));
  localStorage.setItem("prisma2020_nathan_state", JSON.stringify(payload));
  localStorage.setItem("prisma2020_active_project", projId);
  updateUrlHashFromState(payload);

  const btn = document.getElementById("btn-quick-save");
  const txt = document.getElementById("txt-quick-save");
  if (btn && txt) {
    btn.classList.add("bg-emerald-700", "ring-2", "ring-emerald-400");
    txt.innerHTML = `<i class="fa-solid fa-cloud-arrow-up text-emerald-200 mr-1"></i>Salvando...`;
  }

  renderSavedProjectsList();
  renderHeaderProjectsList();

  const synced = await syncProjectToCloud(projId, payload, { silent: true });

  if (btn && txt) {
    txt.innerHTML = `<i class="fa-solid fa-check text-emerald-200 mr-1"></i>${synced ? "Salvo na nuvem!" : "Salvo!"}`;
    setTimeout(() => {
      btn.classList.remove("bg-emerald-700", "ring-2", "ring-emerald-400");
      txt.textContent = "Salvar";
    }, 2000);
  }

  showToast(synced
    ? `☁️ Projeto '${projId}' salvo localmente e sincronizado na nuvem!`
    : `💾 Projeto '${projId}' salvo localmente!`
  );
}

async function createNewProject() {
  const entered = prompt("Digite o nome do novo projeto:", "revisao-2");
  if (!entered || !entered.trim()) return;
  const newId = entered.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-');

  currentActiveProject = newId;
  localStorage.setItem("prisma2020_active_project", newId);
  updateActiveProjectLabel();

  const nowIso = new Date().toISOString();
  lastLoadedTimestamp = new Date(nowIso).getTime();
  hasLocalSavedData = true;

  const payload = {
    id: newId,
    savedAt: nowIso,
    state: JSON.parse(JSON.stringify(state))
  };
  localStorage.setItem(`prisma2020_cloud_${newId}`, JSON.stringify(payload));
  localStorage.setItem("prisma2020_nathan_state", JSON.stringify(payload));
  updateUrlHashFromState(payload);

  renderSavedProjectsList();
  renderHeaderProjectsList();
  await syncProjectToCloud(newId, payload, { silent: false });
}

// AUTO-SAVE TO LOCALSTORAGE AND CLOUD
let saveTimeout = null;
function autoSave() {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    const projId = (currentActiveProject && currentActiveProject !== "Sem projeto" && currentActiveProject !== "Sessão Atual (Auto-save)")
      ? currentActiveProject
      : "revisao-nathan";
    currentActiveProject = projId;

    const nowIso = new Date().toISOString();
    lastLoadedTimestamp = new Date(nowIso).getTime();
    hasLocalSavedData = true;

    const payload = {
      id: projId,
      savedAt: nowIso,
      state: JSON.parse(JSON.stringify(state))
    };

    localStorage.setItem("prisma2020_nathan_state", JSON.stringify(payload));
    localStorage.setItem(`prisma2020_cloud_${projId}`, JSON.stringify(payload));
    localStorage.setItem("prisma2020_active_project", projId);
    updateUrlHashFromState(payload);
    updateCloudBadge("local", "Salvo localmente");

    // Debounced automatic Cloud Sync (3.5s to avoid spamming GitHub commits while typing)
    if (cloudSyncTimeout) clearTimeout(cloudSyncTimeout);
    cloudSyncTimeout = setTimeout(() => {
      syncProjectToCloud(projId, payload, { silent: true });
    }, 3500);
  }, 300);
}

// AUTOMATIC PRISMA MATHEMATICAL CONSISTENCY ENGINE
function setInputLockState(inputId, lockIconId, isLocked) {
  const inp = document.getElementById(inputId);
  const lockIcon = lockIconId ? document.getElementById(lockIconId) : null;
  if (inp) {
    inp.readOnly = isLocked;
    if (isLocked) {
      inp.classList.add("bg-slate-100", "cursor-not-allowed", "text-slate-700");
      inp.classList.remove("bg-white", "bg-slate-50");
    } else {
      inp.classList.remove("bg-slate-100", "cursor-not-allowed", "text-slate-700");
      inp.classList.add("bg-white");
    }
  }
  if (lockIcon) {
    lockIcon.classList.toggle("hidden", !isLocked);
  }
}

function recalculateFlowMath() {
  if (!state.data.databases) state.data.databases = [];
  if (!state.data.registers) state.data.registers = [];
  if (!state.data.screening_reasons) state.data.screening_reasons = [];
  if (!state.data.dbr_reasons) state.data.dbr_reasons = [];
  if (!state.data.extraction_reasons) state.data.extraction_reasons = [];
  if (!state.data.other_reasons) state.data.other_reasons = [];

  // 1. Databases & Registers Totals
  const lockDb = !!(state.options.dbDetail && state.data.databases.length > 0);
  if (lockDb) {
    state.data.database_results = state.data.databases.reduce((acc, d) => acc + (parseInt(d.count, 10) || 0), 0);
  }
  setInputLockState("inp-database_results", "lock-database_results", lockDb);

  const lockReg = !!(state.options.regDetail && state.data.registers.length > 0);
  if (lockReg) {
    state.data.register_results = state.data.registers.reduce((acc, r) => acc + (parseInt(r.count, 10) || 0), 0);
  }
  setInputLockState("inp-register_results", "lock-register_results", lockReg);

  // 2. Screening: Records Screened & Records Excluded
  const totalIdentMain = (parseInt(state.data.database_results, 10) || 0) + (parseInt(state.data.register_results, 10) || 0);
  const totalRemovedPre = (parseInt(state.data.duplicates, 10) || 0)
    + (parseInt(state.data.excluded_automatic, 10) || 0)
    + (parseInt(state.data.excluded_other, 10) || 0);
  state.data.records_screened = Math.max(0, totalIdentMain - totalRemovedPre);

  const lockScreenExcl = state.data.screening_reasons.length > 0;
  if (lockScreenExcl) {
    state.data.records_excluded = state.data.screening_reasons.reduce((acc, r) => acc + (parseInt(r.count, 10) || 0), 0);
  }
  setInputLockState("inp-records_excluded", "lock-records_excluded", lockScreenExcl);

  // 3. Retrieval & Eligibility (Main Track)
  state.data.dbr_sought_reports = Math.max(0, state.data.records_screened - (parseInt(state.data.records_excluded, 10) || 0));
  state.data.dbr_assessed = Math.max(0, state.data.dbr_sought_reports - (parseInt(state.data.dbr_notretrieved_reports, 10) || 0));

  const dbrExcludedSum = state.data.dbr_reasons.reduce((acc, r) => acc + (parseInt(r.count, 10) || 0), 0);
  const dbrAfterEligibility = Math.max(0, state.data.dbr_assessed - dbrExcludedSum);

  // 4. Other Methods Track (Retrieval & Eligibility)
  const otherIdentTotal = (parseInt(state.data.website_results, 10) || 0)
    + (parseInt(state.data.organisation_results, 10) || 0)
    + (parseInt(state.data.citations_results, 10) || 0);
  state.data.other_sought_reports = otherIdentTotal;
  state.data.other_assessed = Math.max(0, state.data.other_sought_reports - (parseInt(state.data.other_notretrieved_reports, 10) || 0));

  const otherExcludedSum = state.data.other_reasons.reduce((acc, r) => acc + (parseInt(r.count, 10) || 0), 0);
  const otherAfterEligibility = state.options.other
    ? Math.max(0, state.data.other_assessed - otherExcludedSum)
    : 0;

  // 5. Data Extraction Stage (Combines Main Track + Other Methods Track after Eligibility!)
  const useExtractionStage = state.options.dataExtraction !== false;
  state.data.dbr_extraction_assessed = dbrAfterEligibility + otherAfterEligibility;
  const extractionExcludedSum = state.data.extraction_reasons.reduce((acc, r) => acc + (parseInt(r.count, 10) || 0), 0);

  // 6. Final Inclusion (Reports locked; Studies remains user-editable)
  if (useExtractionStage) {
    state.data.new_reports = Math.max(0, state.data.dbr_extraction_assessed - extractionExcludedSum);
  } else {
    state.data.new_reports = dbrAfterEligibility + otherAfterEligibility;
  }
  state.data.total_reports = (parseInt(state.data.previous_reports, 10) || 0) + state.data.new_reports;
  state.data.total_studies = (parseInt(state.data.previous_studies, 10) || 0) + (parseInt(state.data.new_studies, 10) || 0);

  // Sync calculated numbers to DOM inputs without disrupting active typing on editable fields
  const derivedKeys = [
    "database_results", "register_results",
    "records_screened", "records_excluded",
    "dbr_sought_reports", "dbr_assessed", "dbr_extraction_assessed",
    "other_sought_reports", "other_assessed",
    "new_reports", "total_studies", "total_reports"
  ];
  derivedKeys.forEach(k => {
    const inp = document.getElementById(`inp-${k}`);
    if (inp && document.activeElement !== inp) {
      inp.value = state.data[k];
    } else if (inp && inp.readOnly) {
      inp.value = state.data[k];
    }
  });

  // Update live summary badges in Card 5 & Card 6
  const elDbrExSum = document.getElementById("lbl-dbr-excluded-sum");
  if (elDbrExSum) elDbrExSum.textContent = dbrExcludedSum;

  const elDbrAfterCap = document.getElementById("lbl-dbr-after-elig-caption");
  if (elDbrAfterCap) {
    elDbrAfterCap.innerHTML = useExtractionStage
      ? `To Data Extraction: <strong id="lbl-dbr-included-net" class="text-indigo-700">${dbrAfterEligibility}</strong> reports`
      : `Included from Databases: <strong id="lbl-dbr-included-net" class="text-emerald-700">${dbrAfterEligibility}</strong> reports`;
  }

  const elExtFormula = document.getElementById("lbl-extraction-formula");
  if (elExtFormula) {
    elExtFormula.textContent = state.options.other
      ? `Auto: ${dbrAfterEligibility} (Databases) + ${otherAfterEligibility} (Other Methods) = ${state.data.dbr_extraction_assessed} reports`
      : `Auto: ${dbrAfterEligibility} reports from Databases`;
  }

  const elExtExSum = document.getElementById("lbl-extraction-excluded-sum");
  if (elExtExSum) elExtExSum.textContent = extractionExcludedSum;

  const elExtNet = document.getElementById("lbl-extraction-included-net");
  if (elExtNet) elExtNet.textContent = state.data.new_reports;

  const elOtherExSum = document.getElementById("lbl-other-excluded-sum");
  if (elOtherExSum) elOtherExSum.textContent = otherExcludedSum;

  const elOtherNet = document.getElementById("lbl-other-included-net");
  if (elOtherNet) elOtherNet.textContent = otherAfterEligibility;

  const elFormula = document.getElementById("lbl-reports-formula");
  if (elFormula) {
    if (useExtractionStage) {
      elFormula.textContent = `Auto: ${state.data.dbr_extraction_assessed} (Extraction) - ${extractionExcludedSum} (Excluded) = ${state.data.new_reports} reports`;
    } else if (state.options.other) {
      elFormula.textContent = `Auto: ${dbrAfterEligibility} (Main) + ${otherAfterEligibility} (Other) = ${state.data.new_reports} reports`;
    } else {
      elFormula.textContent = `Auto: ${dbrAfterEligibility} reports from main flow`;
    }
  }
}

// SYNC FORM FIELDS FROM STATE
function syncUIFromState() {
  if (state.options.dataExtraction === undefined) {
    state.options.dataExtraction = true;
  }

  // Option controls
  const optLang = document.getElementById("opt-lang");
  if (optLang) optLang.value = state.options.lang;

  const optTheme = document.getElementById("opt-theme");
  if (optTheme) optTheme.value = state.options.theme;

  const optFontFamily = document.getElementById("opt-fontFamily");
  if (optFontFamily) optFontFamily.value = state.options.fontFamily || "system";

  const optFontSize = document.getElementById("opt-fontSize");
  if (optFontSize) optFontSize.value = String(state.options.fontSize || 10);

  const optBorderWidth = document.getElementById("opt-borderWidth");
  if (optBorderWidth) optBorderWidth.value = String(state.options.borderWidth || 1);

  syncTextColorControls();

  const optBoxRadius = document.getElementById("opt-boxRadius");
  const lblBoxRadius = document.getElementById("lbl-boxRadius");
  const radiusVal = parseInt(state.options.boxRadius, 10) || 0;
  if (optBoxRadius) optBoxRadius.value = radiusVal;
  if (lblBoxRadius) lblBoxRadius.textContent = `${radiusVal} px`;

  const chkTransparentBg = document.getElementById("chk-transparentBg");
  if (chkTransparentBg) chkTransparentBg.checked = !!state.options.transparentBg;

  const chkTransparentBoxes = document.getElementById("chk-transparentBoxes");
  if (chkTransparentBoxes) chkTransparentBoxes.checked = !!state.options.transparentBoxes;

  updateTransparencyPreviewClasses();

  const chkPrevious = document.getElementById("chk-previous");
  if (chkPrevious) chkPrevious.checked = state.options.previous;

  const chkOther = document.getElementById("chk-other");
  if (chkOther) chkOther.checked = state.options.other;

  const chkDbDetail = document.getElementById("chk-dbDetail");
  if (chkDbDetail) chkDbDetail.checked = state.options.dbDetail;

  const chkRegDetail = document.getElementById("chk-regDetail");
  if (chkRegDetail) chkRegDetail.checked = state.options.regDetail;

  const chkDataExtraction = document.getElementById("chk-dataExtraction");
  if (chkDataExtraction) chkDataExtraction.checked = state.options.dataExtraction !== false;

  const chkMeta = document.getElementById("chk-metaAnalysis");
  if (chkMeta) chkMeta.checked = state.options.metaAnalysis;

  const chkHideZero = document.getElementById("chk-hideZero");
  if (chkHideZero) chkHideZero.checked = state.options.hideZero !== false;

  const chkIncludeNew = document.getElementById("chk-includeNew");
  if (chkIncludeNew) chkIncludeNew.checked = !!state.options.includeNew;

  const chkShowFootnotes = document.getElementById("chk-showFootnotes");
  if (chkShowFootnotes) chkShowFootnotes.checked = !!state.options.showFootnotes;

  // Toggle conditional UI sections
  toggleConditionalCards();

  // Recalculate all derived PRISMA values before populating inputs
  recalculateFlowMath();

  // Numeric form fields
  for (const [key, val] of Object.entries(state.data)) {
    if (typeof val === 'number') {
      const input = document.getElementById(`inp-${key}`);
      if (input) input.value = val;
    }
  }
}

function toggleConditionalCards() {
  const cardPrev = document.getElementById("card-previous");
  if (cardPrev) {
    cardPrev.classList.toggle("hidden", !state.options.previous);
  }

  const containerTotalStudies = document.getElementById("container-total-studies");
  if (containerTotalStudies) {
    containerTotalStudies.classList.toggle("hidden", !state.options.previous);
  }

  const containerOther = document.getElementById("container-other-methods");
  if (containerOther) {
    containerOther.classList.toggle("hidden", !state.options.other);
  }

  const containerOtherEx = document.getElementById("sec-elig-other");
  if (containerOtherEx) {
    containerOtherEx.classList.toggle("hidden", !state.options.other);
  }

  const containerExtraction = document.getElementById("sec-elig-extraction");
  if (containerExtraction) {
    containerExtraction.classList.toggle("hidden", state.options.dataExtraction === false);
  }

  const containerMeta = document.getElementById("container-meta-analysis");
  if (containerMeta) {
    containerMeta.classList.toggle("hidden", !state.options.metaAnalysis);
  }
}

// DYNAMIC LISTS RENDERING WITH REORDERING (▲ Up / ▼ Down)
function renderFormLists() {
  // Databases list
  const dbList = document.getElementById("db-list");
  if (dbList) {
    dbList.innerHTML = state.data.databases.map((db, idx) => `
      <div class="flex items-center space-x-1.5 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
        <!-- Reorder buttons -->
        <div class="flex flex-col space-y-0.5">
          <button type="button" data-idx="${idx}" class="btn-move-db-up text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Up" ${idx === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-up text-[9px]"></i>
          </button>
          <button type="button" data-idx="${idx}" class="btn-move-db-down text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Down" ${idx === state.data.databases.length - 1 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-down text-[9px]"></i>
          </button>
        </div>
        <input type="text" value="${escapeHtml(db.name)}" data-idx="${idx}" class="db-name-input flex-1 text-xs px-2 py-1 border border-slate-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-sky-500">
        <input type="number" min="0" value="${db.count}" data-idx="${idx}" class="db-count-input w-20 text-right text-xs px-2 py-1 border border-slate-300 rounded bg-white font-medium focus:outline-none focus:ring-1 focus:ring-sky-500">
        <button type="button" data-idx="${idx}" class="btn-del-db text-slate-400 hover:text-rose-500 p-1 transition" title="Remove database">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
      </div>
    `).join("");
  }

  // Clinical trial registers list
  const regList = document.getElementById("reg-list");
  if (regList) {
    regList.innerHTML = state.data.registers.map((reg, idx) => `
      <div class="flex items-center space-x-1.5 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
        <div class="flex flex-col space-y-0.5">
          <button type="button" data-idx="${idx}" class="btn-move-reg-up text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Up" ${idx === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-up text-[9px]"></i>
          </button>
          <button type="button" data-idx="${idx}" class="btn-move-reg-down text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Down" ${idx === state.data.registers.length - 1 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-down text-[9px]"></i>
          </button>
        </div>
        <input type="text" value="${escapeHtml(reg.name)}" data-idx="${idx}" class="reg-name-input flex-1 text-xs px-2 py-1 border border-slate-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-sky-500">
        <input type="number" min="0" value="${reg.count}" data-idx="${idx}" class="reg-count-input w-20 text-right text-xs px-2 py-1 border border-slate-300 rounded bg-white font-medium focus:outline-none focus:ring-1 focus:ring-sky-500">
        <button type="button" data-idx="${idx}" class="btn-del-reg text-slate-400 hover:text-rose-500 p-1 transition" title="Remove register">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
      </div>
    `).join("");
  }

  // Screening exclusion reasons list
  const screenList = document.getElementById("screening-reasons-list");
  if (screenList) {
    if (!state.data.screening_reasons) state.data.screening_reasons = [];
    screenList.innerHTML = state.data.screening_reasons.map((r, idx) => `
      <div class="flex items-center space-x-1.5 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
        <div class="flex flex-col space-y-0.5">
          <button type="button" data-idx="${idx}" class="btn-move-screen-up text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Up" ${idx === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-up text-[9px]"></i>
          </button>
          <button type="button" data-idx="${idx}" class="btn-move-screen-down text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Down" ${idx === state.data.screening_reasons.length - 1 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-down text-[9px]"></i>
          </button>
        </div>
        <input type="text" value="${escapeHtml(r.reason)}" data-idx="${idx}" class="screen-reason-input flex-1 text-xs px-2 py-1 border border-slate-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500" placeholder="Ex: Duplicates identified during screening">
        <input type="number" min="0" value="${r.count}" data-idx="${idx}" class="screen-count-input w-20 text-right text-xs px-2 py-1 border border-slate-300 rounded bg-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500">
        <button type="button" data-idx="${idx}" class="btn-del-screen-reason text-slate-400 hover:text-rose-500 p-1 transition" title="Remove reason">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
      </div>
    `).join("");
  }

  // Databases & Registers exclusion reasons list (Eligibility)
  const dbrList = document.getElementById("dbr-reasons-list");
  if (dbrList) {
    dbrList.innerHTML = state.data.dbr_reasons.map((r, idx) => `
      <div class="flex items-center space-x-1.5 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
        <div class="flex flex-col space-y-0.5">
          <button type="button" data-idx="${idx}" class="btn-move-dbr-up text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Up" ${idx === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-up text-[9px]"></i>
          </button>
          <button type="button" data-idx="${idx}" class="btn-move-dbr-down text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Down" ${idx === state.data.dbr_reasons.length - 1 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-down text-[9px]"></i>
          </button>
        </div>
        <input type="text" value="${escapeHtml(r.reason)}" data-idx="${idx}" class="dbr-reason-input flex-1 text-xs px-2 py-1 border border-slate-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500">
        <input type="number" min="0" value="${r.count}" data-idx="${idx}" class="dbr-count-input w-20 text-right text-xs px-2 py-1 border border-slate-300 rounded bg-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500">
        <button type="button" data-idx="${idx}" class="btn-del-dbr-reason text-slate-400 hover:text-rose-500 p-1 transition" title="Remove reason">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
      </div>
    `).join("");
  }

  // Data Extraction exclusion reasons list (Databases & Registers)
  const extractionList = document.getElementById("extraction-reasons-list");
  if (extractionList) {
    if (!state.data.extraction_reasons) state.data.extraction_reasons = [];
    extractionList.innerHTML = state.data.extraction_reasons.map((r, idx) => `
      <div class="flex items-center space-x-1.5 bg-white p-1.5 rounded-lg border border-slate-200">
        <div class="flex flex-col space-y-0.5">
          <button type="button" data-idx="${idx}" class="btn-move-extraction-up text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Up" ${idx === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-up text-[9px]"></i>
          </button>
          <button type="button" data-idx="${idx}" class="btn-move-extraction-down text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Down" ${idx === state.data.extraction_reasons.length - 1 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-down text-[9px]"></i>
          </button>
        </div>
        <input type="text" value="${escapeHtml(r.reason)}" data-idx="${idx}" class="extraction-reason-input flex-1 text-xs px-2 py-1 border border-slate-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500" placeholder="Ex: Missing quantitative data during extraction">
        <input type="number" min="0" value="${r.count}" data-idx="${idx}" class="extraction-count-input w-20 text-right text-xs px-2 py-1 border border-slate-300 rounded bg-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500">
        <button type="button" data-idx="${idx}" class="btn-del-extraction-reason text-slate-400 hover:text-rose-500 p-1 transition" title="Remove reason">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
      </div>
    `).join("");
  }

  // Other sources exclusion reasons list
  const otherList = document.getElementById("other-reasons-list");
  if (otherList) {
    otherList.innerHTML = state.data.other_reasons.map((r, idx) => `
      <div class="flex items-center space-x-1.5 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
        <div class="flex flex-col space-y-0.5">
          <button type="button" data-idx="${idx}" class="btn-move-other-up text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Up" ${idx === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-up text-[9px]"></i>
          </button>
          <button type="button" data-idx="${idx}" class="btn-move-other-down text-slate-400 hover:text-indigo-600 disabled:opacity-20 p-0.5" title="Move Down" ${idx === state.data.other_reasons.length - 1 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-down text-[9px]"></i>
          </button>
        </div>
        <input type="text" value="${escapeHtml(r.reason)}" data-idx="${idx}" class="other-reason-input flex-1 text-xs px-2 py-1 border border-slate-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500">
        <input type="number" min="0" value="${r.count}" data-idx="${idx}" class="other-count-input w-20 text-right text-xs px-2 py-1 border border-slate-300 rounded bg-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500">
        <button type="button" data-idx="${idx}" class="btn-del-other-reason text-slate-400 hover:text-rose-500 p-1 transition" title="Remove reason">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
      </div>
    `).join("");
  }
}

// HELPER: SWAP ITEMS IN ARRAY
function swapArrayItems(arr, fromIdx, toIdx) {
  if (fromIdx < 0 || fromIdx >= arr.length || toIdx < 0 || toIdx >= arr.length) return;
  const temp = arr[fromIdx];
  arr[fromIdx] = arr[toIdx];
  arr[toIdx] = temp;
}

// PAN & ZOOM HANDLING
function initPanAndZoom() {
  const viewport = document.getElementById("diagram-viewport");
  if (!viewport) return;

  // Mouse Drag to Pan
  viewport.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return; // Only left click
    isDragging = true;
    dragMoved = false;
    startDragX = e.clientX - panX;
    startDragY = e.clientY - panY;
    viewport.classList.add("cursor-grabbing");
    viewport.classList.remove("cursor-grab");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const curX = e.clientX - startDragX;
    const curY = e.clientY - startDragY;
    if (Math.abs(curX - panX) > 3 || Math.abs(curY - panY) > 3) {
      dragMoved = true;
    }
    panX = curX;
    panY = curY;
    applyTransform();
  });

  window.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      viewport.classList.remove("cursor-grabbing");
      viewport.classList.add("cursor-grab");
    }
  });

  // Mouse Wheel / Ctrl+Wheel to Zoom
  viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.12 : 0.88;
    const rect = viewport.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const newZoom = Math.min(3.0, Math.max(0.25, zoomLevel * zoomFactor));
    panX = mouseX - (mouseX - panX) * (newZoom / zoomLevel);
    panY = mouseY - (mouseY - panY) * (newZoom / zoomLevel);
    zoomLevel = newZoom;
    applyTransform();
  }, { passive: false });

  // Zoom control buttons
  const btnIn = document.getElementById("btn-zoom-in");
  if (btnIn) {
    btnIn.addEventListener("click", () => {
      zoomLevel = Math.min(3.0, zoomLevel * 1.2);
      applyTransform();
    });
  }

  const btnOut = document.getElementById("btn-zoom-out");
  if (btnOut) {
    btnOut.addEventListener("click", () => {
      zoomLevel = Math.max(0.25, zoomLevel / 1.2);
      applyTransform();
    });
  }

  const btnFit = document.getElementById("btn-zoom-fit");
  if (btnFit) {
    btnFit.addEventListener("click", fitToScreen);
  }

  const btnReset = document.getElementById("btn-zoom-reset");
  if (btnReset) {
    btnReset.addEventListener("click", () => {
      zoomLevel = 1.0;
      panX = 25;
      panY = 25;
      applyTransform();
    });
  }

  // Interactive Click-to-Focus: Click SVG box -> Jump & Highlight Form Field
  const svgEl = document.getElementById("prisma-svg");
  if (svgEl) {
    svgEl.addEventListener("click", (e) => {
      // If user was dragging to move diagram, ignore click
      if (dragMoved) return;

      const clickable = e.target.closest(".clickable-box");
      if (!clickable) return;

      const targetId = clickable.getAttribute("data-target");
      const sectionId = clickable.getAttribute("data-section");

      // Expand accordion section if closed
      if (sectionId) {
        const sec = document.getElementById(sectionId);
        if (sec && sec.classList.contains("hidden")) {
          toggleSection(sectionId);
        }
      }

      // Scroll and highlight target
      if (targetId) {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.classList.remove("highlight-target");
          void target.offsetWidth; // force browser reflow for CSS re-trigger
          target.classList.add("highlight-target");

          if (typeof target.focus === "function") {
            target.focus();
            if (typeof target.select === "function") target.select();
          }

          setTimeout(() => {
            target.classList.remove("highlight-target");
          }, 2200);
        }
      }
    });
  }

  // Re-fit automatically when Tailwind CDN finishes styling or window resizes
  window.addEventListener("load", () => {
    fitToScreen();
    setTimeout(fitToScreen, 250);
  });
  window.addEventListener("resize", () => {
    if (!dragMoved) fitToScreen();
  });
  if (typeof ResizeObserver !== "undefined") {
    let lastVpWidth = 0;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.round(entry.contentRect.width);
        if (w > 0 && Math.abs(w - lastVpWidth) > 15) {
          lastVpWidth = w;
          fitToScreen();
        }
      }
    });
    ro.observe(viewport);
  }
}

function applyTransform() {
  const container = document.getElementById("diagram-container");
  if (container) {
    container.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
  }
  const zoomInd = document.getElementById("zoom-indicator");
  if (zoomInd) {
    zoomInd.textContent = `${Math.round(zoomLevel * 100)}%`;
  }
}

function fitToScreen() {
  const viewport = document.getElementById("diagram-viewport");
  const svg = document.getElementById("prisma-svg");
  if (!viewport || !svg) return;

  const vpWidth = viewport.clientWidth - 24;
  const vpHeight = viewport.clientHeight - 24;
  const svgWidth = parseFloat(svg.getAttribute("width")) || 1000;
  const svgHeight = parseFloat(svg.getAttribute("height")) || 800;

  if (vpWidth <= 0 || vpHeight <= 0 || svgWidth <= 0 || svgHeight <= 0) return;

  const scaleX = vpWidth / svgWidth;
  const scaleY = vpHeight / svgHeight;
  zoomLevel = Math.min(scaleX, scaleY, 1.35);

  panX = Math.max(8, (viewport.clientWidth - svgWidth * zoomLevel) / 2);
  panY = Math.max(8, (viewport.clientHeight - svgHeight * zoomLevel) / 2);
  applyTransform();
}

// BIND DOM EVENTS
function bindEvents() {
  // Option: Language
  const optLang = document.getElementById("opt-lang");
  if (optLang) {
    optLang.addEventListener("change", (e) => {
      state.options.lang = e.target.value;
      autoSave();
      renderDiagram();
      renderCharts();
    });
  }

  // Option: Theme
  const optTheme = document.getElementById("opt-theme");
  if (optTheme) {
    optTheme.addEventListener("change", (e) => {
      state.options.theme = e.target.value;
      syncTextColorControls();
      autoSave();
      renderDiagram();
      renderCharts();
    });
  }

  // Option: Font Family
  const optFontFamily = document.getElementById("opt-fontFamily");
  if (optFontFamily) {
    optFontFamily.addEventListener("change", (e) => {
      state.options.fontFamily = e.target.value;
      autoSave();
      renderDiagram();
      renderCharts();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          renderDiagram();
          renderCharts();
        });
      }
    });
  }

  // Option: Font Size
  const optFontSize = document.getElementById("opt-fontSize");
  if (optFontSize) {
    optFontSize.addEventListener("change", (e) => {
      state.options.fontSize = parseFloat(e.target.value) || 10;
      autoSave();
      renderDiagram();
    });
  }

  // Option: Border Width
  const optBorderWidth = document.getElementById("opt-borderWidth");
  if (optBorderWidth) {
    optBorderWidth.addEventListener("change", (e) => {
      state.options.borderWidth = parseFloat(e.target.value) || 1.0;
      autoSave();
      renderDiagram();
    });
  }

  // Option: Custom Color Pickers (Font, Borders/Arrows, Boxes, Headers, Stages)
  const applyCustomColor = (prop, hexVal) => {
    const clean = String(hexVal || "").trim();
    if (!clean) {
      state.options[prop] = "";
    } else if (/^#[0-9a-fA-F]{6}$/.test(clean)) {
      state.options[prop] = clean.toUpperCase();
    } else if (/^[0-9a-fA-F]{6}$/.test(clean)) {
      state.options[prop] = `#${clean.toUpperCase()}`;
    } else {
      return;
    }
    syncTextColorControls();
    autoSave();
    renderDiagram();
    renderCharts();
  };

  const colorProps = ["textColor", "borderColor", "boxBgColor", "otherBoxBgColor", "headerDbBg", "headerOtherBg", "stageBadgeBg"];
  colorProps.forEach(prop => {
    document.getElementById(`opt-${prop}`)?.addEventListener("input", (e) => {
      applyCustomColor(prop, e.target.value);
    });
    document.getElementById(`inp-${prop}Hex`)?.addEventListener("input", (e) => {
      const raw = e.target.value.trim();
      if (!raw) {
        applyCustomColor(prop, "");
      } else if (/^#?[0-9a-fA-F]{6}$/.test(raw)) {
        applyCustomColor(prop, raw);
      }
    });
  });

  document.querySelectorAll(".btn-text-color-preset").forEach(btn => {
    btn.addEventListener("click", () => {
      const hex = btn.getAttribute("data-color");
      if (hex) applyCustomColor("textColor", hex);
    });
  });

  document.querySelectorAll(".btn-custom-color-preset").forEach(btn => {
    btn.addEventListener("click", () => {
      const prop = btn.getAttribute("data-target-opt");
      const hex = btn.getAttribute("data-color");
      if (prop && hex) applyCustomColor(prop, hex);
    });
  });

  document.getElementById("btn-reset-textColor")?.addEventListener("click", () => {
    applyCustomColor("textColor", "");
  });

  document.querySelectorAll(".btn-reset-custom-color").forEach(btn => {
    btn.addEventListener("click", () => {
      const prop = btn.getAttribute("data-reset-opt");
      if (prop) applyCustomColor(prop, "");
    });
  });

  document.getElementById("btn-reset-all-colors")?.addEventListener("click", () => {
    colorProps.forEach(p => { state.options[p] = ""; });
    state.options.darkMode = false;
    syncTextColorControls();
    autoSave();
    renderDiagram();
    renderCharts();
    showToast("Cores restauradas para o padrão do tema.");
  });

  document.getElementById("btn-toggle-dark-diagram")?.addEventListener("click", () => {
    state.options.darkMode = !state.options.darkMode;
    // Clear manual overrides so the light/dark flip applies cleanly across every element in 1 click
    colorProps.forEach(p => { state.options[p] = ""; });
    syncTextColorControls();
    updateTransparencyPreviewClasses();
    autoSave();
    renderDiagram();
    renderCharts();
    showToast(state.options.darkMode
      ? "🌙 Modo Escuro ativado (otimizado para fundo escuro no Canva)!"
      : "☀️ Modo Claro ativado!");
  });

  // Option: Box Corner Radius
  const optBoxRadius = document.getElementById("opt-boxRadius");
  if (optBoxRadius) {
    optBoxRadius.addEventListener("input", (e) => {
      const r = parseInt(e.target.value, 10) || 0;
      state.options.boxRadius = r;
      const lbl = document.getElementById("lbl-boxRadius");
      if (lbl) lbl.textContent = `${r} px`;
      autoSave();
      renderDiagram();
    });
  }

  // Option Checkboxes
  const bindCheckbox = (id, prop) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("change", (e) => {
        state.options[prop] = e.target.checked;
        toggleConditionalCards();
        updateTransparencyPreviewClasses();
        autoSave();
        renderDiagram();
        renderCharts();
        fitToScreen();
      });
    }
  };

  bindCheckbox("chk-transparentBg", "transparentBg");
  bindCheckbox("chk-transparentBoxes", "transparentBoxes");
  bindCheckbox("chk-previous", "previous");
  bindCheckbox("chk-other", "other");
  bindCheckbox("chk-dbDetail", "dbDetail");
  bindCheckbox("chk-regDetail", "regDetail");
  bindCheckbox("chk-dataExtraction", "dataExtraction");
  bindCheckbox("chk-metaAnalysis", "metaAnalysis");
  bindCheckbox("chk-hideZero", "hideZero");
  bindCheckbox("chk-includeNew", "includeNew");
  bindCheckbox("chk-showFootnotes", "showFootnotes");

  // Preview View Switcher (Fluxograma vs Gráficos)
  document.getElementById("btn-view-diagram")?.addEventListener("click", () => switchPreviewView("diagram"));
  document.getElementById("btn-view-charts")?.addEventListener("click", () => switchPreviewView("charts"));

  // Chart Controls
  document.getElementById("chk-chart-pie-other")?.addEventListener("change", renderCharts);
  document.getElementById("opt-chart-pie-type")?.addEventListener("change", renderCharts);
  document.getElementById("chk-chart-funnel-other")?.addEventListener("change", renderCharts);
  document.getElementById("opt-chart-funnel-scale")?.addEventListener("change", renderCharts);
  document.getElementById("opt-chart-reasons-scope")?.addEventListener("change", renderCharts);

  document.querySelectorAll(".btn-export-chart-svg").forEach(btn => {
    btn.addEventListener("click", () => {
      const chartId = btn.getAttribute("data-chart");
      const baseName = btn.getAttribute("data-name") || "PRISMA_Chart";
      exportSvgElement(chartId, `${baseName}_${new Date().toISOString().slice(0, 10)}.svg`);
    });
  });
  document.querySelectorAll(".btn-export-chart-png").forEach(btn => {
    btn.addEventListener("click", () => {
      const chartId = btn.getAttribute("data-chart");
      const baseName = btn.getAttribute("data-name") || "PRISMA_Chart";
      exportPngElement(chartId, `${baseName}_300DPI_${new Date().toISOString().slice(0, 10)}.png`);
    });
  });

  // Style Presets Controls (Save / Apply / Delete visual themes like Canva vs Word)
  document.getElementById("opt-stylePreset")?.addEventListener("change", (e) => {
    const presetName = e.target.value;
    if (presetName) applyStylePreset(presetName);
  });
  document.getElementById("btn-save-preset")?.addEventListener("click", saveCurrentAsStylePreset);
  document.getElementById("btn-del-preset")?.addEventListener("click", deleteSelectedStylePreset);

  // Canva Data Table Copy & CSV Export Buttons
  document.querySelectorAll(".btn-copy-canva-table").forEach(btn => {
    btn.addEventListener("click", () => {
      copyCanvaTable(btn.getAttribute("data-table"));
    });
  });
  document.querySelectorAll(".btn-csv-canva-table").forEach(btn => {
    btn.addEventListener("click", () => {
      downloadCanvaCsv(btn.getAttribute("data-table"));
    });
  });

  // Number Inputs
  const numberInputs = [
    "previous_studies", "previous_reports",
    "database_results", "register_results",
    "website_results", "organisation_results", "citations_results",
    "duplicates", "excluded_automatic", "excluded_other",
    "records_screened", "records_excluded",
    "dbr_sought_reports", "dbr_notretrieved_reports", "dbr_assessed", "dbr_extraction_assessed",
    "other_sought_reports", "other_notretrieved_reports", "other_assessed",
    "new_studies", "new_reports",
    "total_studies", "total_reports",
    "total_studies_ma", "total_reports_ma"
  ];

  numberInputs.forEach(key => {
    const input = document.getElementById(`inp-${key}`);
    if (input) {
      input.addEventListener("input", (e) => {
        if (input.readOnly) return;
        state.data[key] = parseInt(e.target.value, 10) || 0;
        recalculateFlowMath();
        autoSave();
        renderDiagram();
      });
    }
  });

  // Dynamic Add Buttons
  document.getElementById("btn-add-db")?.addEventListener("click", () => {
    state.data.databases.push({ name: `Database ${state.data.databases.length + 1}`, count: 0 });
    renderFormLists();
    recalculateFlowMath();
    autoSave();
    renderDiagram();
  });

  document.getElementById("btn-add-reg")?.addEventListener("click", () => {
    state.data.registers.push({ name: `Register ${state.data.registers.length + 1}`, count: 0 });
    renderFormLists();
    recalculateFlowMath();
    autoSave();
    renderDiagram();
  });

  document.getElementById("btn-add-screen-reason")?.addEventListener("click", () => {
    if (!state.data.screening_reasons) state.data.screening_reasons = [];
    state.data.screening_reasons.push({ reason: `Screening Reason ${state.data.screening_reasons.length + 1}`, count: 0 });
    renderFormLists();
    recalculateFlowMath();
    autoSave();
    renderDiagram();
  });

  document.getElementById("btn-add-dbr-reason")?.addEventListener("click", () => {
    state.data.dbr_reasons.push({ reason: `Reason ${state.data.dbr_reasons.length + 1}`, count: 0 });
    renderFormLists();
    recalculateFlowMath();
    autoSave();
    renderDiagram();
  });

  document.getElementById("btn-add-extraction-reason")?.addEventListener("click", () => {
    if (!state.data.extraction_reasons) state.data.extraction_reasons = [];
    state.data.extraction_reasons.push({ reason: `Extraction Reason ${state.data.extraction_reasons.length + 1}`, count: 0 });
    renderFormLists();
    recalculateFlowMath();
    autoSave();
    renderDiagram();
    fitToScreen();
  });

  document.getElementById("btn-add-other-reason")?.addEventListener("click", () => {
    state.data.other_reasons.push({ reason: `Reason ${state.data.other_reasons.length + 1}`, count: 0 });
    renderFormLists();
    recalculateFlowMath();
    autoSave();
    renderDiagram();
  });

  // Dynamic Item Inputs Delegation
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.classList.contains("db-name-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.databases[idx].name = t.value;
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("db-count-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.databases[idx].count = parseInt(t.value, 10) || 0;
      recalculateFlowMath();
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("reg-name-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.registers[idx].name = t.value;
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("reg-count-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.registers[idx].count = parseInt(t.value, 10) || 0;
      recalculateFlowMath();
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("screen-reason-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.screening_reasons[idx].reason = t.value;
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("screen-count-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.screening_reasons[idx].count = parseInt(t.value, 10) || 0;
      recalculateFlowMath();
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("dbr-reason-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.dbr_reasons[idx].reason = t.value;
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("dbr-count-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.dbr_reasons[idx].count = parseInt(t.value, 10) || 0;
      recalculateFlowMath();
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("extraction-reason-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.extraction_reasons[idx].reason = t.value;
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("extraction-count-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.extraction_reasons[idx].count = parseInt(t.value, 10) || 0;
      recalculateFlowMath();
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("other-reason-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.other_reasons[idx].reason = t.value;
      autoSave();
      renderDiagram();
    } else if (t.classList.contains("other-count-input")) {
      const idx = parseInt(t.getAttribute("data-idx"), 10);
      state.data.other_reasons[idx].count = parseInt(t.value, 10) || 0;
      recalculateFlowMath();
      autoSave();
      renderDiagram();
    }
  });

  // Dynamic Item Delete and Reorder Delegation
  document.addEventListener("click", (e) => {
    // 1. REORDER UP
    const btnUpDb = e.target.closest(".btn-move-db-up");
    if (btnUpDb) {
      const idx = parseInt(btnUpDb.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.databases, idx, idx - 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnUpReg = e.target.closest(".btn-move-reg-up");
    if (btnUpReg) {
      const idx = parseInt(btnUpReg.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.registers, idx, idx - 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnUpScreen = e.target.closest(".btn-move-screen-up");
    if (btnUpScreen) {
      const idx = parseInt(btnUpScreen.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.screening_reasons, idx, idx - 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnUpDbr = e.target.closest(".btn-move-dbr-up");
    if (btnUpDbr) {
      const idx = parseInt(btnUpDbr.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.dbr_reasons, idx, idx - 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnUpExt = e.target.closest(".btn-move-extraction-up");
    if (btnUpExt) {
      const idx = parseInt(btnUpExt.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.extraction_reasons, idx, idx - 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnUpOther = e.target.closest(".btn-move-other-up");
    if (btnUpOther) {
      const idx = parseInt(btnUpOther.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.other_reasons, idx, idx - 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }

    // 2. REORDER DOWN
    const btnDownDb = e.target.closest(".btn-move-db-down");
    if (btnDownDb) {
      const idx = parseInt(btnDownDb.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.databases, idx, idx + 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDownReg = e.target.closest(".btn-move-reg-down");
    if (btnDownReg) {
      const idx = parseInt(btnDownReg.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.registers, idx, idx + 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDownScreen = e.target.closest(".btn-move-screen-down");
    if (btnDownScreen) {
      const idx = parseInt(btnDownScreen.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.screening_reasons, idx, idx + 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDownDbr = e.target.closest(".btn-move-dbr-down");
    if (btnDownDbr) {
      const idx = parseInt(btnDownDbr.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.dbr_reasons, idx, idx + 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDownExt = e.target.closest(".btn-move-extraction-down");
    if (btnDownExt) {
      const idx = parseInt(btnDownExt.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.extraction_reasons, idx, idx + 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDownOther = e.target.closest(".btn-move-other-down");
    if (btnDownOther) {
      const idx = parseInt(btnDownOther.getAttribute("data-idx"), 10);
      swapArrayItems(state.data.other_reasons, idx, idx + 1);
      renderFormLists();
      autoSave();
      renderDiagram();
      return;
    }

    // 3. DELETE ITEMS
    const btnDelDb = e.target.closest(".btn-del-db");
    if (btnDelDb) {
      const idx = parseInt(btnDelDb.getAttribute("data-idx"), 10);
      state.data.databases.splice(idx, 1);
      renderFormLists();
      recalculateFlowMath();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDelReg = e.target.closest(".btn-del-reg");
    if (btnDelReg) {
      const idx = parseInt(btnDelReg.getAttribute("data-idx"), 10);
      state.data.registers.splice(idx, 1);
      renderFormLists();
      recalculateFlowMath();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDelScreen = e.target.closest(".btn-del-screen-reason");
    if (btnDelScreen) {
      const idx = parseInt(btnDelScreen.getAttribute("data-idx"), 10);
      state.data.screening_reasons.splice(idx, 1);
      renderFormLists();
      recalculateFlowMath();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDelDbr = e.target.closest(".btn-del-dbr-reason");
    if (btnDelDbr) {
      const idx = parseInt(btnDelDbr.getAttribute("data-idx"), 10);
      state.data.dbr_reasons.splice(idx, 1);
      renderFormLists();
      recalculateFlowMath();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDelExt = e.target.closest(".btn-del-extraction-reason");
    if (btnDelExt) {
      const idx = parseInt(btnDelExt.getAttribute("data-idx"), 10);
      state.data.extraction_reasons.splice(idx, 1);
      renderFormLists();
      recalculateFlowMath();
      autoSave();
      renderDiagram();
      return;
    }
    const btnDelOther = e.target.closest(".btn-del-other-reason");
    if (btnDelOther) {
      const idx = parseInt(btnDelOther.getAttribute("data-idx"), 10);
      state.data.other_reasons.splice(idx, 1);
      renderFormLists();
      recalculateFlowMath();
      autoSave();
      renderDiagram();
      return;
    }

    // 4. LOAD OR DELETE DETECTED PROJECTS
    const btnLoadProj = e.target.closest(".btn-load-proj");
    if (btnLoadProj) {
      const key = btnLoadProj.getAttribute("data-key");
      loadProjectFromKey(key);
      return;
    }
    const btnDelProj = e.target.closest(".btn-del-proj");
    if (btnDelProj) {
      const key = btnDelProj.getAttribute("data-key");
      if (confirm("Deseja realmente remover esta versão salva do navegador?")) {
        localStorage.removeItem(key);
        renderSavedProjectsList();
        showToast("Versão excluída do armazenamento local.");
      }
      return;
    }
  });

  // Automatic Sum Calculators
  document.getElementById("btn-sum-dbs")?.addEventListener("click", () => {
    const sum = state.data.databases.reduce((acc, curr) => acc + (parseInt(curr.count, 10) || 0), 0);
    state.data.database_results = sum;
    const inp = document.getElementById("inp-database_results");
    if (inp) inp.value = sum;
    autoSave();
    renderDiagram();
    showToast(`Databases total calculated: ${sum}`);
  });

  document.getElementById("btn-sum-regs")?.addEventListener("click", () => {
    const sum = state.data.registers.reduce((acc, curr) => acc + (parseInt(curr.count, 10) || 0), 0);
    state.data.register_results = sum;
    const inp = document.getElementById("inp-register_results");
    if (inp) inp.value = sum;
    autoSave();
    renderDiagram();
    showToast(`Registers total calculated: ${sum}`);
  });

  document.getElementById("btn-sum-screen-reasons")?.addEventListener("click", () => {
    if (state.data.screening_reasons && state.data.screening_reasons.length > 0) {
      const sum = state.data.screening_reasons.reduce((acc, curr) => acc + (parseInt(curr.count, 10) || 0), 0);
      state.data.records_excluded = sum;
      const inp = document.getElementById("inp-records_excluded");
      if (inp) inp.value = sum;
      autoSave();
      renderDiagram();
      showToast(`Total excluded records calculated from reasons: ${sum}`);
    }
  });

  document.getElementById("btn-calc-screened")?.addEventListener("click", () => {
    const totalIdent = (state.data.database_results || 0) + (state.data.register_results || 0);
    const totalRemoved = (state.data.duplicates || 0) + (state.data.excluded_automatic || 0) + (state.data.excluded_other || 0);
    const screened = Math.max(0, totalIdent - totalRemoved);
    state.data.records_screened = screened;
    const inp = document.getElementById("inp-records_screened");
    if (inp) inp.value = screened;
    autoSave();
    renderDiagram();
    showToast(`Screened records calculated: ${screened}`);
  });

  // Cloud Modal Open & Close
  const cloudModal = document.getElementById("cloud-modal");
  document.getElementById("btn-cloud-modal")?.addEventListener("click", () => {
    prepareCloudModal();
    cloudModal?.classList.remove("hidden");
  });
  document.getElementById("btn-close-modal")?.addEventListener("click", () => {
    cloudModal?.classList.add("hidden");
  });
  document.getElementById("btn-dismiss-modal")?.addEventListener("click", () => {
    cloudModal?.classList.add("hidden");
  });

  // Copy Cloud URL
  document.getElementById("btn-copy-url")?.addEventListener("click", () => {
    const urlInput = document.getElementById("inp-cloud-url");
    if (urlInput) {
      urlInput.select();
      navigator.clipboard.writeText(urlInput.value).then(() => {
        const txt = document.getElementById("txt-copy-url");
        if (txt) {
          txt.textContent = "Copied!";
          setTimeout(() => { txt.textContent = "Copy"; }, 2000);
        }
        showToast("Permanent cloud link copied to clipboard!");
      });
    }
  });

  // Save/Load Cloud ID
  document.getElementById("btn-save-cloud")?.addEventListener("click", saveCloudById);
  document.getElementById("btn-load-cloud")?.addEventListener("click", loadCloudById);
  document.getElementById("btn-restore-hash")?.addEventListener("click", restoreFromHashInput);
  document.getElementById("btn-refresh-projects")?.addEventListener("click", async () => {
    await syncFromCloudOnStartup({ forcePull: true, silent: false });
    renderSavedProjectsList();
  });

  // GitHub Sync Controls
  document.getElementById("btn-gh-save-sync")?.addEventListener("click", handleGitHubSaveAndSync);
  document.getElementById("btn-gh-pull")?.addEventListener("click", handleGitHubPullNow);
  document.getElementById("btn-gh-clear-token")?.addEventListener("click", handleGitHubClearToken);
  document.getElementById("btn-gh-toggle-token")?.addEventListener("click", () => {
    const inp = document.getElementById("inp-gh-token");
    if (inp) inp.type = inp.type === "password" ? "text" : "password";
  });

  // File Download / Upload
  document.getElementById("btn-download-json")?.addEventListener("click", downloadJsonProject);
  document.getElementById("inp-load-file")?.addEventListener("change", handleFileUpload);

  // Export Dropdown Menu
  const exportBtn = document.getElementById("btn-export-menu");
  const exportMenu = document.getElementById("export-menu");
  if (exportBtn && exportMenu) {
    exportBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      exportMenu.classList.toggle("hidden");
    });
    document.addEventListener("click", (e) => {
      if (!exportBtn.contains(e.target) && !exportMenu.contains(e.target)) {
        exportMenu.classList.add("hidden");
      }
    });
  }

  // Export Actions
  document.getElementById("btn-export-svg")?.addEventListener("click", () => {
    exportSvgFile();
    exportMenu?.classList.add("hidden");
  });
  document.getElementById("btn-export-png")?.addEventListener("click", () => {
    exportPngFile();
    exportMenu?.classList.add("hidden");
  });
  document.getElementById("btn-copy-png")?.addEventListener("click", () => {
    copyPngToClipboard();
    exportMenu?.classList.add("hidden");
  });
  document.getElementById("btn-print-pdf")?.addEventListener("click", () => {
    window.print();
    exportMenu?.classList.add("hidden");
  });
  document.getElementById("btn-export-csv")?.addEventListener("click", () => {
    exportCsvFile();
    exportMenu?.classList.add("hidden");
  });

  // Reset Button
  document.getElementById("btn-reset")?.addEventListener("click", () => {
    if (confirm("Reset flowchart to official PRISMA 2020 defaults?")) {
      localStorage.removeItem("prisma2020_nathan_state");
      window.location.hash = "";
      location.reload();
    }
  });
}

// ACCORDION SECTION TOGGLE
function toggleSection(sectionId) {
  const el = document.getElementById(sectionId);
  const icon = document.getElementById(`icon-${sectionId}`);
  if (el) {
    el.classList.toggle("hidden");
    if (icon) {
      icon.style.transform = el.classList.contains("hidden") ? "rotate(180deg)" : "rotate(0deg)";
    }
  }
}

// PREPARE CLOUD PERMANENT URL
function prepareCloudModal() {
  const payload = {
    id: currentActiveProject || "revisao-nathan",
    savedAt: new Date(lastLoadedTimestamp || Date.now()).toISOString(),
    state: state
  };
  const compressed = LZString.compressToEncodedURIComponent(JSON.stringify(payload));
  const baseUrl = window.location.href.split("#")[0];
  const fullUrl = `${baseUrl}#data=${compressed}`;
  const inp = document.getElementById("inp-cloud-url");
  if (inp) inp.value = fullUrl;

  const idInput = document.getElementById("inp-cloud-id");
  if (idInput && !idInput.value) {
    idInput.value = currentActiveProject || "revisao-nathan";
  }

  // Populate GitHub Sync fields
  const ghCfg = getGitHubSyncConfig();
  const inpGhRepo = document.getElementById("inp-gh-repo");
  const inpGhBranch = document.getElementById("inp-gh-branch");
  const inpGhToken = document.getElementById("inp-gh-token");
  if (inpGhRepo) inpGhRepo.value = `${ghCfg.owner}/${ghCfg.repo}`;
  if (inpGhBranch) inpGhBranch.value = ghCfg.branch;
  if (inpGhToken) inpGhToken.value = ghCfg.token;

  if (ghCfg.token) {
    updateGitHubModalStatus("success", `<i class="fa-solid fa-key mr-1"></i> Token salvo neste navegador. Pronto para sincronizar com <strong>${escapeHtml(ghCfg.owner)}/${escapeHtml(ghCfg.repo)}</strong> (${escapeHtml(ghCfg.filePath)}).`);
  } else {
    updateGitHubModalStatus("warn", `<i class="fa-solid fa-circle-info mr-1"></i> <strong>Modo somente leitura:</strong> o app já lê <code>${escapeHtml(ghCfg.filePath)}</code> do GitHub automaticamente. Cole um Token (PAT) abaixo para também <strong>salvar alterações</strong> diretamente no repositório.`);
  }

  renderSavedProjectsList();
}

async function handleGitHubSaveAndSync() {
  const repoVal = (document.getElementById("inp-gh-repo")?.value || "").trim();
  const branchVal = (document.getElementById("inp-gh-branch")?.value || "main").trim();
  const tokenVal = (document.getElementById("inp-gh-token")?.value || "").trim();

  const parts = repoVal.split("/").map(s => s.trim()).filter(Boolean);
  if (parts.length !== 2) {
    updateGitHubModalStatus("error", "Informe o repositório no formato <code>usuario/repositorio</code>.");
    return;
  }

  saveGitHubSyncConfig({
    owner: parts[0],
    repo: parts[1],
    branch: branchVal || "main",
    filePath: DEFAULT_GH_CONFIG.filePath,
    token: tokenVal
  });

  if (!tokenVal) {
    updateGitHubModalStatus("warn", "Configuração de repositório salva (sem token — apenas leitura).");
    return;
  }

  updateGitHubModalStatus("info", `<i class="fa-solid fa-spinner fa-spin mr-1"></i> Salvando projeto atual no GitHub...`);

  const projId = currentActiveProject || "revisao-nathan";
  const nowIso = new Date().toISOString();
  lastLoadedTimestamp = new Date(nowIso).getTime();
  hasLocalSavedData = true;
  const payload = {
    id: projId,
    savedAt: nowIso,
    state: JSON.parse(JSON.stringify(state))
  };
  localStorage.setItem(`prisma2020_cloud_${projId}`, JSON.stringify(payload));
  localStorage.setItem("prisma2020_nathan_state", JSON.stringify(payload));
  localStorage.setItem("prisma2020_active_project", projId);

  await syncProjectToCloud(projId, payload, { silent: false });
}

async function handleGitHubPullNow() {
  const repoVal = (document.getElementById("inp-gh-repo")?.value || "").trim();
  const branchVal = (document.getElementById("inp-gh-branch")?.value || "main").trim();
  const parts = repoVal.split("/").map(s => s.trim()).filter(Boolean);
  if (parts.length === 2) {
    saveGitHubSyncConfig({ owner: parts[0], repo: parts[1], branch: branchVal || "main" });
  }
  updateGitHubModalStatus("info", `<i class="fa-solid fa-spinner fa-spin mr-1"></i> Buscando <code>prisma-data.json</code> no GitHub...`);
  const ok = await syncFromCloudOnStartup({ forcePull: true, silent: false });
  if (ok) {
    updateGitHubModalStatus("success", `<i class="fa-solid fa-circle-check mr-1"></i> Dados carregados com sucesso do GitHub (${new Date().toLocaleTimeString()}).`);
  } else {
    updateGitHubModalStatus("error", `<i class="fa-solid fa-triangle-exclamation mr-1"></i> Não foi possível encontrar <code>prisma-data.json</code> no repositório.`);
  }
}

function handleGitHubClearToken() {
  saveGitHubSyncConfig({ token: "" });
  const inpGhToken = document.getElementById("inp-gh-token");
  if (inpGhToken) inpGhToken.value = "";
  updateGitHubModalStatus("warn", "Token removido deste navegador.");
  updateCloudBadge("local", "Salvo localmente");
}

// SWITCH MODAL TABS
function switchModalTab(tab) {
  const tabs = ['github', 'url', 'cloud', 'file'];
  tabs.forEach(t => {
    const btn = document.getElementById(`tab-btn-${t}`);
    const content = document.getElementById(`tab-content-${t}`);
    if (btn && content) {
      if (t === tab) {
        btn.className = "modal-tab active-tab flex-1 py-3 text-center border-b-2 border-indigo-600 text-indigo-600 font-semibold";
        content.classList.remove("hidden");
      } else {
        btn.className = "modal-tab flex-1 py-3 text-center border-b-2 border-transparent text-slate-500 hover:text-slate-800 font-semibold";
        content.classList.add("hidden");
      }
    }
  });
  if (tab === 'cloud') {
    renderSavedProjectsList();
  }
}

// CLOUD & LOCALSTORAGE PROJECT ID SAVE & LOAD
async function saveCloudById() {
  const idInput = document.getElementById("inp-cloud-id");
  const id = idInput?.value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  if (!id) {
    alert("Por favor, digite um nome/ID para o projeto (ex: revisao-nathan-2026)");
    return;
  }
  const nowIso = new Date().toISOString();
  lastLoadedTimestamp = new Date(nowIso).getTime();
  hasLocalSavedData = true;

  const payload = {
    id: id,
    savedAt: nowIso,
    state: JSON.parse(JSON.stringify(state))
  };
  localStorage.setItem(`prisma2020_cloud_${id}`, JSON.stringify(payload));
  localStorage.setItem("prisma2020_nathan_state", JSON.stringify(payload));
  localStorage.setItem("prisma2020_active_project", id);
  currentActiveProject = id;
  updateActiveProjectLabel();
  updateUrlHashFromState(payload);
  renderSavedProjectsList();
  renderHeaderProjectsList();

  const msg = document.getElementById("cloud-sync-msg");
  if (msg) {
    msg.className = "text-xs font-semibold text-indigo-600 block";
    msg.innerHTML = `<i class="fa-solid fa-cloud-arrow-up animate-bounce mr-1"></i> Sincronizando projeto <strong>${escapeHtml(id)}</strong> na nuvem...`;
  }

  const synced = await syncProjectToCloud(id, payload, { silent: false });
  if (msg) {
    msg.className = "text-xs font-semibold text-emerald-600 block";
    msg.innerHTML = `<i class="fa-solid fa-circle-check mr-1"></i> Projeto salvo ${synced ? "na nuvem e localmente" : "localmente"} sob o ID: <strong>${escapeHtml(id)}</strong>!`;
  }
}

async function loadCloudById() {
  const idInput = document.getElementById("inp-cloud-id");
  const id = idInput?.value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  if (!id) {
    alert("Por favor, digite o nome/ID do projeto para carregar.");
    return;
  }
  const msg = document.getElementById("cloud-sync-msg");
  if (msg) {
    msg.className = "text-xs font-semibold text-indigo-600 block";
    msg.innerHTML = `<i class="fa-solid fa-cloud-arrow-down animate-bounce mr-1"></i> Buscando projeto <strong>${escapeHtml(id)}</strong> na nuvem...`;
  }
  await loadProjectFromKey(`prisma2020_cloud_${id}`);
  if (msg) {
    msg.classList.add("hidden");
  }
}

// FILE DOWNLOAD / IMPORT (.json / .prisma / .csv)
function downloadJsonProject() {
  const jsonStr = JSON.stringify(state, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `PRISMA2020_${new Date().toISOString().slice(0, 10)}.prisma`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Project file downloaded successfully!");
}

function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  if (file.name.endsWith(".csv")) {
    reader.onload = (event) => {
      parsePrismaCsv(event.target.result);
    };
    reader.readAsText(file);
  } else {
    reader.onload = (event) => {
      try {
        const loaded = JSON.parse(event.target.result);
        let stateToLoad = null;
        if (loaded && loaded.projects && typeof loaded.projects === "object") {
          const activeId = loaded.activeProject || Object.keys(loaded.projects)[0];
          Object.entries(loaded.projects).forEach(([pid, proj]) => {
            if (proj && (proj.state || proj.data)) {
              localStorage.setItem(`prisma2020_cloud_${pid}`, JSON.stringify(proj));
            }
          });
          if (activeId && loaded.projects[activeId]) {
            currentActiveProject = activeId;
            localStorage.setItem("prisma2020_active_project", activeId);
            updateActiveProjectLabel();
            stateToLoad = loaded.projects[activeId].state || loaded.projects[activeId];
          }
        } else if (loaded && loaded.state && loaded.state.options && loaded.state.data) {
          if (loaded.id) {
            currentActiveProject = loaded.id;
            localStorage.setItem("prisma2020_active_project", loaded.id);
            updateActiveProjectLabel();
          }
          stateToLoad = loaded.state;
        } else if (loaded && loaded.options && loaded.data) {
          stateToLoad = loaded;
        }

        if (stateToLoad && stateToLoad.options && stateToLoad.data) {
          Object.assign(state.options, stateToLoad.options);
          Object.assign(state.data, stateToLoad.data);
          renderFormLists();
          syncUIFromState();
          autoSave();
          renderDiagram();
          fitToScreen();
          showToast("Project imported successfully!");
          document.getElementById("cloud-modal")?.classList.add("hidden");
        } else {
          alert("Invalid file format. Please upload a .prisma or .json project file.");
        }
      } catch (err) {
        alert("Invalid file format. Please upload a .prisma or .json project file.");
      }
    };
    reader.readAsText(file);
  }
}

// CSV IMPORT / EXPORT (PRISMA2020 R Package Compatible)
function parsePrismaCsv(csvContent) {
  const lines = csvContent.split(/\r?\n/);
  if (lines.length < 2) return;

  lines.forEach(line => {
    const parts = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    if (parts.length >= 8) {
      const varName = parts[0].trim().replace(/^"|"$/g, '');
      const nVal = parts[7].trim().replace(/^"|"$/g, '');

      if (varName in state.data) {
        state.data[varName] = isNaN(nVal) ? nVal : parseInt(nVal, 10);
      }
      if (varName === "database_specific_results" && nVal && nVal.includes(",")) {
        state.data.databases = parseSemicolonList(nVal);
      }
      if (varName === "register_specific_results" && nVal && nVal.includes(",")) {
        state.data.registers = parseSemicolonList(nVal);
      }
      if (varName === "dbr_excluded" && nVal && nVal.includes(",")) {
        state.data.dbr_reasons = parseSemicolonList(nVal, "reason");
      }
      if (varName === "other_excluded" && nVal && nVal.includes(",")) {
        state.data.other_reasons = parseSemicolonList(nVal, "reason");
      }
    }
  });

  renderFormLists();
  syncUIFromState();
  autoSave();
  renderDiagram();
  fitToScreen();
  showToast("PRISMA CSV imported successfully!");
  document.getElementById("cloud-modal")?.classList.add("hidden");
}

function parseSemicolonList(str, labelKey = "name") {
  const items = str.split(";");
  const result = [];
  items.forEach(item => {
    const parts = item.split(",");
    if (parts.length >= 2) {
      const name = parts[0].trim();
      const count = parseInt(parts[1].trim(), 10) || 0;
      result.push({ [labelKey]: name, count: count });
    }
  });
  return result;
}

function exportCsvFile() {
  const dbsString = state.data.databases.map(d => `${d.name}, ${d.count}`).join("; ");
  const regsString = state.data.registers.map(r => `${r.name}, ${r.count}`).join("; ");
  const dbrExString = state.data.dbr_reasons.map(r => `${r.reason}, ${r.count}`).join("; ");
  const otherExString = state.data.other_reasons.map(r => `${r.reason}, ${r.count}`).join("; ");

  const rows = [
    ["data","node","box","description","boxtext","tooltips","url","n"],
    ["previous_studies","node5","box1","Studies included in previous version of review","Studies included in previous version of review","Studies included in previous version of review","previous_studies.html",state.data.previous_studies],
    ["previous_reports","NA","box1","Reports of studies included in previous version of review","Reports of studies included in previous version of review","NA","previous_reports.html",state.data.previous_reports],
    ["database_results","node7","box2","Records identified from: Databases","Databases","Records identified from: Databases and Registers","database_results.html",state.data.database_results],
    ["database_specific_results","NA","box2","Records identified from: specific databases","Specific Databases","NA","database_results.html",`"${dbsString}"`],
    ["register_results","NA","box2","Records identified from: Registers","Registers","NA","NA",state.data.register_results],
    ["register_specific_results","NA","box2","Records identified from: specific registers","Specific Registers","NA","database_results.html",`"${regsString}"`],
    ["website_results","node17","box11","Records identified from: Websites","Websites","Records identified from: Websites, Organisations and Citation Searching","website_results.html",state.data.website_results],
    ["organisation_results","","box11","Records identified from: Organisations","Organisations","NA","NA",state.data.organisation_results],
    ["citations_results","NA","box11","Records identified from: Citation searching","Citation searching","NA","NA",state.data.citations_results],
    ["duplicates","node8","box3","Duplicate records","Duplicate records","Duplicate records","duplicates.html",state.data.duplicates],
    ["excluded_automatic","NA","box3","Records marked as ineligible by automation tools","Records marked as ineligible by automation tools","NA","NA",state.data.excluded_automatic],
    ["excluded_other","NA","box3","Records removed for other reasons","Records removed for other reasons","NA","NA",state.data.excluded_other],
    ["records_screened","node9","box4","Records screened (databases and registers)","Records screened","Records screened (databases and registers)","records_screened.html",state.data.records_screened],
    ["records_excluded","node10","box5","Records excluded (databases and registers)","Records excluded","Records excluded (databases and registers)","records_excluded.html",state.data.records_excluded],
    ["dbr_sought_reports","node11","box6","Reports sought for retrieval (databases and registers)","Reports sought for retrieval","Reports sought for retrieval (databases and registers)","dbr_sought_reports.html",state.data.dbr_sought_reports],
    ["dbr_notretrieved_reports","node12","box7","Reports not retrieved (databases and registers)","Reports not retrieved","Reports not retrieved (databases and registers)","dbr_notretrieved_reports.html",state.data.dbr_notretrieved_reports],
    ["other_sought_reports","node18","box12","Reports sought for retrieval (other)","Reports sought for retrieval","Reports sought for retrieval (other)","other_sought_reports.html",state.data.other_sought_reports],
    ["other_notretrieved_reports","node19","box13","Reports not retrieved (other)","Reports not retrieved","Reports not retrieved (other)","other_notretrieved_reports.html",state.data.other_notretrieved_reports],
    ["dbr_assessed","node13","box8","Reports assessed for eligibility (databases and registers)","Reports assessed for eligibility","Reports assessed for eligibility (databases and registers)","dbr_assessed.html",state.data.dbr_assessed],
    ["dbr_excluded","node14","box9","Reports excluded (databases and registers)","Reports excluded","Reports excluded (databases and registers)","dbrexcludedrecords.html",`"${dbrExString}"`],
    ["other_assessed","node20","box14","Reports assessed for eligibility (other)","Reports assessed for eligibility","Reports assessed for eligibility (other)","other_assessed.html",state.data.other_assessed],
    ["other_excluded","node21","box15","Reports excluded (other)","Reports excluded","Reports excluded (other)","other_excluded.html",`"${otherExString}"`],
    ["new_studies","node15","box10","New studies included in review","New studies included in review","New studies included in review","new_studies.html",state.data.new_studies],
    ["new_reports","NA","box10","Reports of new included studies","Reports of new included studies","NA","NA",state.data.new_reports],
    ["total_studies","node22","box16","Total studies included in review","Total studies included in review","Total studies included in review","total_studies.html",state.data.total_studies],
    ["total_reports","NA","box16","Reports of total included studies","Reports of total included studies","NA","NA",state.data.total_reports],
    ["total_studies_ma","node23","box17","Total studies included in meta-analysis","Total studies included in meta-analysis","Total studies included in meta-analysis","total_studies_meta_analysis.html",state.data.total_studies_ma],
    ["total_reports_ma","NA","box17","Reports of total included studies in meta-analysis","Reports of total included studies in meta-analysis","NA","NA",state.data.total_reports_ma]
  ];

  const csvContent = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `PRISMA2020_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("PRISMA 2020 R-compatible CSV exported!");
}

// =========================================================================
// TYPOGRAPHY, TRANSPARENCY & VIEW SWITCHER HELPERS
// =========================================================================
const FONT_FAMILIES = {
  system: "-apple-system, BlinkMacSystemFont, Arial, sans-serif",
  poppins: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
  inter: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  roboto: "'Roboto', -apple-system, BlinkMacSystemFont, sans-serif",
  times: "'Times New Roman', Georgia, serif",
  merriweather: "'Merriweather', Georgia, serif"
};

const GOOGLE_FONT_URLS = {
  poppins: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap",
  inter: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap",
  roboto: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap",
  merriweather: "https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap"
};

const inlinedFontCssCache = {};

async function getInlinedFontStyle(fontKey) {
  const url = GOOGLE_FONT_URLS[fontKey];
  if (!url) return "";
  if (inlinedFontCssCache[fontKey] !== undefined) {
    return inlinedFontCssCache[fontKey];
  }
  try {
    const cssRes = await fetch(url);
    if (!cssRes.ok) {
      inlinedFontCssCache[fontKey] = "";
      return "";
    }
    let cssText = await cssRes.text();
    const urlMatches = Array.from(cssText.matchAll(/url\((https:\/\/[^)]+)\)/g));
    const replacements = await Promise.all(
      urlMatches.map(async (m) => {
        try {
          const fontRes = await fetch(m[1]);
          if (!fontRes.ok) return null;
          const blob = await fontRes.blob();
          const dataUrl = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
          });
          return { raw: m[0], dataUrl: `url(${dataUrl})` };
        } catch (e) {
          return null;
        }
      })
    );
    replacements.forEach(rep => {
      if (rep && rep.dataUrl) {
        cssText = cssText.split(rep.raw).join(rep.dataUrl);
      }
    });
    inlinedFontCssCache[fontKey] = cssText;
    return cssText;
  } catch (e) {
    inlinedFontCssCache[fontKey] = "";
    return "";
  }
}

async function prepareSvgSourceForExport(svgEl) {
  const serializer = new XMLSerializer();
  let source = serializer.serializeToString(svgEl);
  if (!source.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
    source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  const fontKey = state.options.fontFamily || "system";
  const fontCss = await getInlinedFontStyle(fontKey);
  if (fontCss) {
    const styleTag = `<style type="text/css"><![CDATA[${fontCss}]]></style>`;
    if (source.includes("</defs>")) {
      source = source.replace("</defs>", `${styleTag}</defs>`);
    } else {
      source = source.replace(/(<svg[^>]*>)/, `$1<defs>${styleTag}</defs>`);
    }
  }
  return source;
}

function updateTransparencyPreviewClasses() {
  const isTransparent = !!state.options.transparentBg;
  const isDark = !!state.options.darkMode;
  const svg = document.getElementById("prisma-svg");
  const viewport = document.getElementById("diagram-viewport");
  if (svg) {
    svg.classList.toggle("bg-white", !isTransparent && !isDark);
    svg.classList.toggle("bg-transparent", isTransparent || isDark);
  }
  if (viewport) {
    viewport.classList.toggle("checkerboard-bg", isTransparent && !isDark);
    viewport.classList.toggle("checkerboard-dark", isTransparent && isDark);
    viewport.style.backgroundColor = (!isTransparent && isDark) ? "#0b1120" : "";
  }
  ["chart-pie-wrap", "chart-funnel-wrap", "chart-reasons-wrap"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.toggle("bg-white", !isTransparent && !isDark);
      el.classList.toggle("checkerboard-bg", isTransparent && !isDark);
      el.classList.toggle("checkerboard-dark", isTransparent && isDark);
      el.style.backgroundColor = (!isTransparent && isDark) ? "#0b1120" : "";
    }
  });
}

function switchPreviewView(view) {
  const diagVp = document.getElementById("diagram-viewport");
  const chartsVp = document.getElementById("charts-viewport");
  const zoomCtrl = document.getElementById("diagram-zoom-controls");
  const hint = document.getElementById("preview-hint-text");
  const btnDiag = document.getElementById("btn-view-diagram");
  const btnCharts = document.getElementById("btn-view-charts");

  if (view === "charts") {
    diagVp?.classList.add("hidden");
    chartsVp?.classList.remove("hidden");
    zoomCtrl?.classList.add("hidden");
    if (hint) hint.style.display = "none";
    if (btnDiag) btnDiag.className = "px-2.5 py-1 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5";
    if (btnCharts) btnCharts.className = "px-2.5 py-1 text-xs font-semibold rounded-md bg-white text-indigo-700 shadow-xs transition flex items-center gap-1.5";
    renderCharts();
  } else {
    chartsVp?.classList.add("hidden");
    diagVp?.classList.remove("hidden");
    zoomCtrl?.classList.remove("hidden");
    if (hint) hint.style.display = "";
    if (btnDiag) btnDiag.className = "px-2.5 py-1 text-xs font-semibold rounded-md bg-white text-indigo-700 shadow-xs transition flex items-center gap-1.5";
    if (btnCharts) btnCharts.className = "px-2.5 py-1 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5";
    fitToScreen();
  }
}

// VECTOR SVG EXPORT (Supports Flowchart & Charts + Embedded Webfonts + Transparency)
async function exportSvgElement(svgId, filename) {
  const svgEl = document.getElementById(svgId);
  if (!svgEl) return;
  const source = await prepareSvgSourceForExport(svgEl);
  const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Vector SVG downloaded successfully!");
}

function exportSvgFile() {
  exportSvgElement("prisma-svg", `PRISMA2020_Flowchart_${new Date().toISOString().slice(0, 10)}.svg`);
}

// 300 DPI PNG EXPORT (Supports Transparency & Embedded Webfonts)
function exportPngElement(svgId, filename) {
  const svgEl = document.getElementById(svgId);
  if (!svgEl) return;
  generateCanvasBlobFromElement(svgEl, (blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast("High-resolution PNG downloaded!");
  });
}

function exportPngFile() {
  exportPngElement("prisma-svg", `PRISMA2020_Flowchart_300DPI_${new Date().toISOString().slice(0, 10)}.png`);
}

// COPY PNG TO CLIPBOARD (Word / Google Docs Ctrl+V)
function copyPngToClipboard() {
  generateCanvasBlob((blob) => {
    try {
      navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]).then(() => {
        showToast("Image copied! Press Ctrl+V directly into Word or Docs.");
      }).catch(() => {
        alert("Clipboard copy not supported in this browser. Please use the Download PNG button.");
      });
    } catch (e) {
      alert("Clipboard copy not supported in this browser. Please use the Download PNG button.");
    }
  });
}

function generateCanvasBlob(callback) {
  const svgEl = document.getElementById("prisma-svg");
  if (!svgEl) return;
  generateCanvasBlobFromElement(svgEl, callback);
}

async function generateCanvasBlobFromElement(svgEl, callback) {
  if (!svgEl) return;

  const svgString = await prepareSvgSourceForExport(svgEl);
  const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const URLObj = window.URL || window.webkitURL || window;
  const blobURL = URLObj.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    const w = parseFloat(svgEl.getAttribute("width")) || img.width || 800;
    const h = parseFloat(svgEl.getAttribute("height")) || img.height || 600;
    const scale = 2.5; // High academic resolution
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);

    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    if (!state.options.transparentBg) {
      ctx.fillStyle = state.options.darkMode ? "#0b1120" : "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, w, h);

    canvas.toBlob((blob) => {
      URLObj.revokeObjectURL(blobURL);
      callback(blob);
    }, "image/png");
  };
  img.src = blobURL;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  if (toast && toastText) {
    toastText.textContent = message;
    toast.classList.remove("hidden");
    setTimeout(() => {
      toast.classList.add("hidden");
    }, 3500);
  }
}

function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidHexColor(val) {
  return /^#[0-9a-fA-F]{6}$/.test(String(val || "").trim());
}

function getContrastTextColor(hexBg) {
  const clean = String(hexBg || "#ffffff").replace("#", "");
  if (clean.length !== 6) return "#000000";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? "#0f172a" : "#ffffff";
}

function getEffectiveTheme() {
  const base = themes[state.options.theme] || themes.official;
  const th = { ...base };

  // 1-Click Dark Mode palette for dark presentation slides (e.g. Canva dark backgrounds)
  if (state.options.darkMode) {
    const themeName = state.options.theme || "official";
    const accentBorder = themeName === "scientific_teal" ? "#2dd4bf"
      : themeName === "modern_blue" ? "#60a5fa"
      : themeName === "official" ? "#fbbf24"
      : "#e2e8f0";
    th.headerDbBg = themeName === "scientific_teal" ? "#0d9488"
      : themeName === "modern_blue" ? "#2563eb"
      : themeName === "official" ? "#f59e0b"
      : "#334155";
    th.headerDbText = themeName === "official" ? "#0f172a" : "#ffffff";
    th.headerOtherBg = themeName === "scientific_teal" ? "#14b8a6"
      : themeName === "modern_blue" ? "#475569"
      : "#334155";
    th.headerOtherText = "#ffffff";
    th.headerPrevBg = "#1e293b";
    th.headerPrevText = "#f8fafc";
    th.stageBadgeBg = "#1e293b";
    th.stageBadgeText = "#e2e8f0";
    th.mainBoxBg = "#0f172a";
    th.mainBoxBorder = accentBorder;
    th.otherBoxBg = "#1e293b";
    th.otherBoxBorder = accentBorder;
    th.textColor = "#f8fafc";
    th.arrowColor = accentBorder;
  }

  if (isValidHexColor(state.options.textColor)) {
    th.textColor = state.options.textColor.toUpperCase();
  }
  if (isValidHexColor(state.options.borderColor)) {
    const bc = state.options.borderColor.toUpperCase();
    th.mainBoxBorder = bc;
    th.otherBoxBorder = bc;
    th.arrowColor = bc;
  }
  if (isValidHexColor(state.options.boxBgColor)) {
    th.mainBoxBg = state.options.boxBgColor.toUpperCase();
  }
  if (isValidHexColor(state.options.otherBoxBgColor)) {
    th.otherBoxBg = state.options.otherBoxBgColor.toUpperCase();
  }
  if (isValidHexColor(state.options.headerDbBg)) {
    th.headerDbBg = state.options.headerDbBg.toUpperCase();
    th.headerDbText = getContrastTextColor(th.headerDbBg);
  }
  if (isValidHexColor(state.options.headerOtherBg)) {
    th.headerOtherBg = state.options.headerOtherBg.toUpperCase();
    th.headerOtherText = getContrastTextColor(th.headerOtherBg);
  }
  if (isValidHexColor(state.options.stageBadgeBg)) {
    th.stageBadgeBg = state.options.stageBadgeBg.toUpperCase();
    th.stageBadgeText = isValidHexColor(state.options.textColor)
      ? state.options.textColor.toUpperCase()
      : getContrastTextColor(th.stageBadgeBg);
  }
  return th;
}

function getEffectiveTextColor(th) {
  const custom = (state.options.textColor || "").trim();
  if (isValidHexColor(custom)) {
    return custom.toUpperCase();
  }
  return (th && th.textColor) ? th.textColor : "#000000";
}

function syncTextColorControls() {
  const effectiveTh = getEffectiveTheme();
  const mapping = [
    ["textColor", effectiveTh.textColor, "lbl-textColor"],
    ["borderColor", effectiveTh.mainBoxBorder, "lbl-borderColor"],
    ["boxBgColor", effectiveTh.mainBoxBg, null],
    ["otherBoxBgColor", effectiveTh.otherBoxBg, null],
    ["headerDbBg", effectiveTh.headerDbBg, null],
    ["headerOtherBg", effectiveTh.headerOtherBg, null],
    ["stageBadgeBg", effectiveTh.stageBadgeBg, null]
  ];

  // Update 1-click Dark/Light button appearance
  const btnDark = document.getElementById("btn-toggle-dark-diagram");
  const iconDark = document.getElementById("icon-dark-diagram");
  const txtDark = document.getElementById("txt-dark-diagram");
  if (btnDark && iconDark && txtDark) {
    if (state.options.darkMode) {
      btnDark.className = "px-2 py-0.5 text-[10px] font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-md transition flex items-center gap-1";
      iconDark.className = "fa-solid fa-sun text-[9px] text-amber-600";
      txtDark.textContent = "Modo Claro";
    } else {
      btnDark.className = "px-2 py-0.5 text-[10px] font-semibold text-white bg-slate-800 hover:bg-slate-900 border border-slate-700 rounded-md transition flex items-center gap-1";
      iconDark.className = "fa-solid fa-moon text-[9px] text-amber-300";
      txtDark.textContent = "Modo Escuro";
    }
  }

  mapping.forEach(([prop, fallback, lblId]) => {
    const custom = (state.options[prop] || "").trim();
    const effective = isValidHexColor(custom) ? custom.toUpperCase() : fallback;
    const picker = document.getElementById(`opt-${prop}`);
    const hexInp = document.getElementById(`inp-${prop}Hex`);
    const lbl = lblId ? document.getElementById(lblId) : null;

    if (picker && isValidHexColor(effective)) picker.value = effective.toLowerCase();
    if (hexInp && document.activeElement !== hexInp) {
      hexInp.value = custom ? custom.toUpperCase() : "";
    }
    if (lbl) {
      lbl.textContent = custom ? custom.toUpperCase() : "Padrão do tema";
    }
  });
}

// =========================================================================
// PRISMA 2020 & SYSTEMATIC REVIEW ACADEMIC TRANSLATION ENGINE (EN <-> PT-BR)
// Preserves footnote markers (*, **, †) and translates non-destructively
// =========================================================================
const PRISMA_EXACT_GLOSSARY = [
  // Core PICO / Rayyan / Covidence exclusion reasons
  ["wrong publication type", "Tipo de publicação inadequado"],
  ["wron publication type", "Tipo de publicação inadequado"],
  ["wrong study design", "Delineamento de estudo inadequado"],
  ["wron study design", "Delineamento de estudo inadequado"],
  ["inappropriate study design", "Delineamento de estudo inadequado"],
  ["inappropriate study design (non-rct)", "Delineamento de estudo inadequado (não ECR)"],
  ["ineligible study design", "Delineamento de estudo inelegível"],
  ["ineligible study design or population", "Delineamento de estudo ou população inelegível"],
  ["wrong population", "População inadequada"],
  ["wtong population", "População inadequada"],
  ["incompatible population criteria", "Critérios de população incompatíveis"],
  ["ineligible population", "População inelegível"],
  ["wrong intervention", "Intervenção inadequada"],
  ["intervention not assessed", "Intervenção não avaliada"],
  ["ineligible intervention", "Intervenção inelegível"],
  ["wrong outcome", "Desfecho inadequado"],
  ["wrong outcomes", "Desfechos inadequados"],
  ["ineligible outcome", "Desfecho inelegível"],
  ["outcome not reported", "Desfecho não relatado"],
  ["wrong comparator", "Comparador inadequado"],
  ["wrong comparison", "Comparador inadequado"],
  ["wrong setting", "Contexto inadequado"],
  ["wrong drug", "Fármaco inadequado"],
  ["wrong route", "Via de administração inadequada"],
  ["wrong route of administration", "Via de administração inadequada"],
  ["wrong dose", "Dose inadequada"],
  ["wrong dosage", "Posologia inadequada"],
  ["wrong duration", "Duração inadequada"],
  ["wrong follow-up", "Tempo de seguimento inadequado"],
  ["wrong indication", "Indicação inadequada"],
  ["wrong language", "Idioma inadequado"],
  ["foreign language", "Idioma inelegível"],
  ["ineligible language", "Idioma inelegível"],
  ["non-english language", "Idioma diferente do inglês"],
  // Data availability & extraction
  ["insufficient data", "Dados insuficientes"],
  ["insufficient outcome data", "Dados de desfecho insuficientes"],
  ["insufficient outcome data during extraction", "Dados de desfecho insuficientes durante a extração"],
  ["insufficient data for synthesis", "Dados insuficientes para síntese"],
  ["insufficient data for meta-analysis", "Dados insuficientes para metanálise"],
  ["missing quantitative data", "Ausência de dados quantitativos"],
  ["missing quantitative data during extraction", "Ausência de dados quantitativos durante a extração"],
  ["incomplete data", "Dados incompletos"],
  ["unable to extract data", "Dados não extraíveis"],
  ["data not extractable", "Dados não extraíveis"],
  ["no response from authors", "Sem resposta dos autores"],
  ["authors did not respond", "Autores não responderam"],
  ["authors could not be contacted", "Autores não puderam ser contatados"],
  // Duplicates & overlapping cohorts
  ["duplicate", "Registro duplicado"],
  ["duplicates", "Duplicatas"],
  ["duplicate record", "Registro duplicado"],
  ["duplicate records", "Registros duplicados"],
  ["duplicate report", "Publicação duplicada"],
  ["duplicate publication", "Publicação duplicada"],
  ["duplicates identified during screening", "Duplicatas identificadas durante a triagem"],
  ["overlapping cohort", "Coorte sobreposta"],
  ["overlapping population", "População sobreposta"],
  ["overlapping sample", "Amostra sobreposta"],
  ["overlapping cohort / duplicate report", "Coorte sobreposta / publicação duplicada"],
  // Publication & study types
  ["no full text", "Texto completo indisponível"],
  ["full text not available", "Texto completo indisponível"],
  ["full-text not available", "Texto completo indisponível"],
  ["unavailable full text", "Texto completo indisponível"],
  ["conference abstract", "Resumo de congresso"],
  ["abstract only", "Apenas resumo"],
  ["study protocol", "Protocolo de estudo"],
  ["protocol only", "Apenas protocolo"],
  ["ongoing study", "Estudo em andamento"],
  ["ongoing trial", "Ensaio clínico em andamento"],
  ["animal study", "Estudo em animais"],
  ["preclinical study", "Estudo pré-clínico"],
  ["in vitro study", "Estudo in vitro"],
  ["review article", "Artigo de revisão"],
  ["systematic review", "Revisão sistemática"],
  ["narrative review", "Revisão narrativa"],
  ["literature review", "Revisão de literatura"],
  ["scoping review", "Revisão de escopo"],
  ["case report", "Relato de caso"],
  ["case series", "Série de casos"],
  ["editorial", "Editorial"],
  ["letter to the editor", "Carta ao editor"],
  ["commentary", "Comentário"],
  ["retracted article", "Artigo retratado"],
  ["retracted", "Artigo retratado"],
  // Eligibility & quality
  ["inclusion criteria not met", "Critérios de inclusão não atendidos"],
  ["did not meet inclusion criteria", "Não atendeu aos critérios de inclusão"],
  ["no control group", "Ausência de grupo controle"],
  ["non-randomized", "Estudo não randomizado"],
  ["non-randomised", "Estudo não randomizado"],
  ["non-rct", "Não ECR"],
  ["high risk of bias", "Alto risco de viés"],
  ["secondary analysis", "Análise secundária"],
  ["sample size too small", "Tamanho amostral insuficiente"],
  ["out of scope", "Fora do escopo"],
  ["not relevant", "Não relevante"],
  ["off topic", "Fora do tema"],
  ["other reasons", "Outras razões"]
];

const PRISMA_EN_TO_PT_MAP = new Map();
const PRISMA_PT_TO_EN_MAP = new Map();
PRISMA_EXACT_GLOSSARY.forEach(([en, pt]) => {
  const enNorm = en.toLowerCase().trim();
  const ptNorm = pt.toLowerCase().trim();
  if (!PRISMA_EN_TO_PT_MAP.has(enNorm)) PRISMA_EN_TO_PT_MAP.set(enNorm, pt);
  if (!PRISMA_PT_TO_EN_MAP.has(ptNorm)) {
    const cleanEn = en.charAt(0).toUpperCase() + en.slice(1);
    if (!enNorm.startsWith("wron ") && !enNorm.startsWith("wtong ")) {
      PRISMA_PT_TO_EN_MAP.set(ptNorm, cleanEn);
    }
  }
});

// Noun dictionary with gender ('f' or 'm') for accurate Portuguese academic agreement
const PRISMA_NOUNS_EN_PT = {
  "publication type": ["tipo de publicação", "m"],
  "study design": ["delineamento de estudo", "m"],
  "population": ["população", "f"],
  "patient population": ["população de pacientes", "f"],
  "patients": ["pacientes", "m"],
  "intervention": ["intervenção", "f"],
  "exposure": ["exposição", "f"],
  "outcome": ["desfecho", "m"],
  "outcomes": ["desfechos", "m"],
  "comparator": ["comparador", "m"],
  "comparison": ["comparador", "m"],
  "control group": ["grupo controle", "m"],
  "setting": ["contexto", "m"],
  "drug": ["fármaco", "m"],
  "medication": ["medicamento", "m"],
  "treatment": ["tratamento", "m"],
  "chemotherapy": ["quimioterapia", "f"],
  "breast cancer": ["câncer de mama", "m"],
  "dose": ["dose", "f"],
  "dosage": ["posologia", "f"],
  "duration": ["duração", "f"],
  "follow-up": ["tempo de seguimento", "m"],
  "language": ["idioma", "m"],
  "sample": ["amostra", "f"],
  "sample size": ["tamanho amostral", "m"],
  "cohort": ["coorte", "f"],
  "age group": ["faixa etária", "f"],
  "route": ["via de administração", "f"],
  "indication": ["indicação", "f"],
  "data": ["dados", "m"],
  "quantitative data": ["dados quantitativos", "m"],
  "outcome data": ["dados de desfecho", "m"],
  "full text": ["texto completo", "m"],
  "full-text": ["texto completo", "m"],
  "abstract": ["resumo", "m"],
  "protocol": ["protocolo", "m"],
  "screening": ["triagem", "f"],
  "citation searching": ["busca em citações", "f"],
  "searching": ["busca", "f"],
  "data extraction": ["extração de dados", "f"],
  "eligibility": ["elegibilidade", "f"],
  "synthesis": ["síntese", "f"],
  "meta-analysis": ["metanálise", "f"],
  "systematic review": ["revisão sistemática", "f"],
  "risk of bias": ["risco de viés", "m"]
};

const PRISMA_TOKEN_EN_PT = [
  [/\bcitation searching\b/gi, "busca em citações"],
  [/\btitle and abstract\b/gi, "título e resumo"],
  [/\bdata extraction\b/gi, "extração de dados"],
  [/\bstudy design\b/gi, "delineamento de estudo"],
  [/\bpublication type\b/gi, "tipo de publicação"],
  [/\bfull[- ]text\b/gi, "texto completo"],
  [/\bcontrol group\b/gi, "grupo controle"],
  [/\bbreast cancer\b/gi, "câncer de mama"],
  [/\bsystematic review\b/gi, "revisão sistemática"],
  [/\bmeta-analysis\b/gi, "metanálise"],
  [/\brisk of bias\b/gi, "risco de viés"],
  [/\binclusion criteria\b/gi, "critérios de inclusão"],
  [/\bexclusion criteria\b/gi, "critérios de exclusão"],
  [/\bnot retrieved\b/gi, "não recuperado"],
  [/\bnot available\b/gi, "indisponível"],
  [/\bnot reported\b/gi, "não relatado"],
  [/\bnot assessed\b/gi, "não avaliado"],
  [/\bscreening\b/gi, "triagem"],
  [/\bsearching\b/gi, "busca"],
  [/\bsearch\b/gi, "busca"],
  [/\boutcomes\b/gi, "desfechos"],
  [/\boutcome\b/gi, "desfecho"],
  [/\bpopulations\b/gi, "populações"],
  [/\bpopulation\b/gi, "população"],
  [/\binterventions\b/gi, "intervenções"],
  [/\bintervention\b/gi, "intervenção"],
  [/\bcomparators\b/gi, "comparadores"],
  [/\bcomparator\b/gi, "comparador"],
  [/\beligibility\b/gi, "elegibilidade"],
  [/\bduplicates\b/gi, "duplicatas"],
  [/\bduplicate\b/gi, "duplicado"],
  [/\brecords\b/gi, "registros"],
  [/\brecord\b/gi, "registro"],
  [/\breports\b/gi, "publicações"],
  [/\breport\b/gi, "publicação"],
  [/\bstudies\b/gi, "estudos"],
  [/\bstudy\b/gi, "estudo"],
  [/\babstracts\b/gi, "resumos"],
  [/\babstract\b/gi, "resumo"],
  [/\bchemotherapy\b/gi, "quimioterapia"],
  [/\bfollow[- ]up\b/gi, "seguimento"],
  [/\bcohort\b/gi, "coorte"],
  [/\bsample\b/gi, "amostra"],
  [/\bdata\b/gi, "dados"],
  [/\bsynthesis\b/gi, "síntese"],
  [/\bauthors\b/gi, "autores"],
  [/\bidentified\b/gi, "identificados"],
  [/\bexcluded\b/gi, "excluídos"],
  [/\bincluded\b/gi, "incluídos"],
  [/\bremoved\b/gi, "removidos"],
  [/\bduring\b/gi, "durante"],
  [/\bbefore\b/gi, "antes de"],
  [/\binsufficient\b/gi, "insuficiente"],
  [/\bineligible\b/gi, "inelegível"],
  [/\binappropriate\b/gi, "inadequado"],
  [/\bwrong\b/gi, "inadequado"],
  [/\bmissing\b/gi, "ausente"],
  [/\bunavailable\b/gi, "indisponível"],
  [/\bfor\b/gi, "para"],
  [/\band\b/gi, "e"],
  [/\bor\b/gi, "ou"]
];

const PRISMA_TOKEN_PT_EN = [
  [/\bbusca em citações\b/gi, "citation searching"],
  [/\bextração de dados\b/gi, "data extraction"],
  [/\bdelineamento de estudo\b/gi, "study design"],
  [/\btipo de publicação\b/gi, "publication type"],
  [/\btexto completo\b/gi, "full text"],
  [/\bgrupo controle\b/gi, "control group"],
  [/\bcâncer de mama\b/gi, "breast cancer"],
  [/\brevisão sistemática\b/gi, "systematic review"],
  [/\bmetanálise\b/gi, "meta-analysis"],
  [/\brisco de viés\b/gi, "risk of bias"],
  [/\bcritérios de inclusão\b/gi, "inclusion criteria"],
  [/\btriagem\b/gi, "screening"],
  [/\bdesfechos\b/gi, "outcomes"],
  [/\bdesfecho\b/gi, "outcome"],
  [/\bpopulação\b/gi, "population"],
  [/\bintervenção\b/gi, "intervention"],
  [/\bcomparador\b/gi, "comparator"],
  [/\belegibilidade\b/gi, "eligibility"],
  [/\bduplicatas\b/gi, "duplicates"],
  [/\bregistros\b/gi, "records"],
  [/\bpublicações\b/gi, "reports"],
  [/\brelatórios\b/gi, "reports"],
  [/\bregistros\b/gi, "records"],
  [/\bestudos\b/gi, "studies"],
  [/\bdados insuficientes\b/gi, "insufficient data"],
  [/\bquimioterapia\b/gi, "chemotherapy"],
  [/\bseguimento\b/gi, "follow-up"],
  [/\bcoorte\b/gi, "cohort"],
  [/\bdurante\b/gi, "during"],
  [/\binadequado\b/gi, "wrong"],
  [/\binadequada\b/gi, "wrong"]
];

function capitalizeFirst(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function translateAcademicReason(rawText, targetLang) {
  const original = String(rawText || "").trim();
  if (!original) return "";

  // Separate trailing footnote markers (*, **, †, ‡)
  const fnMatch = original.match(/^(.*?)(\s*[*†‡]+)$/);
  const core = fnMatch ? fnMatch[1].trim() : original;
  const suffix = fnMatch ? fnMatch[2] : "";
  const lower = core.toLowerCase();

  // Generic numbered placeholders (Reason 1, Extraction Reason 2, Motivo 1, etc.)
  const enPlaceholder = core.match(/^(screening |extraction )?reason\s+(\d+)$/i);
  if (enPlaceholder && targetLang === "pt") {
    const prefix = (enPlaceholder[1] || "").trim().toLowerCase();
    const num = enPlaceholder[2];
    if (prefix === "screening") return `Motivo de triagem ${num}${suffix}`;
    if (prefix === "extraction") return `Motivo de extração ${num}${suffix}`;
    return `Motivo ${num}${suffix}`;
  }
  const ptPlaceholder = core.match(/^motivo(?:\s+de\s+(triagem|extração))?\s+(\d+)$/i);
  if (ptPlaceholder && targetLang === "en") {
    const kind = (ptPlaceholder[1] || "").toLowerCase();
    const num = ptPlaceholder[2];
    if (kind === "triagem") return `Screening Reason ${num}${suffix}`;
    if (kind === "extração") return `Extraction Reason ${num}${suffix}`;
    return `Reason ${num}${suffix}`;
  }

  if (targetLang === "pt") {
    // 1. Exact glossary lookup
    if (PRISMA_EN_TO_PT_MAP.has(lower)) {
      return PRISMA_EN_TO_PT_MAP.get(lower) + suffix;
    }

    // 2. Structured academic patterns (Wrong X, Ineligible X, Insufficient X, No X, Missing X)
    const wrongMatch = lower.match(/^(?:wrong|wron|wtong|inappropriate|incorrect)\s+(.+)$/);
    if (wrongMatch) {
      const nounKey = wrongMatch[1].trim();
      if (PRISMA_NOUNS_EN_PT[nounKey]) {
        const [ptNoun, gender] = PRISMA_NOUNS_EN_PT[nounKey];
        const isPlural = ptNoun.endsWith("s") && !ptNoun.endsWith("is");
        const adj = gender === "f" ? (isPlural ? "inadequadas" : "inadequada") : (isPlural ? "inadequados" : "inadequado");
        return `${capitalizeFirst(ptNoun)} ${adj}${suffix}`;
      }
    }

    const ineligMatch = lower.match(/^ineligible\s+(.+)$/);
    if (ineligMatch) {
      const nounKey = ineligMatch[1].trim();
      if (PRISMA_NOUNS_EN_PT[nounKey]) {
        const [ptNoun] = PRISMA_NOUNS_EN_PT[nounKey];
        const isPlural = ptNoun.endsWith("s");
        return `${capitalizeFirst(ptNoun)} ${isPlural ? "inelegíveis" : "inelegível"}${suffix}`;
      }
    }

    const insuffMatch = lower.match(/^insufficient\s+(.+)$/);
    if (insuffMatch) {
      const nounKey = insuffMatch[1].trim();
      if (PRISMA_NOUNS_EN_PT[nounKey]) {
        const [ptNoun] = PRISMA_NOUNS_EN_PT[nounKey];
        const isPlural = ptNoun.endsWith("s");
        return `${capitalizeFirst(ptNoun)} ${isPlural ? "insuficientes" : "insuficiente"}${suffix}`;
      }
    }

    const noMatch = lower.match(/^(?:no|without|missing|lack of)\s+(.+)$/);
    if (noMatch) {
      const nounKey = noMatch[1].trim();
      if (PRISMA_NOUNS_EN_PT[nounKey]) {
        const [ptNoun] = PRISMA_NOUNS_EN_PT[nounKey];
        return `Ausência de ${ptNoun}${suffix}`;
      }
    }

    // 3. Domain-aware PRISMA token fallback (only applies if at least one English token matches)
    let translated = core;
    let changed = false;
    PRISMA_TOKEN_EN_PT.forEach(([regex, rep]) => {
      regex.lastIndex = 0;
      if (regex.test(translated)) {
        regex.lastIndex = 0;
        translated = translated.replace(regex, rep);
        changed = true;
      }
    });
    if (changed) {
      return capitalizeFirst(translated) + suffix;
    }
    return original;
  }

  // Target: English (en)
  if (PRISMA_PT_TO_EN_MAP.has(lower)) {
    return PRISMA_PT_TO_EN_MAP.get(lower) + suffix;
  }

  // Reverse structured Portuguese pattern: "<Noun> inadequado(a)"
  const ptWrongMatch = lower.match(/^(.+?)\s+inadequad[oa]s?$/);
  if (ptWrongMatch) {
    const ptNoun = ptWrongMatch[1].trim();
    for (const [enNoun, [mappedPt]] of Object.entries(PRISMA_NOUNS_EN_PT)) {
      if (mappedPt === ptNoun) {
        return `Wrong ${enNoun}${suffix}`;
      }
    }
  }

  // Domain-aware PT->EN token fallback (only if Portuguese tokens match)
  let translatedEn = core;
  let changedEn = false;
  PRISMA_TOKEN_PT_EN.forEach(([regex, rep]) => {
    regex.lastIndex = 0;
    if (regex.test(translatedEn)) {
      regex.lastIndex = 0;
      translatedEn = translatedEn.replace(regex, rep);
      changedEn = true;
    }
  });
  if (changedEn) {
    return capitalizeFirst(translatedEn) + suffix;
  }
  return original;
}

function applyTextReplacements(str) {
  let out = String(str ?? "");
  const rules = Array.isArray(state.options.textReplacements) ? state.options.textReplacements : [];
  if (!out || rules.length === 0) return out;
  rules.forEach(rule => {
    if (!rule || !rule.from) return;
    const escaped = String(rule.from).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(escaped, "gi");
    out = out.replace(rx, (match) => {
      const rep = String(rule.to ?? "");
      if (!rep) return "";
      if (match === match.toUpperCase() && match !== match.toLowerCase()) {
        return rep.toUpperCase();
      }
      if (match[0] === match[0].toUpperCase() && match[0] !== match[0].toLowerCase()) {
        return rep.charAt(0).toUpperCase() + rep.slice(1);
      }
      return rep;
    });
  });
  return out;
}

// =========================================================================
// PRISMA 2020 SVG RENDERING ENGINE (WITH SMART ZERO HIDING & INTERACTIVE FOCUS)
// =========================================================================
function renderDiagram() {
  const svg = document.getElementById("prisma-svg");
  if (!svg) return;

  // Enforce mathematical consistency across all stages before rendering
  recalculateFlowMath();

  const lang = state.options.lang || 'en';
  const t = i18n[lang] || i18n.en;
  const th = getEffectiveTheme();
  const effectiveTextColor = getEffectiveTextColor(th);
  const hideZero = state.options.hideZero !== false;
  const useExtractionStage = state.options.dataExtraction !== false;
  const fontKey = state.options.fontFamily || 'system';
  const fontFamily = FONT_FAMILIES[fontKey] || FONT_FAMILIES.system;
  const fontSize = Math.max(8, Math.min(13, parseFloat(state.options.fontSize) || 10));
  const boxRadius = Math.max(0, Math.min(16, parseInt(state.options.boxRadius, 10) || 0));
  const borderWidth = Math.max(0.5, Math.min(3, parseFloat(state.options.borderWidth) || 1.0));
  const transparentBg = !!state.options.transparentBg;
  const transparentBoxes = !!state.options.transparentBoxes;

  const styleCfg = {
    fontFamily,
    fontSize,
    textColor: effectiveTextColor,
    lineHeight: Math.round((fontSize * 1.35) * 10) / 10,
    boxRadius,
    borderWidth,
    transparentBoxes
  };

  // BUILD TEXT LINES FOR EACH BOX FIRST (SO BOX WIDTH AUTO-FITS WITHOUT AWKWARD WRAPS)

  // 1. Box 1: Records identified from databases & registers
  // Cochrane Handbook & MECIR: n is the total number of articles/records retrieved
  const recIdentTitle = state.options.showFootnotes ? (t.rec_identified_from_fn || t.rec_identified_from) : t.rec_identified_from;
  const box1Lines = [recIdentTitle];
  box1Lines.push(`${t.databases} (n = ${state.data.database_results || 0})`);
  if (state.options.dbDetail && state.data.databases && state.data.databases.length > 0) {
    state.data.databases.forEach(db => {
      box1Lines.push(`${db.name} (n = ${db.count})`);
    });
  }

  // Registers: Only show if NOT hidden by hideZero (or if count > 0 or registers list active)
  const hasRegResults = (state.data.register_results > 0) || (state.options.regDetail && state.data.registers.length > 0);
  if (!hideZero || hasRegResults) {
    box1Lines.push(`${t.registers} (n = ${state.data.register_results || 0})`);
    if (state.options.regDetail && state.data.registers && state.data.registers.length > 0) {
      state.data.registers.forEach(reg => {
        box1Lines.push(`${reg.name} (n = ${reg.count})`);
      });
    }
  }

  // 2. Box 2: Records removed before screening
  const box2Lines = [t.removed_before_screening];
  let removedCount = 0;
  if (!hideZero || (state.data.duplicates || 0) > 0) {
    box2Lines.push(`${t.duplicates} (n = ${state.data.duplicates || 0})`);
    removedCount++;
  }
  if (!hideZero || (state.data.excluded_automatic || 0) > 0) {
    box2Lines.push(`${t.auto_excluded} (n = ${state.data.excluded_automatic || 0})`);
    removedCount++;
  }
  if (!hideZero || (state.data.excluded_other || 0) > 0) {
    box2Lines.push(`${t.other_removed} (n = ${state.data.excluded_other || 0})`);
    removedCount++;
  }
  if (removedCount === 0) {
    box2Lines.push(`${t.none_removed || "None removed"} (n = 0)`);
  }

  // 3. Box 3: Records screened
  const box3Lines = [
    t.records_screened,
    `(n = ${state.data.records_screened || 0})`
  ];

  // 4. Box 4: Records excluded during screening (Supports itemized reasons, auto-translated)
  const recExclTitle = state.options.showFootnotes ? (t.records_excluded_fn || t.records_excluded) : t.records_excluded;
  const box4Lines = [
    recExclTitle,
    `(n = ${state.data.records_excluded || 0})`
  ];
  if (state.data.screening_reasons && state.data.screening_reasons.length > 0) {
    state.data.screening_reasons.forEach(r => {
      if (!hideZero || r.count > 0 || state.data.screening_reasons.length === 1) {
        box4Lines.push(`${translateAcademicReason(r.reason, lang)} (n = ${r.count})`);
      }
    });
  }

  // 5. Box 5: Reports sought for retrieval (Main track)
  const box5Lines = [
    t.reports_sought,
    `(n = ${state.data.dbr_sought_reports || 0})`
  ];

  // 6. Box 6: Reports not retrieved (Main track)
  const box6Lines = [
    t.reports_not_retrieved,
    `(n = ${state.data.dbr_notretrieved_reports || 0})`
  ];

  // 7. Box 7: Reports assessed for eligibility (Main track)
  const box7Lines = [
    t.reports_assessed,
    `(n = ${state.data.dbr_assessed || 0})`
  ];

  // 8. Box 8: Reports excluded reasons in Eligibility (Main track, auto-translated)
  const box8Lines = [t.reports_excluded];
  if (state.data.dbr_reasons && state.data.dbr_reasons.length > 0) {
    state.data.dbr_reasons.forEach(r => {
      if (!hideZero || r.count > 0 || state.data.dbr_reasons.length === 1) {
        box8Lines.push(`${translateAcademicReason(r.reason, lang)} (n = ${r.count})`);
      }
    });
  } else {
    box8Lines.push(`${t.reason_placeholder || "Reason 1"} (n = 0)`);
  }

  // 8B. Box 7B & Box 8B: Data Extraction Stage (Main track, auto-translated)
  const box7bLines = [
    t.reports_extraction_assessed || "Reports included in data extraction",
    `(n = ${state.data.dbr_extraction_assessed || 0})`
  ];
  const box8bLines = [t.reports_extraction_excluded || "Reports excluded during data extraction:"];
  if (state.data.extraction_reasons && state.data.extraction_reasons.length > 0) {
    state.data.extraction_reasons.forEach(r => {
      if (!hideZero || r.count > 0 || state.data.extraction_reasons.length === 1) {
        box8bLines.push(`${translateAcademicReason(r.reason, lang)} (n = ${r.count})`);
      }
    });
  } else {
    box8bLines.push(`(n = 0)`);
  }

  // 9. Box 9: Studies included in review (Supports non-new vs new wording)
  const studiesIncText = (state.options.includeNew || state.options.previous) ? t.new_studies_inc : t.studies_inc;
  const reportsIncText = (state.options.includeNew || state.options.previous) ? t.new_reports_inc : t.reports_inc;
  const box9Lines = [
    studiesIncText,
    `(n = ${state.data.new_studies || 0})`,
    reportsIncText,
    `(n = ${state.data.new_reports || 0})`
  ];
  if (state.options.previous) {
    box9Lines.push(
      t.total_studies_inc,
      `(n = ${state.data.total_studies || 0})`,
      t.total_reports_inc,
      `(n = ${state.data.total_reports || 0})`
    );
  }

  // 10. Box 10: Records identified from other sources
  const box10Lines = [t.rec_identified_from_other || t.rec_identified_from];
  let otherSourcesCount = 0;
  if (!hideZero || (state.data.website_results || 0) > 0) {
    box10Lines.push(`${t.websites} (n = ${state.data.website_results || 0})`);
    otherSourcesCount++;
  }
  if (!hideZero || (state.data.organisation_results || 0) > 0) {
    box10Lines.push(`${t.organisations} (n = ${state.data.organisation_results || 0})`);
    otherSourcesCount++;
  }
  if (!hideZero || (state.data.citations_results || 0) > 0) {
    box10Lines.push(`${t.citations} (n = ${state.data.citations_results || 0})`);
    otherSourcesCount++;
  }
  if (otherSourcesCount === 0) {
    box10Lines.push(`(n = 0)`);
  }

  // 11. Box 11: Reports sought for retrieval (Other track)
  const box11Lines = [
    t.reports_sought,
    `(n = ${state.data.other_sought_reports || 0})`
  ];

  // 12. Box 12: Reports not retrieved (Other track)
  const box12Lines = [
    t.reports_not_retrieved,
    `(n = ${state.data.other_notretrieved_reports || 0})`
  ];

  // 13. Box 13: Reports assessed for eligibility (Other track)
  const box13Lines = [
    t.reports_assessed,
    `(n = ${state.data.other_assessed || 0})`
  ];

  // 14. Box 14: Reports excluded reasons (Other track, auto-translated)
  const box14Lines = [t.reports_excluded];
  if (state.data.other_reasons && state.data.other_reasons.length > 0) {
    state.data.other_reasons.forEach(r => {
      if (!hideZero || r.count > 0 || state.data.other_reasons.length === 1) {
        box14Lines.push(`${translateAcademicReason(r.reason, lang)} (n = ${r.count})`);
      }
    });
  } else {
    box14Lines.push(`${t.reason_placeholder || "Reason 1"} (n = 0)`);
  }

  // Apply user custom text replacements (e.g. via Voice/Text Assistant) to all box lines before measuring width
  const allBoxGroupsForReplace = [
    box1Lines, box2Lines, box3Lines, box4Lines,
    box5Lines, box6Lines, box7Lines, box8Lines,
    box7bLines, box8bLines, box9Lines, box10Lines,
    box11Lines, box12Lines, box13Lines, box14Lines
  ];
  allBoxGroupsForReplace.forEach(arr => {
    for (let i = 0; i < arr.length; i++) {
      arr[i] = applyTextReplacements(arr[i]);
    }
  });

  // HELPER: AUTOMATIC PIXEL-ACCURATE TEXT MEASUREMENT & DYNAMIC BOX WIDTH
  let textMeasureCtx = null;
  try {
    const c = document.createElement("canvas");
    textMeasureCtx = c.getContext("2d");
    if (textMeasureCtx) {
      textMeasureCtx.font = `400 ${fontSize}px ${fontFamily}`;
    }
  } catch (e) {}

  function measureLinePx(str) {
    if (textMeasureCtx) {
      return textMeasureCtx.measureText(str).width;
    }
    return str.length * (fontSize * 0.62);
  }

  const activeBoxLineGroups = [
    box1Lines, box2Lines, box3Lines, box4Lines,
    box5Lines, box6Lines, box7Lines, box8Lines, box9Lines
  ];
  if (useExtractionStage) {
    activeBoxLineGroups.push(box7bLines, box8bLines);
  }
  if (state.options.other) {
    activeBoxLineGroups.push(box10Lines, box11Lines, box12Lines, box13Lines, box14Lines);
  }

  // Expand boxW automatically so every reason/label stays cleanly on a single line (up to 420px)
  let maxNaturalLinePx = 0;
  activeBoxLineGroups.forEach(group => {
    group.forEach(line => {
      const w = measureLinePx(String(line || "").trim());
      if (w > maxNaturalLinePx) maxNaturalLinePx = w;
    });
  });

  // DIMENSIONS AND GEOMETRY
  const stageColWidth = 26;
  const boxW = Math.max(235, Math.min(420, Math.ceil(maxNaturalLinePx + 28)));
  const colGap = 32; // Gap between columns in each track
  const trackGap = 40; // Gap between Main Track and Other Methods Track

  // COLUMN X COORDINATES
  let curX = 20;
  const stageX = curX;
  curX += stageColWidth + 16;

  // Previous Track Column (Optional)
  let prevColX = 0;
  if (state.options.previous) {
    prevColX = curX;
    curX += boxW + colGap;
  }

  // Databases & Registers Track (Col 1 & Col 2)
  const col1X = curX;
  const col2X = col1X + boxW + colGap;
  const mainTrackWidth = (col2X + boxW) - col1X;
  curX = col2X + boxW;

  // Other Methods Track (Col 3 & Col 4, Optional)
  let col3X = 0;
  let col4X = 0;
  let otherTrackWidth = 0;
  if (state.options.other) {
    curX += trackGap;
    col3X = curX;
    col4X = col3X + boxW + colGap;
    otherTrackWidth = (col4X + boxW) - col3X;
    curX = col4X + boxW;
  }

  const totalWidth = curX + 25;

  const maxTextPixelWidth = boxW - 20; // 10px horizontal padding on each side inside box

  function wrapBoxLinesInPlace(linesArr) {
    const wrapped = [];
    linesArr.forEach(rawLine => {
      const line = String(rawLine || "").trim();
      if (!line) return;
      if (measureLinePx(line) <= maxTextPixelWidth) {
        wrapped.push(line);
        return;
      }
      // Keep parenthetical counts like "(n = 30)" as a single non-breaking token (split ONLY on regular spaces/tabs, never \u00A0!)
      const protectedLine = line.replace(/\(\s*n\s*=\s*[^)]+\)/gi, match => match.replace(/[ \t]+/g, "\u00A0"));
      const words = protectedLine.split(/[ \t]+/);
      let currentLine = "";

      words.forEach(word => {
        const cleanWord = word.replace(/\u00A0/g, " ");
        const candidate = currentLine ? `${currentLine} ${cleanWord}` : cleanWord;
        if (measureLinePx(candidate) <= maxTextPixelWidth) {
          currentLine = candidate;
        } else {
          if (currentLine) {
            wrapped.push(currentLine);
          }
          if (measureLinePx(cleanWord) > maxTextPixelWidth) {
            let chunk = "";
            for (const ch of cleanWord) {
              if (measureLinePx(chunk + ch) <= maxTextPixelWidth) {
                chunk += ch;
              } else {
                if (chunk) wrapped.push(chunk);
                chunk = ch;
              }
            }
            currentLine = chunk;
          } else {
            currentLine = cleanWord;
          }
        }
      });
      if (currentLine) {
        wrapped.push(currentLine);
      }
    });
    linesArr.length = 0;
    linesArr.push(...wrapped);
  }

  [
    box1Lines, box2Lines, box3Lines, box4Lines,
    box5Lines, box6Lines, box7Lines, box8Lines,
    box7bLines, box8bLines, box9Lines, box10Lines,
    box11Lines, box12Lines, box13Lines, box14Lines
  ].forEach(wrapBoxLinesInPlace);

  // HELPER: CALCULATE BOX HEIGHT FROM LINE COUNT
  const lineHeight = styleCfg.lineHeight;
  const paddingY = 16;
  function calcBoxHeight(lines) {
    return Math.max(38, Math.round(lines.length * lineHeight + paddingY));
  }

  // ROW HEIGHTS (NO OVERLAP GRID)
  const headerHeight = 28;
  const rowGap = 32;

  // ROW 1: HEADERS
  const r1Y = 22;

  // ROW 2: IDENTIFICATION
  const r2Y = r1Y + headerHeight + 20;
  const hBox1 = calcBoxHeight(box1Lines);
  const hBox2 = calcBoxHeight(box2Lines);
  const hBox10 = state.options.other ? calcBoxHeight(box10Lines) : 0;
  const r2Height = Math.max(hBox1, hBox2, hBox10);

  // ROW 3: SCREENING
  const r3Y = r2Y + r2Height + rowGap;
  const hBox3 = calcBoxHeight(box3Lines);
  const hBox4 = calcBoxHeight(box4Lines);
  const r3Height = Math.max(hBox3, hBox4);

  // ROW 4: SOUGHT / RETRIEVAL
  const r4Y = r3Y + r3Height + rowGap;
  const hBox5 = calcBoxHeight(box5Lines);
  const hBox6 = calcBoxHeight(box6Lines);
  const hBox11 = state.options.other ? calcBoxHeight(box11Lines) : 0;
  const hBox12 = state.options.other ? calcBoxHeight(box12Lines) : 0;
  const r4Height = Math.max(hBox5, hBox6, hBox11, hBox12);

  // ROW 5: ASSESSED / ELIGIBILITY
  const r5Y = r4Y + r4Height + rowGap;
  const hBox7 = calcBoxHeight(box7Lines);
  const hBox8 = calcBoxHeight(box8Lines);
  const hBox13 = state.options.other ? calcBoxHeight(box13Lines) : 0;
  const hBox14 = state.options.other ? calcBoxHeight(box14Lines) : 0;
  const r5Height = Math.max(hBox7, hBox8, hBox13, hBox14);

  // ROW 5B & 5C: DATA EXTRACTION STAGE (OPTIONAL, ON BY DEFAULT)
  // Row 5B has Box 7B (Reports included in data extraction) in Col 1, receiving the Blue Arrow from Box 13 (Other Methods) on its right edge.
  // Row 5C has Box 8B (Reports excluded during data extraction) in Col 2, receiving the Red Arrow branching off the vertical line between Box 7B and Box 9.
  let r5bY = 0;
  let hBox7b = 0;
  let r5cY = 0;
  let hBox8b = 0;
  if (useExtractionStage) {
    r5bY = r5Y + r5Height + rowGap;
    hBox7b = calcBoxHeight(box7bLines);
    r5cY = r5bY + hBox7b + 18;
    hBox8b = calcBoxHeight(box8bLines);
  }

  // ROW 6: INCLUDED
  const lastPreIncludedBottom = useExtractionStage ? (r5cY + hBox8b) : (r5Y + r5Height);
  const r6Y = lastPreIncludedBottom + 26;
  const hBox9 = calcBoxHeight(box9Lines);
  const r6Height = hBox9;

  // ROW 7: META-ANALYSIS (OPTIONAL)
  let r7Y = 0;
  let r7Height = 0;
  let metaLines = [];
  if (state.options.metaAnalysis) {
    metaLines = [
      t.ma_studies_inc,
      `(n = ${state.data.total_studies_ma || 0})`,
      t.ma_reports_inc,
      `(n = ${state.data.total_reports_ma || 0})`
    ];
    wrapBoxLinesInPlace(metaLines);
    r7Y = r6Y + r6Height + 28;
    r7Height = calcBoxHeight(metaLines);
  }

  const totalHeight = (state.options.metaAnalysis ? r7Y + r7Height : r6Y + r6Height) + 30;

  // UPDATE SVG CANVAS SIZE
  svg.setAttribute("width", totalWidth);
  svg.setAttribute("height", totalHeight);
  svg.setAttribute("viewBox", `0 0 ${totalWidth} ${totalHeight}`);

  const dimEl = document.getElementById("canvas-dimensions");
  if (dimEl) {
    dimEl.textContent = `${totalWidth} × ${totalHeight} px`;
  }

  // ASSEMBLE SVG ELEMENTS
  const el = [];

  // Arrow marker definition (clean triangle) + optional canvas background
  const canvasBgFill = state.options.darkMode ? "#0b1120" : "#ffffff";
  const bgRect = transparentBg
    ? ""
    : `<rect x="0" y="0" width="${totalWidth}" height="${totalHeight}" fill="${canvasBgFill}" />`;
  el.push(`
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${th.arrowColor}" />
      </marker>
    </defs>
    ${bgRect}
  `);

  // 1. LEFT STAGE BADGES (Pill shaped, soft blue #adcbf0, vertical text rotated -90)
  // Badge 1: Identification (covers Row 2)
  el.push(drawStagePill(stageX, r2Y, stageColWidth, r2Height, t.stage_ident, th, styleCfg));

  // Badge 2: Screening (covers Row 3 to Row 5 / Row 5B)
  const screeningTotalHeight = lastPreIncludedBottom - r3Y;
  el.push(drawStagePill(stageX, r3Y, stageColWidth, screeningTotalHeight, t.stage_screen, th, styleCfg));

  // Badge 3: Included (covers Row 6)
  const includedTotalHeight = (state.options.metaAnalysis ? (r7Y + r7Height) - r6Y : r6Height);
  el.push(drawStagePill(stageX, r6Y, stageColWidth, includedTotalHeight, t.stage_inc, th, styleCfg));

  // 2. PREVIOUS STUDIES TRACK (OPTIONAL)
  if (state.options.previous) {
    // Header
    el.push(drawHeaderPill(prevColX, r1Y, boxW, headerHeight, t.header_prev, th.headerPrevBg, th.headerPrevText, styleCfg));
    el.push(drawArrow(prevColX + boxW / 2, r1Y + headerHeight, prevColX + boxW / 2, r2Y, th.arrowColor));

    // Box
    const prevLines = [
      t.prev_studies_inc,
      `(n = ${state.data.previous_studies || 0})`,
      t.prev_reports_inc,
      `(n = ${state.data.previous_reports || 0})`
    ];
    wrapBoxLinesInPlace(prevLines);
    const prevH = calcBoxHeight(prevLines);
    el.push(drawBoxWhite(prevColX, r2Y, boxW, prevH, prevLines, th, "inp-previous_studies", "sec-prev", styleCfg));

    // Arrow from Previous box down and into Included Box
    const prevTargetY = r6Y + hBox9 / 2;
    el.push(`
      <path d="M ${prevColX + boxW / 2} ${r2Y + prevH} L ${prevColX + boxW / 2} ${prevTargetY} L ${col1X} ${prevTargetY}" fill="none" stroke="${th.arrowColor}" stroke-width="1.2" marker-end="url(#arrow)" />
    `);
  }

  // 3. TOP HEADERS
  // Header 1: Databases & Registers (Amber/Goldenrod pill spanning Col 1 and Col 2)
  const headerDbText = (state.options.includeNew || state.options.previous) ? (t.header_db_new || t.header_db) : t.header_db;
  el.push(drawHeaderPill(col1X, r1Y, mainTrackWidth, headerHeight, headerDbText, th.headerDbBg, th.headerDbText, styleCfg));

  // Header 2: Other Methods (Grey pill spanning Col 3 and Col 4)
  if (state.options.other) {
    const headerOtherText = (state.options.includeNew || state.options.previous) ? (t.header_other_new || t.header_other) : t.header_other;
    el.push(drawHeaderPill(col3X, r1Y, otherTrackWidth, headerHeight, headerOtherText, th.headerOtherBg, th.headerOtherText, styleCfg));
  }

  // 4. ROW 2: IDENTIFICATION
  // Box 1 (Col 1): Records identified from Databases & Registers
  el.push(drawBoxWhite(col1X, r2Y, boxW, hBox1, box1Lines, th, "container-specific-dbs", "sec-ident", styleCfg));

  // Horizontal Arrow: Box 1 -> Box 2 (Always centered on the shorter box so it connects to BOTH boxes!)
  const r2MidY = r2Y + Math.min(hBox1, hBox2) / 2;
  el.push(drawArrow(col1X + boxW, r2MidY, col2X, r2MidY, th.arrowColor));

  // Box 2 (Col 2): Records removed before screening
  el.push(drawBoxWhite(col2X, r2Y, boxW, hBox2, box2Lines, th, "container-pre-screen", "sec-screen", styleCfg));

  // Box 10 (Col 3, Other Track): Records identified from other sources
  if (state.options.other) {
    el.push(drawBoxGrey(col3X, r2Y, boxW, hBox10, box10Lines, th, "container-other-methods", "sec-ident", styleCfg));
  }

  // 5. ROW 3: SCREENING
  // Vertical Arrow: Box 1 -> Box 3
  el.push(drawArrow(col1X + boxW / 2, r2Y + hBox1, col1X + boxW / 2, r3Y, th.arrowColor));

  // Box 3 (Col 1): Records screened
  el.push(drawBoxWhite(col1X, r3Y, boxW, hBox3, box3Lines, th, "inp-records_screened", "sec-screen", styleCfg));

  // Horizontal Arrow: Box 3 -> Box 4
  const r3MidY = r3Y + Math.min(hBox3, hBox4) / 2;
  el.push(drawArrow(col1X + boxW, r3MidY, col2X, r3MidY, th.arrowColor));

  // Box 4 (Col 2): Records excluded during screening
  el.push(drawBoxWhite(col2X, r3Y, boxW, hBox4, box4Lines, th, "container-screening-reasons", "sec-screen", styleCfg));

  // In Other Track: Arrow straight down from Box 10 past Row 3 down to Box 11 in Row 4!
  if (state.options.other) {
    el.push(drawArrow(col3X + boxW / 2, r2Y + hBox10, col3X + boxW / 2, r4Y, th.arrowColor));
  }

  // 6. ROW 4: RETRIEVAL / SOUGHT
  // Vertical Arrow: Box 3 -> Box 5
  el.push(drawArrow(col1X + boxW / 2, r3Y + hBox3, col1X + boxW / 2, r4Y, th.arrowColor));

  // Box 5 (Col 1): Reports sought for retrieval
  el.push(drawBoxWhite(col1X, r4Y, boxW, hBox5, box5Lines, th, "inp-dbr_sought_reports", "sec-elig", styleCfg));

  // Horizontal Arrow: Box 5 -> Box 6
  const r4MidY = r4Y + Math.min(hBox5, hBox6) / 2;
  el.push(drawArrow(col1X + boxW, r4MidY, col2X, r4MidY, th.arrowColor));

  // Box 6 (Col 2): Reports not retrieved
  el.push(drawBoxWhite(col2X, r4Y, boxW, hBox6, box6Lines, th, "inp-dbr_notretrieved_reports", "sec-elig", styleCfg));

  // Other Track Row 4
  if (state.options.other) {
    // Box 11 (Col 3): Reports sought for retrieval
    el.push(drawBoxGrey(col3X, r4Y, boxW, hBox11, box11Lines, th, "inp-other_sought_reports", "sec-elig", styleCfg));

    // Horizontal Arrow: Box 11 -> Box 12
    const r4OtherMidY = r4Y + Math.min(hBox11, hBox12) / 2;
    el.push(drawArrow(col3X + boxW, r4OtherMidY, col4X, r4OtherMidY, th.arrowColor));

    // Box 12 (Col 4): Reports not retrieved
    el.push(drawBoxGrey(col4X, r4Y, boxW, hBox12, box12Lines, th, "inp-other_notretrieved_reports", "sec-elig", styleCfg));
  }

  // 7. ROW 5: ASSESSED / ELIGIBILITY
  // Vertical Arrow: Box 5 -> Box 7
  el.push(drawArrow(col1X + boxW / 2, r4Y + hBox5, col1X + boxW / 2, r5Y, th.arrowColor));

  // Box 7 (Col 1): Reports assessed for eligibility
  el.push(drawBoxWhite(col1X, r5Y, boxW, hBox7, box7Lines, th, "inp-dbr_assessed", "sec-elig", styleCfg));

  // Horizontal Arrow: Box 7 -> Box 8
  const r5MidY = r5Y + Math.min(hBox7, hBox8) / 2;
  el.push(drawArrow(col1X + boxW, r5MidY, col2X, r5MidY, th.arrowColor));

  // Box 8 (Col 2): Reports excluded with reasons
  el.push(drawBoxWhite(col2X, r5Y, boxW, hBox8, box8Lines, th, "dbr-reasons-list", "sec-elig", styleCfg));

  // Other Track Row 5
  if (state.options.other) {
    // Vertical Arrow: Box 11 -> Box 13
    el.push(drawArrow(col3X + boxW / 2, r4Y + hBox11, col3X + boxW / 2, r5Y, th.arrowColor));

    // Box 13 (Col 3): Reports assessed for eligibility
    el.push(drawBoxGrey(col3X, r5Y, boxW, hBox13, box13Lines, th, "inp-other_assessed", "sec-elig", styleCfg));

    // Horizontal Arrow: Box 13 -> Box 14
    const r5OtherMidY = r5Y + Math.min(hBox13, hBox14) / 2;
    el.push(drawArrow(col3X + boxW, r5OtherMidY, col4X, r5OtherMidY, th.arrowColor));

    // Box 14 (Col 4): Reports excluded with reasons
    el.push(drawBoxGrey(col4X, r5Y, boxW, hBox14, box14Lines, th, "other-reasons-list", "sec-elig", styleCfg));
  }

  // 7B. ROW 5B & 5C: DATA EXTRACTION STAGE (IF ENABLED)
  if (useExtractionStage) {
    // Vertical Arrow: Box 7 (Assessed for Eligibility) -> Box 7B (Included in Data Extraction)
    el.push(drawArrow(col1X + boxW / 2, r5Y + hBox7, col1X + boxW / 2, r5bY, th.arrowColor));

    // Box 7B (Col 1): Reports included in data extraction
    el.push(drawBoxWhite(col1X, r5bY, boxW, hBox7b, box7bLines, th, "inp-dbr_extraction_assessed", "sec-elig", styleCfg));

    // Elbow Arrow: From Box 13 (Other Methods Assessed) into right edge of Box 7B (Reports included in data extraction)
    if (state.options.other) {
      const elbowStartX = col3X + boxW / 2;
      const elbowStartY = r5Y + hBox13;
      const elbowTargetX = col1X + boxW;
      const elbowTargetY = r5bY + hBox7b / 2;

      el.push(`
        <path d="M ${elbowStartX} ${elbowStartY} L ${elbowStartX} ${elbowTargetY} L ${elbowTargetX} ${elbowTargetY}" fill="none" stroke="${th.arrowColor}" stroke-width="1.2" marker-end="url(#arrow)" />
      `);
    }

    // Horizontal Arrow: Branches from the vertical line below Box 7B into left edge of Box 8B (Reports excluded during data extraction)
    const r5cMidY = r5cY + hBox8b / 2;
    el.push(drawArrow(col1X + boxW / 2, r5cMidY, col2X, r5cMidY, th.arrowColor));

    // Box 8B (Col 2): Reports excluded during data extraction
    el.push(drawBoxWhite(col2X, r5cY, boxW, hBox8b, box8bLines, th, "extraction-reasons-list", "sec-elig", styleCfg));
  }

  // 8. ROW 6: INCLUDED
  // Vertical Arrow: Box 7B (or Box 7) -> Box 9
  const mainPreIncludedBottomY = useExtractionStage ? (r5bY + hBox7b) : (r5Y + hBox7);
  el.push(drawArrow(col1X + boxW / 2, mainPreIncludedBottomY, col1X + boxW / 2, r6Y, th.arrowColor));

  // Box 9 (Col 1): New studies included in review
  el.push(drawBoxWhite(col1X, r6Y, boxW, hBox9, box9Lines, th, "inp-new_studies", "sec-inc", styleCfg));

  // Elbow Arrow from Box 13 (Other Track) to right edge of Box 9 ONLY when Data Extraction stage is disabled
  if (state.options.other && !useExtractionStage) {
    const elbowStartX = col3X + boxW / 2;
    const elbowStartY = r5Y + hBox13;
    const elbowTargetX = col1X + boxW;
    const elbowTargetY = r6Y + hBox9 / 2;

    el.push(`
      <path d="M ${elbowStartX} ${elbowStartY} L ${elbowStartX} ${elbowTargetY} L ${elbowTargetX} ${elbowTargetY}" fill="none" stroke="${th.arrowColor}" stroke-width="1.2" marker-end="url(#arrow)" />
    `);
  }

  // 9. ROW 7: META-ANALYSIS (OPTIONAL)
  if (state.options.metaAnalysis) {
    el.push(drawArrow(col1X + boxW / 2, r6Y + hBox9, col1X + boxW / 2, r7Y, th.arrowColor));
    el.push(drawBoxWhite(col1X, r7Y, boxW, r7Height, metaLines, th, "inp-total_studies_ma", "sec-inc", styleCfg));
  }

  svg.innerHTML = el.join("\n");
  updateTransparencyPreviewClasses();
  renderCharts();
}

// =========================================================================
// SVG DRAWING UTILITIES
// =========================================================================

// Top Rounded Pill Headers
function drawHeaderPill(x, y, w, h, text, bg, color, styleCfg = {}) {
  const font = styleCfg.fontFamily || "-apple-system, BlinkMacSystemFont, Arial, sans-serif";
  const rx = Math.max(4, Math.min(12, styleCfg.boxRadius ? Math.max(9, styleCfg.boxRadius) : 9));
  const finalTxt = applyTextReplacements(text);
  return `
    <g class="header-pill">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${bg}" stroke="none" />
      <text x="${x + w / 2}" y="${y + h / 2 + 3.5}" fill="${color}" font-size="10.5" font-weight="700" text-anchor="middle" font-family="${escapeHtml(font)}">
        ${escapeHtml(finalTxt)}
      </text>
    </g>
  `;
}

// Side Stage Badge Pills (Soft Blue #adcbf0, Vertical Text)
function drawStagePill(x, y, w, h, label, th, styleCfg = {}) {
  const centerX = x + w / 2;
  const centerY = y + h / 2;
  const font = styleCfg.fontFamily || "-apple-system, BlinkMacSystemFont, Arial, sans-serif";
  const finalLabel = applyTextReplacements(label);
  return `
    <g class="stage-pill">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${th.stageBadgeBg}" stroke="none" />
      <text x="${centerX}" y="${centerY + 3}" fill="${th.stageBadgeText}" font-size="11" font-weight="600" text-anchor="middle" transform="rotate(-90 ${centerX} ${centerY})" font-family="${escapeHtml(font)}">
        ${escapeHtml(finalLabel)}
      </text>
    </g>
  `;
}

// Databases & Registers Track Box (White/Transparent fill, Border, Centered Text, Clickable)
function drawBoxWhite(x, y, w, h, lines, th, targetFieldId = "", sectionId = "", styleCfg = {}) {
  const lineHeight = styleCfg.lineHeight || 13.5;
  const fontSize = styleCfg.fontSize || 10;
  const font = styleCfg.fontFamily || "-apple-system, BlinkMacSystemFont, Arial, sans-serif";
  const txtColor = styleCfg.textColor || th.textColor;
  const rx = Math.min(styleCfg.boxRadius || 0, Math.floor(h / 2) - 2);
  const strokeW = styleCfg.borderWidth || 1.0;
  const fill = styleCfg.transparentBoxes ? "none" : th.mainBoxBg;

  const startY = y + (h - (lines.length - 1) * lineHeight) / 2 + fontSize * 0.35;

  const textTags = lines.map((line, i) => {
    return `<text x="${x + w / 2}" y="${startY + i * lineHeight}" fill="${txtColor}" font-size="${fontSize}" font-weight="400" text-anchor="middle" font-family="${escapeHtml(font)}">${escapeHtml(line)}</text>`;
  }).join("\n");

  const clickAttr = targetFieldId ? `class="prisma-box-main clickable-box" data-target="${targetFieldId}" data-section="${sectionId}" title="Click to edit in form"` : `class="prisma-box-main"`;

  return `
    <g ${clickAttr}>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${th.mainBoxBorder}" stroke-width="${strokeW}" rx="${Math.max(0, rx)}" />
      ${textTags}
    </g>
  `;
}

// Other Methods Track Box (Centered Text, Clickable)
function drawBoxGrey(x, y, w, h, lines, th, targetFieldId = "", sectionId = "", styleCfg = {}) {
  const lineHeight = styleCfg.lineHeight || 13.5;
  const fontSize = styleCfg.fontSize || 10;
  const font = styleCfg.fontFamily || "-apple-system, BlinkMacSystemFont, Arial, sans-serif";
  const txtColor = styleCfg.textColor || th.textColor;
  const rx = Math.min(styleCfg.boxRadius || 0, Math.floor(h / 2) - 2);
  const strokeW = styleCfg.borderWidth || 1.0;

  const hasBorder = th.otherBoxBorder && th.otherBoxBorder !== "none";
  const fill = styleCfg.transparentBoxes ? "none" : th.otherBoxBg;
  const strokeColor = hasBorder ? th.otherBoxBorder : (styleCfg.transparentBoxes ? "#64748b" : "none");
  const strokeWidthAttr = strokeColor !== "none" ? ` stroke-width="${strokeW}"` : "";

  const startY = y + (h - (lines.length - 1) * lineHeight) / 2 + fontSize * 0.35;

  const textTags = lines.map((line, i) => {
    return `<text x="${x + w / 2}" y="${startY + i * lineHeight}" fill="${txtColor}" font-size="${fontSize}" font-weight="400" text-anchor="middle" font-family="${escapeHtml(font)}">${escapeHtml(line)}</text>`;
  }).join("\n");

  const clickAttr = targetFieldId ? `class="prisma-box-other clickable-box" data-target="${targetFieldId}" data-section="${sectionId}" title="Click to edit in form"` : `class="prisma-box-other"`;

  return `
    <g ${clickAttr}>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${strokeColor}"${strokeWidthAttr} rx="${Math.max(0, rx)}" />
      ${textTags}
    </g>
  `;
}

// Straight Line Arrow with Marker
function drawArrow(x1, y1, x2, y2, color) {
  return `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2" marker-end="url(#arrow)" />
  `;
}

// =========================================================================
// PUBLICATION-GRADE ANALYTICS CHARTS ENGINE (PIE/DONUT, FUNNEL, EXCLUSIONS)
// =========================================================================
function getChartPalette() {
  const theme = state.options.theme || "scientific_teal";
  if (theme === "modern_blue") {
    return ["#1d4ed8", "#3b82f6", "#0ea5e9", "#6366f1", "#14b8a6", "#f59e0b", "#64748b", "#ec4899"];
  }
  if (theme === "classic") {
    return ["#0f172a", "#334155", "#475569", "#64748b", "#94a3b8", "#1e293b", "#cbd5e1", "#020617"];
  }
  if (theme === "official") {
    return ["#d97706", "#2563eb", "#0d9488", "#6366f1", "#64748b", "#f59e0b", "#059669", "#dc2626"];
  }
  // scientific_teal default
  return ["#014e62", "#00ada0", "#0284c7", "#0f766e", "#475569", "#f59e0b", "#6366f1", "#e11d48"];
}

function renderCharts() {
  if (!document.getElementById("chart-pie-svg")) return;
  renderPieChart();
  renderFunnelChart();
  renderReasonsChart();
  updateTransparencyPreviewClasses();
}

function renderPieChart() {
  const svg = document.getElementById("chart-pie-svg");
  if (!svg) return;

  const fontKey = state.options.fontFamily || "system";
  const font = FONT_FAMILIES[fontKey] || FONT_FAMILIES.system;
  const th = getEffectiveTheme();
  const isDark = !!state.options.darkMode;
  const primaryText = state.options.textColor ? getEffectiveTextColor(th) : (isDark ? "#f8fafc" : "#0f172a");
  const secondaryText = isDark ? "#cbd5e1" : "#64748b";
  const canvasBg = isDark ? "#0b1120" : "#ffffff";
  const trackBg = isDark ? "#1e293b" : "#f1f5f9";
  const transparentBg = !!state.options.transparentBg;
  const chartType = document.getElementById("opt-chart-pie-type")?.value || "donut";
  const includeOther = !!document.getElementById("chk-chart-pie-other")?.checked;
  const palette = getChartPalette();
  const isPt = state.options.lang === "pt";

  const items = [];
  if (state.options.dbDetail && state.data.databases?.length) {
    state.data.databases.forEach(d => {
      const c = parseInt(d.count, 10) || 0;
      if (c > 0) items.push({ label: d.name, count: c });
    });
  } else if ((state.data.database_results || 0) > 0) {
    items.push({ label: isPt ? "Bases de Dados" : "Databases", count: state.data.database_results });
  }

  if (state.options.regDetail && state.data.registers?.length) {
    state.data.registers.forEach(r => {
      const c = parseInt(r.count, 10) || 0;
      if (c > 0) items.push({ label: r.name, count: c });
    });
  } else if ((state.data.register_results || 0) > 0) {
    items.push({ label: isPt ? "Registros" : "Registers", count: state.data.register_results });
  }

  if (includeOther && state.options.other) {
    const web = parseInt(state.data.website_results, 10) || 0;
    const org = parseInt(state.data.organisation_results, 10) || 0;
    const cit = parseInt(state.data.citations_results, 10) || 0;
    if (web > 0) items.push({ label: isPt ? "Sites" : "Websites", count: web });
    if (org > 0) items.push({ label: isPt ? "Organizações" : "Organisations", count: org });
    if (cit > 0) items.push({ label: isPt ? "Buscas por citações" : "Citation searching", count: cit });
  }

  items.sort((a, b) => b.count - a.count);
  const total = items.reduce((acc, it) => acc + it.count, 0);

  const width = 660;
  const height = Math.max(300, 90 + items.length * 30);
  svg.setAttribute("width", width);
  svg.setAttribute("height", height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const bgRect = transparentBg ? "" : `<rect x="0" y="0" width="${width}" height="${height}" fill="${canvasBg}" />`;
  const titleText = isPt ? "Registros Identificados por Fonte" : "Records Identified by Source";

  if (total === 0) {
    svg.innerHTML = `${bgRect}<text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="#64748b" font-size="13" font-family="${escapeHtml(font)}">Nenhum registro encontrado para exibir.</text>`;
    return;
  }

  const cx = 175;
  const cy = Math.max(165, height / 2 + 12);
  const outerR = 112;
  const innerR = chartType === "donut" ? 60 : 0;

  let curAngle = -Math.PI / 2;
  const sliceEls = [];
  const labelEls = [];

  items.forEach((it, idx) => {
    const frac = it.count / total;
    const angle = frac * Math.PI * 2;
    const color = palette[idx % palette.length];

    if (items.length === 1 || frac >= 0.9999) {
      if (innerR > 0) {
        const midR = (outerR + innerR) / 2;
        sliceEls.push(`<circle cx="${cx}" cy="${cy}" r="${midR}" fill="none" stroke="${color}" stroke-width="${outerR - innerR}" />`);
      } else {
        sliceEls.push(`<circle cx="${cx}" cy="${cy}" r="${outerR}" fill="${color}" stroke="#ffffff" stroke-width="2" />`);
      }
      labelEls.push(`<text x="${cx}" y="${innerR > 0 ? cy - outerR + 24 : cy + 4}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="${escapeHtml(font)}">100%</text>`);
    } else {
      const startAngle = curAngle;
      const endAngle = curAngle + angle;
      const largeArc = angle > Math.PI ? 1 : 0;

      const x1 = cx + outerR * Math.cos(startAngle);
      const y1 = cy + outerR * Math.sin(startAngle);
      const x2 = cx + outerR * Math.cos(endAngle);
      const y2 = cy + outerR * Math.sin(endAngle);

      let pathD = "";
      if (innerR > 0) {
        const ix1 = cx + innerR * Math.cos(endAngle);
        const iy1 = cy + innerR * Math.sin(endAngle);
        const ix2 = cx + innerR * Math.cos(startAngle);
        const iy2 = cy + innerR * Math.sin(startAngle);
        pathD = `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${ix1.toFixed(2)} ${iy1.toFixed(2)} A ${innerR} ${innerR} 0 ${largeArc} 0 ${ix2.toFixed(2)} ${iy2.toFixed(2)} Z`;
      } else {
        pathD = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
      }

      sliceEls.push(`<path d="${pathD}" fill="${color}" stroke="${transparentBg ? '#0f172a' : '#ffffff'}" stroke-width="${transparentBg ? 1 : 2}" />`);

      if (frac >= 0.055) {
        const midAngle = startAngle + angle / 2;
        const labelR = innerR > 0 ? (outerR + innerR) / 2 : outerR * 0.65;
        const lx = cx + labelR * Math.cos(midAngle);
        const ly = cy + labelR * Math.sin(midAngle) + 4;
        labelEls.push(`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="${escapeHtml(font)}">${(frac * 100).toFixed(1)}%</text>`);
      }
      curAngle = endAngle;
    }
  });

  const centerText = chartType === "donut" ? `
    <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="${primaryText}" font-size="20" font-weight="700" font-family="${escapeHtml(font)}">${total.toLocaleString()}</text>
    <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="${secondaryText}" font-size="10" font-weight="600" font-family="${escapeHtml(font)}">${isPt ? "registros" : "records"}</text>
  ` : "";

  const legendX = 335;
  const legendStartY = Math.max(66, cy - (items.length * 28) / 2 + 8);
  const legendEls = items.map((it, idx) => {
    const y = legendStartY + idx * 28;
    const color = palette[idx % palette.length];
    const pct = ((it.count / total) * 100).toFixed(1);
    return `
      <g>
        <rect x="${legendX}" y="${y - 10}" width="12" height="12" rx="3" fill="${color}" />
        <text x="${legendX + 20}" y="${y}" fill="${primaryText}" font-size="11.5" font-weight="600" font-family="${escapeHtml(font)}">${escapeHtml(it.label)}</text>
        <text x="${width - 24}" y="${y}" text-anchor="end" fill="${secondaryText}" font-size="11.5" font-weight="600" font-family="${escapeHtml(font)}">n = ${it.count.toLocaleString()} (${pct}%)</text>
      </g>
    `;
  }).join("\n");

  svg.innerHTML = `
    ${bgRect}
    <text x="24" y="30" fill="${primaryText}" font-size="14" font-weight="700" font-family="${escapeHtml(font)}">${escapeHtml(titleText)}</text>
    <text x="24" y="46" fill="${secondaryText}" font-size="10.5" font-family="${escapeHtml(font)}">Total: n = ${total.toLocaleString()} ${includeOther && state.options.other ? (isPt ? "(Bases + Outras Fontes)" : "(Databases + Other Sources)") : (isPt ? "(Bases de Dados)" : "(Databases)")}</text>
    ${sliceEls.join("\n")}
    ${labelEls.join("\n")}
    ${centerText}
    ${legendEls}
  `;

  // Update Canva-ready data table for Pie/Donut chart
  const pieHeaders = isPt ? ["Base de Dados", "Registros"] : ["Database / Source", "Records"];
  const pieRows = items.map(it => ({
    label: it.label,
    value: it.count,
    pct: total > 0 ? ((it.count / total) * 100).toFixed(1) + "%" : "0%"
  }));
  lastChartTables.pie = {
    filename: `Canva_PRISMA_Databases_${new Date().toISOString().slice(0, 10)}.csv`,
    headers: pieHeaders,
    rows: pieRows
  };
  renderCanvaDataTable("table-pie-container", pieHeaders, pieRows);
}

function renderFunnelChart() {
  const svg = document.getElementById("chart-funnel-svg");
  if (!svg) return;

  const fontKey = state.options.fontFamily || "system";
  const font = FONT_FAMILIES[fontKey] || FONT_FAMILIES.system;
  const th = getEffectiveTheme();
  const isDark = !!state.options.darkMode;
  const primaryText = state.options.textColor ? getEffectiveTextColor(th) : (isDark ? "#f8fafc" : "#0f172a");
  const secondaryText = isDark ? "#cbd5e1" : "#64748b";
  const canvasBg = isDark ? "#0b1120" : "#ffffff";
  const trackBg = isDark ? "#1e293b" : "#f1f5f9";
  const transparentBg = !!state.options.transparentBg;
  const includeOther = document.getElementById("chk-chart-funnel-other")?.checked !== false;
  const scaleMode = document.getElementById("opt-chart-funnel-scale")?.value || "visual";
  const palette = getChartPalette();
  const isPt = state.options.lang === "pt";

  const dbIdent = (parseInt(state.data.database_results, 10) || 0) + (parseInt(state.data.register_results, 10) || 0);
  const otherIdent = (includeOther && state.options.other)
    ? ((parseInt(state.data.website_results, 10) || 0) + (parseInt(state.data.organisation_results, 10) || 0) + (parseInt(state.data.citations_results, 10) || 0))
    : 0;

  const preRemoved = (parseInt(state.data.duplicates, 10) || 0) + (parseInt(state.data.excluded_automatic, 10) || 0) + (parseInt(state.data.excluded_other, 10) || 0);
  const screenedDb = parseInt(state.data.records_screened, 10) || 0;
  const soughtDb = parseInt(state.data.dbr_sought_reports, 10) || 0;
  const soughtOther = (includeOther && state.options.other) ? (parseInt(state.data.other_sought_reports, 10) || 0) : 0;
  const assessedDb = parseInt(state.data.dbr_assessed, 10) || 0;
  const assessedOther = (includeOther && state.options.other) ? (parseInt(state.data.other_assessed, 10) || 0) : 0;

  const useExtraction = state.options.dataExtraction !== false;
  const extractionCount = parseInt(state.data.dbr_extraction_assessed, 10) || 0;
  const includedStudies = parseInt(state.data.new_studies, 10) || 0;

  const stages = [
    {
      label: isPt ? "Registros Identificados" : "Records Identified",
      sub: otherIdent > 0 ? `${dbIdent.toLocaleString()} DB + ${otherIdent.toLocaleString()} ${isPt ? "Outros" : "Other"}` : `${dbIdent.toLocaleString()} DB`,
      value: dbIdent + otherIdent,
      dropText: ""
    },
    {
      label: isPt ? "Após Duplicatas / Triados" : "After Deduplication / Screened",
      sub: otherIdent > 0 ? `${screenedDb.toLocaleString()} DB + ${otherIdent.toLocaleString()} ${isPt ? "Outros" : "Other"}` : `${screenedDb.toLocaleString()} DB`,
      value: screenedDb + otherIdent,
      dropText: preRemoved > 0 ? `-${preRemoved.toLocaleString()} ${isPt ? "removidos" : "removed"}` : ""
    },
    {
      label: isPt ? "Publicações Recuperadas" : "Reports Sought",
      sub: soughtOther > 0 ? `${soughtDb.toLocaleString()} DB + ${soughtOther.toLocaleString()} ${isPt ? "Outros" : "Other"}` : `${soughtDb.toLocaleString()} DB`,
      value: soughtDb + soughtOther,
      dropText: `-${(parseInt(state.data.records_excluded, 10) || 0).toLocaleString()} ${isPt ? "excluídos na triagem" : "excluded in screening"}`
    },
    {
      label: isPt ? "Publicações Avaliadas p/ Elegibilidade" : "Assessed for Eligibility",
      sub: assessedOther > 0 ? `${assessedDb.toLocaleString()} DB + ${assessedOther.toLocaleString()} ${isPt ? "Outros" : "Other"}` : `${assessedDb.toLocaleString()} DB`,
      value: assessedDb + assessedOther,
      dropText: ((soughtDb + soughtOther) - (assessedDb + assessedOther)) > 0
        ? `-${((soughtDb + soughtOther) - (assessedDb + assessedOther)).toLocaleString()} ${isPt ? "não recuperadas" : "not retrieved"}`
        : ""
    }
  ];

  if (useExtraction) {
    const eligDropped = (assessedDb + assessedOther) - extractionCount;
    stages.push({
      label: isPt ? "Extração de Dados" : "Included in Data Extraction",
      sub: isPt ? "Publicações elegíveis combinadas" : "Combined eligible reports",
      value: extractionCount,
      dropText: eligDropped > 0 ? `-${eligDropped.toLocaleString()} ${isPt ? "excluídas" : "excluded"}` : ""
    });
  }

  const prevBeforeIncluded = useExtraction ? extractionCount : (assessedDb + assessedOther);
  const finalDropped = Math.max(0, prevBeforeIncluded - includedStudies);
  stages.push({
    label: isPt ? "Estudos Incluídos na Revisão" : "Studies Included in Review",
    sub: `${parseInt(state.data.new_reports, 10) || 0} ${isPt ? "publicações" : "reports"}`,
    value: includedStudies,
    dropText: finalDropped > 0 ? `-${finalDropped.toLocaleString()} ${useExtraction ? (isPt ? "excluídas na extração" : "excluded in extraction") : (isPt ? "excluídas" : "excluded")}` : ""
  });

  const maxVal = Math.max(1, stages[0].value);
  const width = 700;
  const rowH = 54;
  const topY = 74;
  const height = topY + stages.length * rowH + 22;
  const funnelCenterX = 365;
  const maxBarW = 290;
  const minBarW = scaleMode === "linear" ? 8 : 54;

  function calcBarWidth(val) {
    if (val <= 0) return minBarW;
    if (scaleMode === "linear") {
      return Math.max(minBarW, (val / maxVal) * maxBarW);
    }
    const logFrac = Math.log10(val + 1) / Math.log10(maxVal + 1);
    return minBarW + logFrac * (maxBarW - minBarW);
  }

  svg.setAttribute("width", width);
  svg.setAttribute("height", height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const bgRect = transparentBg ? "" : `<rect x="0" y="0" width="${width}" height="${height}" fill="${canvasBg}" />`;
  const titleText = isPt ? "Funil de Seleção PRISMA" : "PRISMA Selection Funnel";
  const subtitleText = `${stages[0].value.toLocaleString()} → ${includedStudies.toLocaleString()} ${isPt ? "estudos incluídos" : "included studies"} (${((includedStudies / maxVal) * 100).toFixed(2)}% ${isPt ? "taxa de inclusão" : "retention"})`;

  const stageEls = stages.map((st, idx) => {
    const y = topY + idx * rowH;
    const barH = 38;
    const wTop = calcBarWidth(st.value);
    const nextVal = idx < stages.length - 1 ? stages[idx + 1].value : st.value;
    const wBot = idx < stages.length - 1 ? (wTop * 0.72 + calcBarWidth(nextVal) * 0.28) : wTop * 0.88;

    const xTopL = funnelCenterX - wTop / 2;
    const xTopR = funnelCenterX + wTop / 2;
    const xBotL = funnelCenterX - wBot / 2;
    const xBotR = funnelCenterX + wBot / 2;

    const color = palette[Math.min(idx, palette.length - 1)];
    const pct = ((st.value / maxVal) * 100);
    const pctStr = pct >= 1 ? `${pct.toFixed(1)}%` : `${pct.toFixed(2)}%`;

    return `
      <g>
        <text x="20" y="${y + 16}" fill="${primaryText}" font-size="11.5" font-weight="700" font-family="${escapeHtml(font)}">${escapeHtml(st.label)}</text>
        <text x="20" y="${y + 31}" fill="${secondaryText}" font-size="10" font-family="${escapeHtml(font)}">${escapeHtml(st.sub)}</text>
        <polygon points="${xTopL.toFixed(1)},${y} ${xTopR.toFixed(1)},${y} ${xBotR.toFixed(1)},${y + barH} ${xBotL.toFixed(1)},${y + barH}" fill="${color}" opacity="0.92" />
        <text x="${funnelCenterX}" y="${y + 23}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="${escapeHtml(font)}">${st.value.toLocaleString()}</text>
        <text x="530" y="${y + 16}" fill="${primaryText}" font-size="11.5" font-weight="700" font-family="${escapeHtml(font)}">${pctStr}</text>
        ${st.dropText ? `<text x="530" y="${y + 31}" fill="${isDark ? '#fb7185' : '#e11d48'}" font-size="10" font-weight="600" font-family="${escapeHtml(font)}">${escapeHtml(st.dropText)}</text>` : ""}
      </g>
    `;
  }).join("\n");

  svg.innerHTML = `
    ${bgRect}
    <text x="20" y="30" fill="${primaryText}" font-size="14" font-weight="700" font-family="${escapeHtml(font)}">${escapeHtml(titleText)}</text>
    <text x="20" y="47" fill="${secondaryText}" font-size="10.5" font-family="${escapeHtml(font)}">${escapeHtml(subtitleText)}</text>
    ${stageEls}
  `;

  // Update Canva-ready data table for Funnel chart
  const funnelHeaders = isPt ? ["Etapa PRISMA", "Estudos / Registros"] : ["PRISMA Stage", "Records / Studies"];
  const funnelRows = stages.map(st => {
    const pct = ((st.value / maxVal) * 100);
    return {
      label: st.label,
      value: st.value,
      pct: pct >= 1 ? `${pct.toFixed(1)}%` : `${pct.toFixed(2)}%`
    };
  });
  lastChartTables.funnel = {
    filename: `Canva_PRISMA_Funnel_${new Date().toISOString().slice(0, 10)}.csv`,
    headers: funnelHeaders,
    rows: funnelRows
  };
  renderCanvaDataTable("table-funnel-container", funnelHeaders, funnelRows);
}

function renderReasonsChart() {
  const svg = document.getElementById("chart-reasons-svg");
  if (!svg) return;

  const fontKey = state.options.fontFamily || "system";
  const font = FONT_FAMILIES[fontKey] || FONT_FAMILIES.system;
  const th = getEffectiveTheme();
  const isDark = !!state.options.darkMode;
  const primaryText = state.options.textColor ? getEffectiveTextColor(th) : (isDark ? "#f8fafc" : "#0f172a");
  const secondaryText = isDark ? "#cbd5e1" : "#64748b";
  const canvasBg = isDark ? "#0b1120" : "#ffffff";
  const trackBg = isDark ? "#1e293b" : "#f1f5f9";
  const transparentBg = !!state.options.transparentBg;
  const scope = document.getElementById("opt-chart-reasons-scope")?.value || "all";
  const palette = getChartPalette();
  const isPt = state.options.lang === "pt";

  const lang = state.options.lang || "en";
  const aggregated = new Map();
  function addReasons(list) {
    (list || []).forEach(r => {
      const c = parseInt(r.count, 10) || 0;
      const rawName = String(r.reason || "").trim();
      if (!rawName || c <= 0) return;
      const name = applyTextReplacements(translateAcademicReason(rawName, lang));
      const key = name.toLowerCase();
      if (aggregated.has(key)) {
        aggregated.get(key).count += c;
      } else {
        aggregated.set(key, { reason: name, count: c });
      }
    });
  }

  if (scope === "all" || scope === "eligibility") addReasons(state.data.dbr_reasons);
  if ((scope === "all" || scope === "extraction") && state.options.dataExtraction !== false) addReasons(state.data.extraction_reasons);
  if ((scope === "all" || scope === "other") && state.options.other) addReasons(state.data.other_reasons);

  const items = Array.from(aggregated.values()).sort((a, b) => b.count - a.count);
  const total = items.reduce((acc, it) => acc + it.count, 0);
  const maxCount = items.length ? items[0].count : 1;

  const width = 680;
  const rowH = 34;
  const topY = 66;
  const height = Math.max(180, topY + items.length * rowH + 24);

  svg.setAttribute("width", width);
  svg.setAttribute("height", height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const bgRect = transparentBg ? "" : `<rect x="0" y="0" width="${width}" height="${height}" fill="${canvasBg}" />`;
  const titleText = isPt ? "Motivos de Exclusão de Publicações" : "Report Exclusion Reasons";

  if (items.length === 0) {
    svg.innerHTML = `${bgRect}<text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="#64748b" font-size="13" font-family="${escapeHtml(font)}">Nenhum motivo de exclusão com contagem > 0.</text>`;
    return;
  }

  const labelMaxX = 235;
  const barStartX = 248;
  const barMaxW = 315;

  const bars = items.map((it, idx) => {
    const y = topY + idx * rowH;
    const barW = Math.max(6, (it.count / maxCount) * barMaxW);
    const pct = ((it.count / total) * 100).toFixed(1);
    const color = palette[idx % palette.length];
    const displayLabel = it.reason.length > 32 ? it.reason.slice(0, 30) + "…" : it.reason;

    return `
      <g>
        <text x="${labelMaxX}" y="${y + 15}" text-anchor="end" fill="${primaryText}" font-size="11" font-weight="600" font-family="${escapeHtml(font)}">${escapeHtml(displayLabel)}</text>
        <rect x="${barStartX}" y="${y + 2}" width="${barMaxW}" height="18" rx="4" fill="${trackBg}" />
        <rect x="${barStartX}" y="${y + 2}" width="${barW.toFixed(1)}" height="18" rx="4" fill="${color}" />
        <text x="${barStartX + barW + 8}" y="${y + 15}" fill="${primaryText}" font-size="11" font-weight="700" font-family="${escapeHtml(font)}">n = ${it.count} (${pct}%)</text>
      </g>
    `;
  }).join("\n");

  svg.innerHTML = `
    ${bgRect}
    <text x="20" y="30" fill="${primaryText}" font-size="14" font-weight="700" font-family="${escapeHtml(font)}">${escapeHtml(titleText)}</text>
    <text x="20" y="46" fill="${secondaryText}" font-size="10.5" font-family="${escapeHtml(font)}">Total: n = ${total.toLocaleString()} ${isPt ? "publicações excluídas" : "excluded reports"}</text>
    ${bars}
  `;

  // Update Canva-ready data table for Exclusion Reasons chart
  const reasonsHeaders = isPt ? ["Motivo de Exclusão", "Publicações Excluídas"] : ["Exclusion Reason", "Excluded Reports"];
  const reasonsRows = items.map(it => ({
    label: it.reason,
    value: it.count,
    pct: total > 0 ? ((it.count / total) * 100).toFixed(1) + "%" : "0%"
  }));
  lastChartTables.reasons = {
    filename: `Canva_PRISMA_Exclusions_${new Date().toISOString().slice(0, 10)}.csv`,
    headers: reasonsHeaders,
    rows: reasonsRows
  };
  renderCanvaDataTable("table-reasons-container", reasonsHeaders, reasonsRows);
}

// =========================================================================
// SAVED VISUAL STYLE PRESETS (CANVA, WORD, CUSTOM THEMES)
// =========================================================================
const STYLE_PRESET_STORAGE_KEY = "prisma2020_style_presets";
const STYLE_PRESET_KEYS = [
  "theme", "fontFamily", "fontSize", "borderWidth", "boxRadius",
  "transparentBg", "transparentBoxes", "darkMode",
  "textColor", "borderColor", "boxBgColor", "otherBoxBgColor",
  "headerDbBg", "headerOtherBg", "stageBadgeBg"
];

const DEFAULT_STYLE_PRESETS = {
  "Canva Claro (Poppins • Transparente)": {
    theme: "scientific_teal",
    fontFamily: "poppins",
    fontSize: 10,
    borderWidth: 1.5,
    boxRadius: 10,
    transparentBg: true,
    transparentBoxes: true,
    darkMode: false,
    textColor: "#014E62",
    borderColor: "#014E62",
    boxBgColor: "",
    otherBoxBgColor: "",
    headerDbBg: "",
    headerOtherBg: "",
    stageBadgeBg: ""
  },
  "Canva Escuro (Slide Escuro • Transparente)": {
    theme: "scientific_teal",
    fontFamily: "poppins",
    fontSize: 10,
    borderWidth: 1.5,
    boxRadius: 10,
    transparentBg: true,
    transparentBoxes: true,
    darkMode: true,
    textColor: "",
    borderColor: "",
    boxBgColor: "",
    otherBoxBgColor: "",
    headerDbBg: "",
    headerOtherBg: "",
    stageBadgeBg: ""
  },
  "Dissertação Word (Clássico • Fundo Branco)": {
    theme: "scientific_teal",
    fontFamily: "system",
    fontSize: 10,
    borderWidth: 1.0,
    boxRadius: 0,
    transparentBg: false,
    transparentBoxes: false,
    darkMode: false,
    customCss: '',
    textReplacements: [],
    textColor: "",
    borderColor: "",
    boxBgColor: "",
    otherBoxBgColor: "",
    headerDbBg: "",
    headerOtherBg: "",
    stageBadgeBg: ""
  }
};

function loadStylePresets() {
  try {
    const raw = localStorage.getItem(STYLE_PRESET_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) {
        return parsed;
      }
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_STYLE_PRESETS));
}

function saveStylePresets(presetsObj) {
  try {
    localStorage.setItem(STYLE_PRESET_STORAGE_KEY, JSON.stringify(presetsObj));
  } catch (e) {}
}

function renderStylePresetsDropdown(selectedName = "") {
  const sel = document.getElementById("opt-stylePreset");
  if (!sel) return;
  const presets = loadStylePresets();
  const names = Object.keys(presets);
  sel.innerHTML = `<option value="">Selecionar tema salvo (${names.length})...</option>` +
    names.map(name => `<option value="${escapeHtml(name)}" ${name === selectedName ? "selected" : ""}>${escapeHtml(name)}</option>`).join("");
}

function applyStylePreset(name) {
  const presets = loadStylePresets();
  const preset = presets[name];
  if (!preset) return;
  STYLE_PRESET_KEYS.forEach(k => {
    if (preset[k] !== undefined) {
      state.options[k] = preset[k];
    }
  });
  syncUIFromState();
  autoSave();
  renderDiagram();
  renderCharts();
  fitToScreen();
  showToast(`🎨 Tema "${name}" aplicado!`);
}

function saveCurrentAsStylePreset() {
  const sel = document.getElementById("opt-stylePreset");
  const suggested = (sel && sel.value) ? sel.value : "Meu Tema Personalizado";
  const name = prompt("Nome para salvar este conjunto visual (fonte, cores, cantos, fundo):", suggested);
  if (!name || !name.trim()) return;
  const cleanName = name.trim();
  const presets = loadStylePresets();
  const snapshot = {};
  STYLE_PRESET_KEYS.forEach(k => {
    snapshot[k] = state.options[k];
  });
  presets[cleanName] = snapshot;
  saveStylePresets(presets);
  renderStylePresetsDropdown(cleanName);
  autoSave();
  showToast(`🎨 Tema "${cleanName}" salvo com sucesso!`);
}

function deleteSelectedStylePreset() {
  const sel = document.getElementById("opt-stylePreset");
  const name = sel?.value;
  if (!name) {
    alert("Selecione primeiro o tema salvo que deseja excluir.");
    return;
  }
  if (!confirm(`Excluir o tema salvo "${name}"?`)) return;
  const presets = loadStylePresets();
  delete presets[name];
  saveStylePresets(presets);
  renderStylePresetsDropdown("");
  showToast(`Tema "${name}" excluído.`);
}

// =========================================================================
// CANVA-READY DATA TABLES ENGINE (TSV CLIPBOARD PASTE + CLEAN CSV EXPORT)
// =========================================================================
const lastChartTables = {
  pie: null,
  funnel: null,
  reasons: null
};

function renderCanvaDataTable(containerId, headers, rows) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!rows || rows.length === 0) {
    el.innerHTML = `<div class="text-[11px] text-slate-400 italic py-1">Sem dados para tabular.</div>`;
    return;
  }
  el.innerHTML = `
    <table class="w-full text-[11px] bg-white border border-slate-200 rounded-lg overflow-hidden">
      <thead class="bg-slate-100 text-slate-700 font-semibold">
        <tr>
          <th class="text-left px-2.5 py-1.5 border-b border-slate-200">${escapeHtml(headers[0])}</th>
          <th class="text-right px-2.5 py-1.5 border-b border-slate-200 font-mono">${escapeHtml(headers[1])}</th>
          <th class="text-right px-2.5 py-1.5 border-b border-slate-200 text-slate-500">%</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        ${rows.map(r => `
          <tr class="hover:bg-slate-50">
            <td class="px-2.5 py-1 text-slate-800 font-medium">${escapeHtml(r.label)}</td>
            <td class="px-2.5 py-1 text-right font-mono font-bold text-slate-900">${r.value}</td>
            <td class="px-2.5 py-1 text-right font-mono text-slate-500">${escapeHtml(r.pct)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function copyCanvaTable(tableKey) {
  const tbl = lastChartTables[tableKey];
  if (!tbl || !tbl.rows.length) return;
  // Exact 2-column TSV (Category TAB PureInteger) so Canva parses numbers cleanly on Ctrl+V in cell A1
  const lines = [
    `${tbl.headers[0]}\t${tbl.headers[1]}`,
    ...tbl.rows.map(r => `${String(r.label).replace(/\t|\r|\n/g, " ")}\t${r.value}`)
  ];
  const tsv = lines.join("\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(tsv).then(() => {
      showToast("📋 Tabela copiada! No Canva, clique na célula A1 do gráfico e aperte Ctrl+V.");
    }).catch(() => {
      prompt("Copie a tabela abaixo (Ctrl+C) e cole na célula A1 do gráfico no Canva:", tsv);
    });
  } else {
    prompt("Copie a tabela abaixo (Ctrl+C) e cole na célula A1 do gráfico no Canva:", tsv);
  }
}

function downloadCanvaCsv(tableKey) {
  const tbl = lastChartTables[tableKey];
  if (!tbl || !tbl.rows.length) return;
  const escCsv = (v) => {
    const s = String(v);
    return (s.includes(",") || s.includes('"') || s.includes("\n")) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csvLines = [
    `${escCsv(tbl.headers[0])},${escCsv(tbl.headers[1])}`,
    ...tbl.rows.map(r => `${escCsv(r.label)},${r.value}`)
  ];
  const blob = new Blob(["\uFEFF" + csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = tbl.filename || "Canva_PRISMA_Data.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("📥 CSV pronto para importar no Canva baixado!");
}

// =========================================================================
// IN-APP TEXT & VOICE NATURAL LANGUAGE ASSISTANT (OFFLINE + OPTIONAL GEMINI)
// =========================================================================
let aiVoiceRecognition = null;
let aiIsListening = false;
let aiTtsEnabled = false;

function applyCustomCss() {
  let styleEl = document.getElementById("prisma-custom-css");
  const css = String(state.options.customCss || "").trim();
  if (!css) {
    if (styleEl) styleEl.remove();
    return;
  }
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "prisma-custom-css";
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = css;
}

function initAiAssistant() {
  const panel = document.getElementById("ai-chat-panel");
  const btnToggle = document.getElementById("btn-ai-chat-toggle");
  const btnClose = document.getElementById("btn-ai-chat-close");
  const btnSettings = document.getElementById("btn-ai-settings-toggle");
  const settingsBox = document.getElementById("ai-chat-settings");
  const btnTts = document.getElementById("btn-ai-tts-toggle");
  const iconTts = document.getElementById("icon-ai-tts");
  const inpKey = document.getElementById("inp-gemini-key");
  const btnSaveKey = document.getElementById("btn-save-gemini-key");
  const inpChat = document.getElementById("inp-ai-chat");
  const btnSend = document.getElementById("btn-ai-send");
  const btnVoice = document.getElementById("btn-ai-voice");

  if (inpKey) {
    inpKey.value = localStorage.getItem("prisma2020_gemini_key") || "";
  }

  btnToggle?.addEventListener("click", () => {
    panel?.classList.toggle("hidden");
    if (panel && !panel.classList.contains("hidden")) {
      inpChat?.focus();
    }
  });
  btnClose?.addEventListener("click", () => panel?.classList.add("hidden"));
  btnSettings?.addEventListener("click", () => settingsBox?.classList.toggle("hidden"));

  btnTts?.addEventListener("click", () => {
    aiTtsEnabled = !aiTtsEnabled;
    if (iconTts) {
      iconTts.className = aiTtsEnabled ? "fa-solid fa-volume-high text-teal-300" : "fa-solid fa-volume-xmark";
    }
    showToast(aiTtsEnabled ? "🔊 Respostas por voz ativadas." : "🔇 Respostas por voz desativadas.");
  });

  btnSaveKey?.addEventListener("click", () => {
    const val = (inpKey?.value || "").trim();
    if (val) {
      localStorage.setItem("prisma2020_gemini_key", val);
      showToast("🔑 Chave Gemini salva localmente neste navegador!");
    } else {
      localStorage.removeItem("prisma2020_gemini_key");
      showToast("Chave Gemini removida (usando modo local offline).");
    }
    settingsBox?.classList.add("hidden");
  });

  const submitChat = () => {
    const text = (inpChat?.value || "").trim();
    if (!text) return;
    inpChat.value = "";
    handleNaturalLanguageCommand(text);
  };

  btnSend?.addEventListener("click", submitChat);
  inpChat?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitChat();
    }
  });

  document.querySelectorAll(".btn-ai-quick").forEach(btn => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-cmd");
      if (cmd) handleNaturalLanguageCommand(cmd);
    });
  });

  // Web Speech API voice input (pt-BR / en-US)
  btnVoice?.addEventListener("click", toggleAiVoiceInput);
}

function appendAiChatMessage(role, text) {
  const container = document.getElementById("ai-chat-messages");
  if (!container) return;
  const bubble = document.createElement("div");
  if (role === "user") {
    bubble.className = "ml-8 bg-indigo-600 text-white rounded-xl rounded-br-sm px-3 py-2 text-[11px] leading-relaxed shadow-2xs";
  } else {
    bubble.className = "mr-4 bg-white border border-slate-200 text-slate-700 rounded-xl rounded-bl-sm px-3 py-2 text-[11px] leading-relaxed shadow-2xs";
  }
  bubble.textContent = text;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function speakAiReply(text) {
  if (!aiTtsEnabled || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.options.lang === "en" ? "en-US" : "pt-BR";
    window.speechSynthesis.speak(utter);
  } catch (e) {}
}

function toggleAiVoiceInput() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const btnVoice = document.getElementById("btn-ai-voice");
  const iconVoice = document.getElementById("icon-ai-voice");
  const inpChat = document.getElementById("inp-ai-chat");

  if (!SpeechRec) {
    appendAiChatMessage("assistant", "Seu navegador não suporta reconhecimento de voz (use Chrome ou Edge). Você pode digitar normalmente aqui!");
    return;
  }

  if (aiIsListening && aiVoiceRecognition) {
    aiVoiceRecognition.stop();
    return;
  }

  const rec = new SpeechRec();
  rec.lang = "pt-BR";
  rec.interimResults = true;
  rec.continuous = false;
  aiVoiceRecognition = rec;

  rec.onstart = () => {
    aiIsListening = true;
    btnVoice?.classList.add("bg-rose-600", "text-white", "border-rose-600", "animate-pulse");
    btnVoice?.classList.remove("bg-slate-100", "text-slate-700");
    if (iconVoice) iconVoice.className = "fa-solid fa-stop text-sm";
  };

  rec.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    if (inpChat) inpChat.value = transcript;
    if (event.results[event.results.length - 1].isFinal) {
      const finalCmd = transcript.trim();
      if (finalCmd) {
        if (inpChat) inpChat.value = "";
        handleNaturalLanguageCommand(finalCmd);
      }
    }
  };

  rec.onerror = (e) => {
    appendAiChatMessage("assistant", `Erro no microfone (${e.error}). Verifique a permissão de áudio do navegador.`);
  };

  rec.onend = () => {
    aiIsListening = false;
    btnVoice?.classList.remove("bg-rose-600", "text-white", "border-rose-600", "animate-pulse");
    btnVoice?.classList.add("bg-slate-100", "text-slate-700");
    if (iconVoice) iconVoice.className = "fa-solid fa-microphone text-sm";
  };

  rec.start();
}

const aiStateHistory = [];

function pushAiStateSnapshot() {
  try {
    aiStateHistory.push(JSON.parse(JSON.stringify(state)));
    if (aiStateHistory.length > 15) aiStateHistory.shift();
  } catch (e) {}
}

async function handleNaturalLanguageCommand(rawText) {
  appendAiChatMessage("user", rawText);
  const geminiKey = (localStorage.getItem("prisma2020_gemini_key") || "").trim();

  // Quick Undo support ("desfazer", "desfaz", "voltar", "undo")
  if (/^(desfaz\w*|voltar|undo|reverter)$/i.test(String(rawText || "").trim())) {
    if (aiStateHistory.length > 0) {
      const prev = aiStateHistory.pop();
      if (prev.options) Object.assign(state.options, prev.options);
      if (prev.data) Object.assign(state.data, prev.data);
      renderFormLists();
      syncUIFromState();
      applyCustomCss();
      autoSave();
      renderDiagram();
      renderCharts();
      fitToScreen();
      const msg = "Pronto! Desfiz a última alteração.";
      appendAiChatMessage("assistant", msg);
      speakAiReply(msg);
    } else {
      appendAiChatMessage("assistant", "Não há alterações anteriores no histórico desta sessão para desfazer.");
    }
    return;
  }

  // Save snapshot before mutating so user can say "desfazer" anytime
  const prevSnapshot = JSON.stringify(state);

  // Try fast local natural-language parser first
  const localResult = executeLocalNaturalCommand(rawText);
  if (localResult.handled) {
    if (JSON.stringify(state) !== prevSnapshot) {
      aiStateHistory.push(JSON.parse(prevSnapshot));
      if (aiStateHistory.length > 15) aiStateHistory.shift();
    }
    renderFormLists();
    syncUIFromState();
    applyCustomCss();
    autoSave();
    renderDiagram();
    renderCharts();
    fitToScreen();
    appendAiChatMessage("assistant", localResult.reply);
    speakAiReply(localResult.reply);
    return;
  }

  // If Gemini API key is configured, delegate complex/free-form commands (including custom CSS/rewording)
  if (geminiKey) {
    pushAiStateSnapshot();
    appendAiChatMessage("assistant", "Processando comando com Gemini...");
    const aiRes = await executeGeminiNaturalCommand(rawText, geminiKey);
    appendAiChatMessage("assistant", aiRes.reply);
    speakAiReply(aiRes.reply);
    return;
  }

  const fallbackMsg = "No modo offline, entendo comandos como: 'troque a palavra X por Y', 'modo escuro', 'fonte Poppins', 'cor da fonte #014E62' (ou 'texto branco', 'borda azul'), 'cantos 10', 'fundo transparente', 'traduzir para português', 'PubMed 700', 'adicionar motivo na extração Sem dados 5', 'desfazer' e 'abrir gráficos'. Para compreensão livre de qualquer frase complexa por IA dentro do navegador, cole uma chave gratuita da Gemini API no ícone ⚙️ acima.";
  appendAiChatMessage("assistant", fallbackMsg);
  speakAiReply(fallbackMsg);
}

function executeLocalNaturalCommand(rawText) {
  const text = String(rawText || "").trim();
  const lower = text.toLowerCase();
  const changes = [];

  // 0. Arbitrary word/phrase replacement ("troque a palavra X por Y", "substitua X por Y", "mudar X para Y", "replace X with Y")
  if (/(limp\w* substitui[cç]|restaur\w* textos? origina|remov\w* trocas? de texto)/i.test(lower)) {
    state.options.textReplacements = [];
    changes.push("substituições de texto limpas (textos originais restaurados)");
  } else {
    const repRx = /(?:troqu?e|troc\w*|substitu\w*|mud\w*|alter\w*|renome\w*|replace)\s+(?:(?:a|o|as|os)\s+)?(?:palavras?|termos?|textos?|express[aãõ]es?|express[aã]o|r[oó]tulos?)?\s*["'«“]?([^"'»”]+?)["'»”]?\s+(?:por|para|pelo|pela|with|to)\s+["'«“]?([^"'»”.;!?]+?)["'»”]?[.!?]*$/i;
    const repMatch = text.match(repRx);
    if (repMatch) {
      const fromWord = repMatch[1].trim().replace(/^(?:a|o|as|os)\s+/i, "").trim();
      const toWord = repMatch[2].trim().replace(/^(?:a|o|as|os)\s+(?:palavra|termo|texto)\s+/i, "").trim();
      // Avoid hijacking font/color/number/language commands like "mudar fonte para Poppins" or "alterar PubMed para 700"
      const isControlKeyword = /^(?:a\s+)?(?:fonte|cor|borda|tema|idioma|tamanho|cantos?|raio|duplicatas?|estudos?|modo|fundo|linguagem)\b/i.test(fromWord);
      const isPureNumber = /^\d+(\.\d+)?\s*(px)?$/i.test(toWord);
      const isHex = /^#[0-9a-fA-F]{6}$/i.test(toWord);
      if (fromWord && toWord && !isControlKeyword && !isPureNumber && !isHex) {
        if (!Array.isArray(state.options.textReplacements)) state.options.textReplacements = [];
        // Replace existing rule for same source word if present
        state.options.textReplacements = state.options.textReplacements.filter(r => String(r.from || "").toLowerCase() !== fromWord.toLowerCase());
        state.options.textReplacements.push({ from: fromWord, to: toWord });
        changes.push(`texto "${fromWord}" substituído por "${toWord}" em todo o diagrama`);
      }
    }
  }

  // 1. Dark / Light mode
  if (/(modo escuro|tema escuro|slide escuro|dark mode|fundo escuro)/i.test(lower)) {
    state.options.darkMode = true;
    ["textColor", "borderColor", "boxBgColor", "otherBoxBgColor", "headerDbBg", "headerOtherBg", "stageBadgeBg"].forEach(p => { state.options[p] = ""; });
    changes.push("Modo Escuro ativado");
  } else if (/(modo claro|tema claro|light mode)/i.test(lower)) {
    state.options.darkMode = false;
    changes.push("Modo Claro ativado");
  }

  // 2. Language
  if (/(portugu[eê]s|traduz\w*.*pt|idioma pt)/i.test(lower)) {
    state.options.lang = "pt";
    changes.push("idioma alterado para Português (BR)");
  } else if (/(ingl[eê]s|english|idioma en)/i.test(lower)) {
    state.options.lang = "en";
    changes.push("idioma alterado para English");
  }

  // 3. Transparency
  if (/(sem fundo nas caixas|tira\w* fundo das caixas|caixas transparentes|interior transparente)/i.test(lower)) {
    state.options.transparentBoxes = true;
    changes.push("interior das caixas transparente");
  } else if (/(com fundo nas caixas|fundo branco nas caixas|preenchimento das caixas)/i.test(lower)) {
    state.options.transparentBoxes = false;
    changes.push("preenchimento das caixas restaurado");
  }
  if (/(sem fundo|fundo transparente|tira\w* o fundo|remov\w* o fundo|transparent background)/i.test(lower) && !/das caixas/i.test(lower)) {
    state.options.transparentBg = true;
    changes.push("fundo geral transparente");
  } else if (/(com fundo branco|restaur\w* fundo branco|coloca\w* fundo branco)/i.test(lower)) {
    state.options.transparentBg = false;
    state.options.transparentBoxes = false;
    changes.push("fundo branco ativado");
  }

  // 4. Font family
  const fontMap = [
    [/\bpoppins\b/i, "poppins", "Poppins"],
    [/\binter\b/i, "inter", "Inter"],
    [/\broboto\b/i, "roboto", "Roboto"],
    [/\btimes\b/i, "times", "Times New Roman"],
    [/\bmerriweather\b/i, "merriweather", "Merriweather"],
    [/\barial\b|\bpadr[aã]o\b/i, "system", "Arial / System"]
  ];
  if (/(fonte|font|tipografia|poppins|inter|roboto|times|merriweather)/i.test(lower)) {
    for (const [rx, key, label] of fontMap) {
      if (rx.test(lower) && (key !== "system" || /(fonte|font)/i.test(lower))) {
        state.options.fontFamily = key;
        changes.push(`fonte ${label}`);
        break;
      }
    }
  }

  // 5. Font size & Border width & Corner radius (exact or relative)
  const sizeMatch = lower.match(/(?:tamanho(?: da fonte)?|fonte)\s*(?:para|em|=|:)?\s*(9|10|11)\b/);
  if (sizeMatch) {
    state.options.fontSize = parseFloat(sizeMatch[1]);
    changes.push(`tamanho da fonte ${sizeMatch[1]}px`);
  } else if (/(aument\w*\s+(?:a\s+)?fonte|fonte\s+maior)/i.test(lower)) {
    state.options.fontSize = Math.min(11, (parseFloat(state.options.fontSize) || 10) + 1);
    changes.push(`tamanho da fonte ${state.options.fontSize}px`);
  } else if (/(diminu\w*\s+(?:a\s+)?fonte|fonte\s+menor)/i.test(lower)) {
    state.options.fontSize = Math.max(9, (parseFloat(state.options.fontSize) || 10) - 1);
    changes.push(`tamanho da fonte ${state.options.fontSize}px`);
  }

  const borderWMatch = lower.match(/(?:espessura|borda)\s*(?:para|em|=|:)?\s*(0\.8|1\.0|1\.5|2\.0|1|2)\b/);
  if (borderWMatch) {
    state.options.borderWidth = parseFloat(borderWMatch[1]);
    changes.push(`espessura da borda ${borderWMatch[1]}px`);
  } else if (/borda\s+mais\s+grossa/i.test(lower)) {
    state.options.borderWidth = Math.min(2.0, (parseFloat(state.options.borderWidth) || 1.0) + 0.5);
    changes.push(`espessura da borda ${state.options.borderWidth}px`);
  } else if (/borda\s+mais\s+fina/i.test(lower)) {
    state.options.borderWidth = Math.max(0.8, (parseFloat(state.options.borderWidth) || 1.0) - 0.2);
    changes.push(`espessura da borda ${state.options.borderWidth}px`);
  }

  const radiusMatch = lower.match(/(?:cantos?|arredond\w*|raio|radius)\s*(?:para|em|=|:)?\s*(\d{1,2})\b/);
  if (radiusMatch) {
    const r = Math.max(0, Math.min(16, parseInt(radiusMatch[1], 10)));
    state.options.boxRadius = r;
    changes.push(`cantos arredondados em ${r}px`);
  } else if (/(cantos retos|sem arredondamento|retangular)/i.test(lower)) {
    state.options.boxRadius = 0;
    changes.push("cantos retos (0px)");
  } else if (/(arredond\w*\s+mais|mais\s+arredondad)/i.test(lower)) {
    state.options.boxRadius = Math.min(16, (parseInt(state.options.boxRadius, 10) || 0) + 4);
    changes.push(`cantos arredondados em ${state.options.boxRadius}px`);
  }

  // 6. Hex OR Named colors (font, border, boxes, headers)
  const namedColorMap = [
    [/\bpetr[oó]leo\b|\bpetrol\b/i, "#014E62"],
    [/\bteal\b|\bturquesa\b|\bverde[- ]?[aá]gua\b/i, "#00ADA0"],
    [/\bbranc[oa]\b|\bwhite\b/i, "#FFFFFF"],
    [/\bpret[oa]\b|\bblack\b/i, "#000000"],
    [/\bazul\b|\bblue\b/i, "#2563EB"],
    [/\bverde\b|\bgreen\b/i, "#059669"],
    [/\bcinza\b|\bslate\b|\bgray\b|\bgrey\b/i, "#475569"],
    [/\bvermelh[oa]\b|\bred\b/i, "#DC2626"],
    [/\bamarel[oa]\b|\b[aâ]mbar\b|\bdourad[oa]\b/i, "#F59E0B"],
    [/\brox[oa]\b|\b[ií]ndigo\b|\bpurple\b/i, "#4F46E5"]
  ];

  const hexMatches = text.match(/#[0-9a-fA-F]{6}\b/g);
  let resolvedColor = hexMatches && hexMatches.length > 0 ? hexMatches[0].toUpperCase() : "";
  if (!resolvedColor && /(cor|texto|fonte|borda|seta|cabe[cç]alho|etapa|fundo)/i.test(lower) && !/(modo escuro|modo claro|fundo branco|tema )/i.test(lower)) {
    for (const [rx, hexVal] of namedColorMap) {
      if (rx.test(lower)) {
        resolvedColor = hexVal;
        break;
      }
    }
  }

  if (resolvedColor) {
    if (/(borda|seta|linha|border)/i.test(lower)) {
      state.options.borderColor = resolvedColor;
      changes.push(`cor das bordas/setas ${resolvedColor}`);
    } else if (/(cabe[cç]alho.*outro|header.*other)/i.test(lower)) {
      state.options.headerOtherBg = resolvedColor;
      changes.push(`cor do cabeçalho secundário ${resolvedColor}`);
    } else if (/(cabe[cç]alho|header)/i.test(lower)) {
      state.options.headerDbBg = resolvedColor;
      changes.push(`cor do cabeçalho principal ${resolvedColor}`);
    } else if (/(etapa|lateral|badge)/i.test(lower)) {
      state.options.stageBadgeBg = resolvedColor;
      changes.push(`cor das etapas laterais ${resolvedColor}`);
    } else if (/(fundo.*outro|caixa.*outro)/i.test(lower)) {
      state.options.otherBoxBgColor = resolvedColor;
      changes.push(`fundo das caixas de outros métodos ${resolvedColor}`);
    } else if (/(fundo.*caixa|caixa)/i.test(lower)) {
      state.options.boxBgColor = resolvedColor;
      changes.push(`fundo das caixas ${resolvedColor}`);
    } else {
      state.options.textColor = resolvedColor;
      changes.push(`cor da fonte ${resolvedColor}`);
    }
  }
  if (/(restaur\w* cores|reset\w* cores|cores do tema)/i.test(lower)) {
    ["textColor", "borderColor", "boxBgColor", "otherBoxBgColor", "headerDbBg", "headerOtherBg", "stageBadgeBg"].forEach(p => { state.options[p] = ""; });
    state.options.darkMode = false;
    changes.push("cores restauradas ao tema padrão");
  }

  // 7. Visual themes & Saved presets
  if (/aplica\w*\s+(?:o\s+)?(?:tema|preset)\s+(.+)/i.test(text)) {
    const reqName = text.match(/aplica\w*\s+(?:o\s+)?(?:tema|preset)\s+(.+)/i)[1].trim().toLowerCase();
    const presets = loadStylePresets();
    const matched = Object.keys(presets).find(k => k.toLowerCase().includes(reqName));
    if (matched) {
      applyStylePreset(matched);
      return { handled: true, reply: `Preset "${matched}" aplicado com sucesso!` };
    }
  }
  if (/(tema oficial|prisma official)/i.test(lower)) { state.options.theme = "official"; changes.push("tema PRISMA Official"); }
  else if (/(tema cl[aá]ssico|preto e branco)/i.test(lower)) { state.options.theme = "classic"; changes.push("tema Classic B&W"); }
  else if (/(tema azul|modern blue)/i.test(lower)) { state.options.theme = "modern_blue"; changes.push("tema Modern Slate Blue"); }
  else if (/(tema petrol|scientific teal|petr[oó]leo)/i.test(lower)) { state.options.theme = "scientific_teal"; changes.push("tema Scientific Petrol & Teal"); }

  // 8. Module toggles
  const toggleRules = [
    [/(estudos anteriores|previous studies)/i, "previous", "Estudos anteriores"],
    [/(outros m[eé]todos|other methods)/i, "other", "Outros métodos"],
    [/(extra[cç][aã]o de dados|data extraction)/i, "dataExtraction", "Etapa de extração de dados"],
    [/(metan[aá]lise|meta-analysis)/i, "metaAnalysis", "Seção de metanálise"],
    [/(asteriscos?|footnotes)/i, "showFootnotes", "Asteriscos PRISMA"],
    [/(ocult\w* zeros|hide zero)/i, "hideZero", "Ocultar zeros"]
  ];
  toggleRules.forEach(([rx, prop, label]) => {
    if (rx.test(lower)) {
      if (/(desativ\w*|remov\w*|ocult\w*|tir\w*|escond\w*|off)/i.test(lower) && prop !== "hideZero") {
        state.options[prop] = false;
        changes.push(`${label} desativado`);
      } else if (/(ativ\w*|mostr\w*|exib\w*|habilit\w*|lig\w*|on|inclu\w*)/i.test(lower)) {
        state.options[prop] = true;
        changes.push(`${label} ativado`);
      }
    }
  });

  // 9. Numeric fields & Databases
  const numFieldRules = [
    [/duplicat\w*\s*(?:para|em|=|:)?\s*(\d+)/i, "duplicates", "duplicatas"],
    [/(?:exclu[ií]dos?\s+na\s+triagem|records?\s+excluded)\s*(?:para|em|=|:)?\s*(\d+)/i, "records_excluded", "excluídos na triagem"],
    [/(?:estudos?\s+inclu[ií]dos?|studies?\s+included)\s*(?:para|em|=|:)?\s*(\d+)/i, "new_studies", "estudos incluídos"],
    [/(?:cita[cç][oõ]es|citation\s*searching)\s*(?:para|em|=|:)?\s*(\d+)/i, "citations_results", "busca em citações"],
    [/websites?\s*(?:para|em|=|:)?\s*(\d+)/i, "website_results", "websites"],
    [/organiza[cç][oõ]es?\s*(?:para|em|=|:)?\s*(\d+)/i, "organisation_results", "organizações"],
    [/(?:n[aã]o\s+recuperad[oa]s?|not\s+retrieved)\s*(?:para|em|=|:)?\s*(\d+)/i, "dbr_notretrieved_reports", "publicações não recuperadas"]
  ];
  numFieldRules.forEach(([rx, key, label]) => {
    const m = text.match(rx);
    if (m) {
      state.data[key] = parseInt(m[1], 10);
      changes.push(`${label} = ${m[1]}`);
    }
  });

  // Update existing database count (e.g. "PubMed 700" or "alterar Embase para 650")
  (state.data.databases || []).forEach(db => {
    const escaped = db.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const m = text.match(new RegExp(`${escaped}\\s*(?:para|em|com|=|:)?\\s*(\\d+)`, "i"));
    if (m) {
      db.count = parseInt(m[1], 10);
      changes.push(`${db.name} = ${db.count}`);
    }
  });

  // Add new database: "adicionar base LILACS com 120"
  const addDbMatch = text.match(/adicion\w*\s+base\s+["']?([^"'\d]+?)["']?\s*(?:com|para|=|:)?\s*(\d+)/i);
  if (addDbMatch) {
    const name = addDbMatch[1].trim();
    const count = parseInt(addDbMatch[2], 10);
    state.data.databases.push({ name, count });
    changes.push(`base ${name} (n = ${count}) adicionada`);
  }

  // Add exclusion reason: "adicionar motivo [na extração|outros] Texto 5"
  const addReasonMatch = text.match(/adicion\w*\s+motivo(?:\s+(?:de\s+exclus[aã]o|na\s+extra[cç][aã]o|em\s+outros|na\s+triagem))?\s+["']?([^"'\d]+?)["']?\s*(?:com|para|=|:)?\s*(\d+)/i);
  if (addReasonMatch) {
    const reasonText = addReasonMatch[1].trim();
    const count = parseInt(addReasonMatch[2], 10);
    if (/extra[cç][aã]o/i.test(lower)) {
      state.data.extraction_reasons.push({ reason: reasonText, count });
      changes.push(`motivo na extração "${reasonText}" (n = ${count}) adicionado`);
    } else if (/outros/i.test(lower)) {
      state.data.other_reasons.push({ reason: reasonText, count });
      changes.push(`motivo em outros métodos "${reasonText}" (n = ${count}) adicionado`);
    } else if (/triagem/i.test(lower)) {
      state.data.screening_reasons.push({ reason: reasonText, count });
      changes.push(`motivo na triagem "${reasonText}" (n = ${count}) adicionado`);
    } else {
      state.data.dbr_reasons.push({ reason: reasonText, count });
      changes.push(`motivo na elegibilidade "${reasonText}" (n = ${count}) adicionado`);
    }
  }

  // Remove exclusion reason by keyword: "remover motivo Wrong intervention"
  const remReasonMatch = text.match(/remov\w*\s+motivo\s+["']?([^"']+)["']?/i);
  if (remReasonMatch) {
    const target = remReasonMatch[1].trim().toLowerCase();
    let removedAny = false;
    ["dbr_reasons", "extraction_reasons", "other_reasons", "screening_reasons"].forEach(listKey => {
      const before = (state.data[listKey] || []).length;
      state.data[listKey] = (state.data[listKey] || []).filter(r =>
        !r.reason.toLowerCase().includes(target) &&
        !translateAcademicReason(r.reason, "pt").toLowerCase().includes(target)
      );
      if (state.data[listKey].length < before) removedAny = true;
    });
    if (removedAny) changes.push(`motivo "${remReasonMatch[1].trim()}" removido`);
  }

  // 10. View switching & Quick actions
  if (/(abrir|mostrar|ver|ir para)\s+(?:os\s+)?gr[aá]ficos?/i.test(lower)) {
    switchPreviewView("charts");
    changes.push("aba Gráficos & Funil aberta");
  } else if (/(abrir|mostrar|voltar para)\s+(?:o\s+)?fluxograma/i.test(lower)) {
    switchPreviewView("diagram");
    changes.push("aba Fluxograma aberta");
  }
  if (/(export\w*|baix\w*)\s+png/i.test(lower)) {
    exportPngFile();
    changes.push("exportação PNG iniciada");
  } else if (/(export\w*|baix\w*)\s+svg/i.test(lower)) {
    exportSvgFile();
    changes.push("exportação SVG iniciada");
  } else if (/copi\w*\s+tabela.*funil/i.test(lower)) {
    copyCanvaTable("funnel");
    changes.push("tabela do funil copiada para o Canva");
  } else if (/copi\w*\s+tabela.*(base|pizza)/i.test(lower)) {
    copyCanvaTable("pie");
    changes.push("tabela de bases copiada para o Canva");
  } else if (/(salv\w*\s+no\s+github|envi\w*\s+para\s+o\s+github)/i.test(lower)) {
    quickSaveActiveProject();
    changes.push("sincronização com GitHub disparada");
  }

  if (changes.length > 0) {
    return { handled: true, reply: `Pronto! Apliquei: ${changes.join(", ")}.` };
  }
  return { handled: false, reply: "" };
}

async function executeGeminiNaturalCommand(promptText, apiKey) {
  try {
    const sysInstruction = `You are an assistant embedded inside a PRISMA 2020 Flowchart web app. Given the current JSON state and a user instruction in Portuguese or English, return ONLY valid JSON with:
{
  "reply": "short confirmation in Portuguese",
  "optionsPatch": { /* optional partial keys from state.options including customCss and textReplacements: [{from, to}] */ },
  "dataPatch": { /* optional partial keys from state.data (databases, dbr_reasons, extraction_reasons, other_reasons, numbers) */ }
}
Preserve all existing items in arrays unless the user asked to edit/remove them. Use academic PRISMA 2020 terminology.`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          role: "user",
          parts: [{ text: `${sysInstruction}\n\nCurrent state:\n${JSON.stringify(state)}\n\nUser request:\n${promptText}` }]
        }],
        generationConfig: { responseMimeType: "application/json" }
      })
    });

    if (!res.ok) {
      return { reply: `Erro ao consultar Gemini API (HTTP ${res.status}). Verifique sua chave em ⚙️.` };
    }
    const data = await res.json();
    const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawJson) return { reply: "Não recebi resposta válida da Gemini API." };

    const parsed = JSON.parse(rawJson);
    if (parsed.optionsPatch && typeof parsed.optionsPatch === "object") {
      Object.assign(state.options, parsed.optionsPatch);
    }
    if (parsed.dataPatch && typeof parsed.dataPatch === "object") {
      Object.assign(state.data, parsed.dataPatch);
    }
    renderFormLists();
    syncUIFromState();
    applyCustomCss();
    autoSave();
    renderDiagram();
    renderCharts();
    fitToScreen();
    return { reply: parsed.reply || "Alterações aplicadas via Gemini!" };
  } catch (err) {
    return { reply: `Falha ao processar via Gemini: ${err.message}` };
  }
}
