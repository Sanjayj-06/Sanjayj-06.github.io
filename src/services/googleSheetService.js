import { SHEET_CONFIG } from '../data/homeConfig.js';

/**
 * RFC-4180 compliant CSV parser that handles quoted commas,
 * escaped quotes (""), and multi-line cell values.
 */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows;
}

function normalizeHeader(h) {
  return String(h || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function mapCsvToObjects(csvText) {
  const matrix = parseCsv(csvText);
  if (matrix.length < 2) return [];

  const rawHeaders = matrix[0].map(normalizeHeader);
  const objects = [];

  for (let r = 1; r < matrix.length; r += 1) {
    const row = matrix[r];
    if (!row || row.every((c) => !String(c || '').trim())) continue;

    const record = {};
    for (let c = 0; c < rawHeaders.length; c += 1) {
      const key = rawHeaders[c];
      if (!key) continue;
      const val = String(row[c] || '').trim();
      // Handle duplicate column names (e.g., two "Description" columns in Project)
      if (record[key] === undefined || record[key] === '') {
        record[key] = val;
      } else if (val && record[key] !== val) {
        record[key] = `${record[key]}\n${val}`;
      }
    }

    // Skip rows where every field other than sno is empty
    const hasContent = Object.entries(record).some(
      ([k, v]) => k !== 'sno' && String(v || '').trim() !== ''
    );
    if (hasContent) {
      objects.push(record);
    }
  }

  // Sort by Sno ascending when numeric
  objects.sort((a, b) => {
    const na = Number(a.sno);
    const nb = Number(b.sno);
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
    return 0;
  });

  return objects;
}

function splitMediaUrls(raw) {
  if (!raw) return [];
  return String(raw)
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter((s) => /^https?:\/\//i.test(s) || s.startsWith('./') || s.startsWith('/'));
}

function formatDateRange(start, end) {
  const s = String(start || '').trim();
  const e = String(end || '').trim();
  if (s && e) return `${s} – ${e}`;
  return s || e || '';
}

async function fetchTabCsv(gid) {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_CONFIG.spreadsheetId}/gviz/tq?tqx=out:csv&gid=${gid}&_t=${Date.now()}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to fetch sheet tab gid=${gid} (${res.status})`);
  }
  return res.text();
}

export function resolveVideoPlayer(url) {
  const clean = String(url || '').trim();
  if (!clean) return { type: 'none', src: '' };

  // YouTube
  const ytMatch = clean.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    return { type: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}` };
  }

  // Vimeo
  const vimeoMatch = clean.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return { type: 'iframe', src: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
  }

  // Google Drive preview
  const driveMatch = clean.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch) {
    return { type: 'iframe', src: `https://drive.google.com/file/d/${driveMatch[1]}/preview` };
  }

  // Direct video (Cloudinary mp4/webm/mov or direct file)
  return { type: 'video', src: clean };
}

export async function fetchAllPortfolioSheets() {
  const { tabs } = SHEET_CONFIG;

  const [expCsv, leadCsv, resCsv, eduCsv, projCsv, talkCsv, galCsv] = await Promise.all([
    fetchTabCsv(tabs.experience),
    fetchTabCsv(tabs.leadership),
    fetchTabCsv(tabs.research),
    fetchTabCsv(tabs.education),
    fetchTabCsv(tabs.projects),
    fetchTabCsv(tabs.talks),
    fetchTabCsv(tabs.gallery),
  ]);

  const experiences = mapCsvToObjects(expCsv).map((r, i) => ({
    id: r.sno || `exp-${i}`,
    companyName: r['company name'] || '',
    companyLogo: r['company logo'] || '',
    role: r.role || '',
    period: formatDateRange(r['start month , year'], r['end month , year']),
    description: r.description || '',
  }));

  const leadership = mapCsvToObjects(leadCsv).map((r, i) => ({
    id: r.sno || `lead-${i}`,
    organisationName: r['organisation name'] || '',
    logo: r.logo || '',
    role: r.role || '',
    period: formatDateRange(r['start month , year'], r['end month , year']),
    description: r.description || '',
  }));

  const research = mapCsvToObjects(resCsv).map((r, i) => ({
    id: r.sno || `res-${i}`,
    title: r['research title'] || '',
    description: r.description || '',
    images: splitMediaUrls(r.images),
  }));

  const education = mapCsvToObjects(eduCsv).map((r, i) => ({
    id: r.sno || `edu-${i}`,
    institutionName: r['institution name'] || '',
    logo: r.logo || '',
    degreeName: r['degree name'] || '',
    period: formatDateRange(r['start month , year'], r['end month , year']),
  }));

  const projects = mapCsvToObjects(projCsv).map((r, i) => ({
    id: r.sno || `proj-${i}`,
    name: r['project name'] || '',
    description: r.description || '',
    repoLink: r['repo link'] || '',
    images: splitMediaUrls(r.images),
  }));

  const talks = mapCsvToObjects(talkCsv).map((r, i) => ({
    id: r.sno || `talk-${i}`,
    title: r.title || '',
    description: r.description || '',
    monthYear: r['month , year'] || '',
    videoLink: r['video link'] || '',
  }));

  const gallery = mapCsvToObjects(galCsv).flatMap((r, i) => {
    const urls = splitMediaUrls(r.photos);
    return urls.map((url, idx) => ({
      id: `${r.sno || i}-${idx}`,
      photo: url,
    }));
  });

  return {
    experiences,
    leadership,
    research,
    education,
    projects,
    talks,
    gallery,
  };
}
