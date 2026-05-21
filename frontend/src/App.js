import { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';

const API = '/api';

// ========================= GLOBAL STYLES =========================
const injectStyles = () => {
  if (document.getElementById('app-styles')) return;
  const s = document.createElement('style');
  s.id = 'app-styles';
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --bg:oklch(0.97 0.015 95);--card:oklch(0.99 0.01 95);
      --primary:oklch(0.32 0.08 160);--primary-fg:oklch(0.97 0.02 95);
      --accent:oklch(0.75 0.13 85);--accent-fg:oklch(0.2 0.04 160);
      --muted:oklch(0.93 0.02 95);--muted-fg:oklch(0.45 0.03 160);
      --border:oklch(0.88 0.02 95);--destructive:oklch(0.55 0.2 25);
      --font-display:'Cormorant Garamond',Georgia,serif;
      --font-sans:'Inter',system-ui,sans-serif;
      --radius:0.5rem;--shadow:0 1px 3px rgba(0,0,0,.08),0 1px 2px rgba(0,0,0,.05);
      --shadow-md:0 4px 6px -1px rgba(0,0,0,.07),0 2px 4px -1px rgba(0,0,0,.05);
    }
    body{background:var(--bg);color:var(--primary);font-family:var(--font-sans);font-size:15px}
    h1,h2,h3,h4{font-family:var(--font-display);letter-spacing:-.01em}
    input,textarea,select{font-family:var(--font-sans);font-size:14px;border:1px solid var(--border);border-radius:var(--radius);padding:9px 12px;width:100%;background:var(--card);color:var(--primary);outline:none;transition:border-color .15s}
    input:focus,textarea:focus,select:focus{border-color:var(--accent);box-shadow:0 0 0 2px oklch(0.75 0.13 85/.25)}
    button{font-family:var(--font-sans);font-size:14px;font-weight:500;cursor:pointer;border:none;border-radius:var(--radius);transition:opacity .15s,background .15s}
    button:disabled{opacity:.6;cursor:not-allowed}
    .btn-primary{background:var(--primary);color:var(--primary-fg);padding:9px 16px}
    .btn-primary:hover:not(:disabled){background:oklch(0.28 0.09 160)}
    .btn-accent{background:var(--accent);color:var(--accent-fg);padding:9px 16px}
    .btn-outline{background:transparent;color:var(--primary);border:1px solid var(--border);padding:8px 14px}
    .btn-outline:hover:not(:disabled){background:var(--muted)}
    .btn-ghost{background:transparent;color:var(--muted-fg);padding:8px 12px}
    .btn-ghost:hover{background:var(--muted);color:var(--primary)}
    .btn-danger{background:var(--destructive);color:#fff;padding:8px 14px}
    .btn-sm{padding:5px 11px;font-size:13px}
    .card{background:var(--card);border:1px solid var(--border);border-radius:calc(var(--radius) + 2px);box-shadow:var(--shadow)}
    .badge{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:500;padding:3px 8px;border-radius:100px;border:1px solid transparent}
    .badge-todo{background:var(--muted);color:var(--muted-fg);border-color:var(--border)}
    .badge-in_progress{background:oklch(0.92 0.08 85);color:oklch(0.4 0.1 85);border-color:oklch(0.75 0.13 85/.4)}
    .badge-done{background:oklch(0.9 0.06 160);color:oklch(0.28 0.09 160);border-color:oklch(0.4 0.09 160/.3)}
    .badge-high{background:oklch(0.93 0.06 25);color:var(--destructive);border-color:oklch(0.55 0.2 25/.3)}
    .badge-medium{background:oklch(0.94 0.06 85);color:oklch(0.4 0.1 85);border-color:oklch(0.75 0.13 85/.4)}
    .badge-low{background:var(--muted);color:var(--muted-fg);border-color:var(--border)}
    .badge-admin{background:var(--primary);color:var(--primary-fg)}
    .badge-shared{background:oklch(0.9 0.08 270);color:oklch(0.3 0.12 270);border-color:oklch(0.6 0.12 270/.4)}
    .tag-chip{background:var(--muted);color:var(--muted-fg);border:1px solid var(--border);font-size:11px;padding:2px 7px;border-radius:100px;font-weight:500}
    .divider{height:1px;background:var(--border)}
    .toast{position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;max-width:360px}
    .toast-item{padding:12px 16px;border-radius:var(--radius);font-size:14px;box-shadow:var(--shadow-md);animation:slideIn .2s ease}
    .toast-success{background:oklch(0.22 0.08 160);color:#fff}
    .toast-error{background:var(--destructive);color:#fff}
    @keyframes slideIn{from{transform:translateX(20px);opacity:0}to{transform:translateX(0);opacity:1}}
    .spinner{display:inline-block;width:16px;height:16px;border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:spin .6s linear infinite}
    @keyframes spin{to{transform:rotate(360deg)}}
    .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;z-index:1000;padding:16px;overflow-y:auto}
    .modal{background:var(--card);border-radius:calc(var(--radius)+4px);box-shadow:var(--shadow-md);width:100%;max-width:540px;padding:28px;max-height:90vh;overflow-y:auto}
    .modal-title{font-family:var(--font-display);font-size:1.6rem;color:var(--primary);margin-bottom:20px}
    .form-group{margin-bottom:16px}
    .form-label{display:block;font-size:13px;font-weight:500;color:var(--muted-fg);margin-bottom:6px}
    .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .task-row{display:flex;align-items:flex-start;gap:14px;padding:14px 16px;transition:border-color .15s}
    .task-row:hover{border-color:oklch(0.75 0.13 85/.6) !important}
    .cycle-btn{flex-shrink:0;width:28px;height:28px;margin-top:2px;border-radius:50%;border:1.5px solid var(--border) !important;background:transparent;display:flex;align-items:center;justify-content:center;color:var(--muted-fg);padding:0 !important;transition:border-color .15s,color .15s}
    .cycle-btn:hover{border-color:var(--accent) !important;color:var(--accent)}
    .hover-show{opacity:0;transition:opacity .15s}
    .task-row:hover .hover-show{opacity:1}
    .filter-pill{padding:5px 13px;font-size:13px;border-radius:100px;font-weight:500;border:1px solid var(--border)}
    .filter-pill.active{background:var(--primary);color:var(--primary-fg);border-color:var(--primary)}
    .filter-pill:not(.active){background:transparent;color:var(--muted-fg)}
    .filter-pill:not(.active):hover{background:var(--muted)}
    .empty-state{text-align:center;padding:60px 20px;border:1.5px dashed var(--border);border-radius:var(--radius)}
    .metrics-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:16px}
    .metric-card{padding:18px}
    .metric-label{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted-fg);margin-bottom:6px}
    .metric-value{font-family:var(--font-display);font-size:2rem;color:var(--primary)}
    .metric-value.danger{color:var(--destructive)}
    .stats-table{width:100%;border-collapse:collapse;font-size:13px}
    .stats-table th{text-align:left;padding:10px 14px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted-fg);border-bottom:1px solid var(--border);background:var(--muted)}
    .stats-table td{padding:10px 14px;border-bottom:1px solid var(--border)}
    .stats-table tr:last-child td{border-bottom:none}
    .subtask-row{display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid var(--border)}
    .subtask-row:last-child{border-bottom:none}
    .subtask-check{width:16px;height:16px;accent-color:var(--primary);cursor:pointer;flex-shrink:0}
    .subtask-progress{height:4px;background:var(--muted);border-radius:2px;overflow:hidden}
    .subtask-progress-bar{height:100%;background:var(--accent);border-radius:2px;transition:width .3s}
    .due-soon{color:var(--destructive);font-weight:500}
    .due-ok{color:var(--muted-fg)}
    .recurring-badge{background:oklch(0.9 0.08 270);color:oklch(0.3 0.12 270);border:1px solid oklch(0.6 0.12 270/.4);font-size:11px;padding:2px 7px;border-radius:100px;font-weight:500}
    .pw-wrap{position:relative}
    .pw-wrap input{padding-right:40px}
    .pw-eye{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--muted-fg);cursor:pointer;padding:4px;display:flex;align-items:center}
    .pw-eye:hover{color:var(--primary)}
    .pw-strength{margin-top:8px;display:flex;flex-direction:column;gap:4px}
    .pw-rule{display:flex;align-items:center;gap:6px;font-size:12px;transition:color .15s}
    .pw-rule.met{color:oklch(0.38 0.1 160)}
    .pw-rule.unmet{color:var(--muted-fg)}
    .pw-rule-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0;transition:background .15s}
    .pw-rule.met .pw-rule-dot{background:oklch(0.55 0.15 160)}
    .pw-rule.unmet .pw-rule-dot{background:var(--border)}
    .pw-bar-wrap{height:3px;background:var(--border);border-radius:2px;margin-top:10px;overflow:hidden}
    .pw-bar{height:100%;border-radius:2px;transition:width .3s,background .3s}
    .confirm-match{font-size:12px;margin-top:5px}
    .confirm-match.ok{color:oklch(0.38 0.1 160)}
    .confirm-match.bad{color:var(--destructive)}
    .activity-item{display:flex;align-items:flex-start;gap:10px;padding:10px 16px;border-bottom:1px solid var(--border)}
    .activity-item:last-child{border-bottom:none}
    .activity-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;margin-top:4px}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
    .tab-nav{display:flex;border-bottom:1px solid var(--border);margin-bottom:24px;gap:0}
    .tab-btn{padding:10px 18px;font-size:14px;font-weight:500;background:transparent;color:var(--muted-fg);border:none;border-bottom:2px solid transparent;border-radius:0;cursor:pointer;transition:color .15s,border-color .15s;margin-bottom:-1px}
    .tab-btn.active{color:var(--primary);border-bottom-color:var(--primary)}
    .tab-btn:hover:not(.active){color:var(--primary)}
    .drag-over{border-color:var(--accent) !important;background:oklch(0.97 0.02 85)}
    @media(max-width:640px){.grid-2{grid-template-columns:1fr}.metrics-grid{grid-template-columns:1fr 1fr}}
    .share-row{display:flex;align-items:center;justify-content:space-between;padding:6px 0;font-size:13px;border-bottom:1px solid var(--border)}
    .share-row:last-child{border-bottom:none}
    .import-drop{border:2px dashed var(--border);border-radius:var(--radius);padding:32px;text-align:center;cursor:pointer;transition:border-color .15s,background .15s}
    .import-drop:hover,.import-drop.drag-active{border-color:var(--accent);background:oklch(0.97 0.02 85)}
  `;
  document.head.appendChild(s);
};

// ========================= TOAST =========================
let _setToasts = null;
const toast = {
  success: msg => _setToasts?.(p => [...p, { id: Date.now(), type: 'success', msg }]),
  error:   msg => _setToasts?.(p => [...p, { id: Date.now(), type: 'error',   msg }])
};
function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  _setToasts = setToasts;
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => setToasts(p => p.slice(1)), 3500);
    return () => clearTimeout(t);
  }, [toasts]);
  return <div className="toast">{toasts.map(t => <div key={t.id} className={`toast-item toast-${t.type}`}>{t.msg}</div>)}</div>;
}

// ========================= ICONS =========================
const Icon = {
  Plus:    () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  Logout:  () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M6 14H3a1 1 0 01-1-1V3a1 1 0 011-1h3M11 11l3-3-3-3M14 8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Trash:   () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M6 4V2h4v2M5 4v9a1 1 0 001 1h4a1 1 0 001-1V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Edit:    () => <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M11 2l3 3-9 9H2v-3L11 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Check:   () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Clock:   () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Circle:  () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2"/></svg>,
  Share:   () => <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><circle cx="12" cy="3" r="2" stroke="currentColor" strokeWidth="1.4"/><circle cx="4" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/><circle cx="12" cy="13" r="2" stroke="currentColor" strokeWidth="1.4"/><path d="M6 7l4-3M6 9l4 3" stroke="currentColor" strokeWidth="1.4"/></svg>,
  Export:  () => <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M8 10V2M4 7l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 12v1a1 1 0 001 1h10a1 1 0 001-1v-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Import:  () => <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M8 2v8M4 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 12v1a1 1 0 001 1h10a1 1 0 001-1v-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Activity:() => <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M1 8h3l2-5 3 10 2-7 2 4 2-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Google:  () => <svg width="17" height="17" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>,
  Eye:     () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8"/></svg>,
  Menu:    () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  EyeOff:  () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
};

// ========================= HELPERS =========================
const authH = token => ({ Authorization: `Bearer ${token}` });
const nextStatus = { todo: 'in_progress', in_progress: 'done', done: 'todo' };
const statusIcon  = s => s === 'done' ? <Icon.Check /> : s === 'in_progress' ? <Icon.Clock /> : <Icon.Circle />;

// Password strength checker — returns array of {label, met} rules
function pwStrength(pw) {
  return [
    { label: 'At least 8 characters',  met: pw.length >= 8 },
    { label: 'One uppercase letter',    met: /[A-Z]/.test(pw) },
    { label: 'One lowercase letter',    met: /[a-z]/.test(pw) },
    { label: 'One number',              met: /[0-9]/.test(pw) },
    { label: 'One symbol (!@#$…)',      met: /[^A-Za-z0-9]/.test(pw) },
  ];
}

// ========================= CONFETTI =========================
// Pure canvas confetti — no library required
function launchConfetti() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const COLORS = ['#f59e0b','#10b981','#3b82f6','#f43f5e','#8b5cf6','#06b6d4','#ec4899'];
  const pieces = Array.from({ length: 140 }, (_, i) => ({
    x: Math.random() * canvas.width,
    y: -10 - Math.random() * 200,
    r: 6 + Math.random() * 6,
    color: COLORS[i % COLORS.length],
    tilt: (Math.random() - 0.5) * 16,
    tiltSpeed: (Math.random() - 0.5) * 0.4,
    speed: 2.5 + Math.random() * 3.5,
    spin: (Math.random() - 0.5) * 0.3,
    opacity: 1,
    shape: Math.random() < 0.5 ? 'rect' : 'circle',
  }));

  let frame;
  let elapsed = 0;
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    elapsed++;
    let alive = false;
    pieces.forEach(p => {
      p.y    += p.speed;
      p.tilt += p.tiltSpeed;
      p.x    += Math.sin(elapsed * 0.02 + p.tilt) * 1.2;
      if (p.y > canvas.height * 0.7) p.opacity = Math.max(0, p.opacity - 0.025);
      if (p.y < canvas.height + 20) alive = true;
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle   = p.color;
      ctx.beginPath();
      if (p.shape === 'circle') {
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.tilt);
        ctx.rect(-p.r, -p.r / 2, p.r * 2, p.r);
        ctx.restore();
      }
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (alive) { frame = requestAnimationFrame(draw); }
    else { canvas.remove(); }
  };
  frame = requestAnimationFrame(draw);
  setTimeout(() => { cancelAnimationFrame(frame); canvas.remove(); }, 5000);
}

function formatDate(d) {
  if (!d) return null;
  const dt = new Date(d), now = new Date();
  const diff = dt - now;
  const days = Math.ceil(diff / 86400000);
  if (days < 0) return { text: `${Math.abs(days)}d overdue`, urgent: true };
  if (days === 0) return { text: 'Due today', urgent: true };
  if (days === 1) return { text: 'Due tomorrow', urgent: true };
  return { text: `Due ${dt.toLocaleDateString()}`, urgent: false };
}

function fmtAction(action) {
  const map = { 'task.create': '✦ Created', 'task.update': '✎ Updated', 'task.delete': '✕ Deleted', 'task.share': '↗ Shared', 'task.unshare': '↙ Unshared', 'task.export': '↓ Exported', 'task.import': '↑ Imported' };
  return map[action] || action;
}

// ========================= TASK MODAL =========================
function TaskModal({ task, onClose, onSaved, token }) {
  const [title, setTitle]         = useState(task?.title || '');
  const [desc, setDesc]           = useState(task?.description || '');
  const [priority, setPriority]   = useState(task?.priority || 'medium');
  const [status, setStatus]       = useState(task?.status || 'todo');
  const [tags, setTags]           = useState(task?.tags?.join(', ') || '');
  const [dueDate, setDueDate]     = useState(task?.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : '');
  const [recurring, setRecurring] = useState(task?.recurring || 'none');
  const [subtasks, setSubtasks]   = useState(task?.subtasks || []);
  const [newSub, setNewSub]       = useState('');
  const [saving, setSaving]       = useState(false);

  const addSubtask = () => {
    if (!newSub.trim()) return;
    setSubtasks(p => [...p, { title: newSub.trim(), completed: false }]);
    setNewSub('');
  };
  const toggleSub = idx => setSubtasks(p => p.map((s, i) => i === idx ? { ...s, completed: !s.completed } : s));
  const removeSub = idx => setSubtasks(p => p.filter((_, i) => i !== idx));

  const submit = async (e) => {
    e.preventDefault(); setSaving(true);
    const tagArr = tags.split(',').map(t => t.trim()).filter(Boolean);
    const payload = { title, description: desc, priority, status, tags: tagArr, dueDate: dueDate || null, recurring, subtasks };
    try {
      if (task) await axios.put(`${API}/tasks/${task._id}`, payload, { headers: authH(token) });
      else       await axios.post(`${API}/tasks`, payload, { headers: authH(token) });
      toast.success(task ? 'Task updated' : 'Task created');
      onSaved(); onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Failed to save task');
    } finally { setSaving(false); }
  };

  const done  = subtasks.filter(s => s.completed).length;
  const pct   = subtasks.length ? Math.round((done / subtasks.length) * 100) : 0;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">{task ? 'Edit task' : 'New task'}</div>
        <form onSubmit={submit}>
          <div className="form-group"><label className="form-label">Title *</label>
            <input required value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" />
          </div>
          <div className="form-group"><label className="form-label">Description</label>
            <textarea rows={3} value={desc} onChange={e => setDesc(e.target.value)} style={{ resize: 'vertical' }} />
          </div>
          <div className="grid-2">
            <div className="form-group"><label className="form-label">Priority</label>
              <select value={priority} onChange={e => setPriority(e.target.value)}>
                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
              </select>
            </div>
            <div className="form-group"><label className="form-label">Status</label>
              <select value={status} onChange={e => setStatus(e.target.value)}>
                <option value="todo">Todo</option><option value="in_progress">In Progress</option><option value="done">Done</option>
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group"><label className="form-label">Due date</label>
              <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} min={new Date().toISOString().slice(0,10)} />
            </div>
            <div className="form-group"><label className="form-label">Recurring</label>
              <select value={recurring} onChange={e => setRecurring(e.target.value)}>
                <option value="none">None</option><option value="daily">Daily</option>
                <option value="weekly">Weekly</option><option value="monthly">Monthly</option>
              </select>
            </div>
          </div>
          <div className="form-group"><label className="form-label">Tags (comma-separated)</label>
            <input value={tags} onChange={e => setTags(e.target.value)} placeholder="work, urgent, personal" />
          </div>

          {/* Subtasks */}
          <div className="form-group">
            <label className="form-label">Subtasks {subtasks.length > 0 && `(${done}/${subtasks.length})`}</label>
            {subtasks.length > 0 && (
              <div className="subtask-progress" style={{ marginBottom: 8 }}>
                <div className="subtask-progress-bar" style={{ width: `${pct}%` }} />
              </div>
            )}
            <div style={{ marginBottom: 8 }}>
              {subtasks.map((s, i) => (
                <div key={i} className="subtask-row">
                  <input type="checkbox" className="subtask-check" checked={s.completed} onChange={() => toggleSub(i)} />
                  <span style={{ flex: 1, fontSize: 13, textDecoration: s.completed ? 'line-through' : 'none', color: s.completed ? 'var(--muted-fg)' : 'var(--primary)' }}>{s.title}</span>
                  <button type="button" className="btn-ghost btn-sm" onClick={() => removeSub(i)} style={{ padding: '2px 6px', color: 'var(--destructive)' }}>✕</button>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <input value={newSub} onChange={e => setNewSub(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSubtask())} placeholder="Add subtask…" style={{ flex: 1 }} />
              <button type="button" className="btn-outline btn-sm" onClick={addSubtask}>Add</button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <button type="button" className="btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}>{saving ? <span className="spinner" /> : task ? 'Save changes' : 'Create task'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ========================= SHARE MODAL =========================
function ShareModal({ task, onClose, token, currentUserId }) {
  const [identifier, setIdentifier] = useState('');
  const [perm, setPerm]       = useState('edit');
  const [saving, setSaving]   = useState(false);
  const [shares, setShares]   = useState(task.sharedWith || []);
  const [suggestions, setSugg] = useState([]);
  const [changingPerm, setChangingPerm] = useState({}); // userId → true while saving
  const searchTimer = useRef();

  const isOwner = task.userId === currentUserId;

  const onIdentifierChange = (val) => {
    setIdentifier(val);
    clearTimeout(searchTimer.current);
    if (val.trim().length < 2) { setSugg([]); return; }
    searchTimer.current = setTimeout(async () => {
      try {
        const r = await axios.get(`${API}/users/search?q=${encodeURIComponent(val.trim())}`, { headers: authH(token) });
        setSugg(r.data.filter(u => !shares.find(s => s.username === u.username)));
      } catch { setSugg([]); }
    }, 300);
  };

  const pickSuggestion = (u) => { setIdentifier(u.username); setSugg([]); };

  const share = async (e) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setSaving(true);
    try {
      const r = await axios.post(`${API}/tasks/${task._id}/share`,
        { identifier: identifier.trim(), permission: perm },
        { headers: authH(token) }
      );
      setShares(r.data.sharedWith); setIdentifier(''); setSugg([]);
      toast.success(r.data.message);
    } catch (err) { toast.error(err.response?.data?.error || 'Failed to share'); }
    finally { setSaving(false); }
  };

  // Toggle a collaborator's permission between read ↔ edit
  const togglePerm = async (s) => {
    const newPerm = s.permission === 'edit' ? 'read' : 'edit';
    setChangingPerm(p => ({ ...p, [s.userId]: true }));
    try {
      const r = await axios.post(`${API}/tasks/${task._id}/share`,
        { identifier: s.username, permission: newPerm },
        { headers: authH(token) }
      );
      setShares(r.data.sharedWith);
      toast.success(`${s.username} is now a ${newPerm === 'edit' ? 'Editor' : 'Viewer'}`);
    } catch (err) { toast.error(err.response?.data?.error || 'Failed to update permission'); }
    finally { setChangingPerm(p => ({ ...p, [s.userId]: false })); }
  };

  const remove = async (s) => {
    try {
      const r = await axios.delete(`${API}/tasks/${task._id}/share/${s.userId}`, { headers: authH(token) });
      setShares(r.data.sharedWith);
      toast.success(`Removed access for ${s.username}`);
    } catch (err) { toast.error(err.response?.data?.error || 'Failed to remove'); }
  };

  const permInfo = {
    read: { label: 'Viewer', desc: 'Can see but not edit', color: 'badge-todo' },
    edit: { label: 'Editor', desc: 'Can update status and details', color: 'badge-in_progress' }
  };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 520 }}>
        <div className="modal-title">Share task</div>
        <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginBottom: 20, lineHeight: 1.5 }}>
          <strong style={{ color: 'var(--primary)' }}>"{task.title}"</strong>
          {' '}— invite teammates by username or email.
        </p>

        <form onSubmit={share} style={{ marginBottom: 20 }}>
          <div style={{ position: 'relative', marginBottom: 10 }}>
            <input required value={identifier} onChange={e => onIdentifierChange(e.target.value)}
              placeholder="Search by username or email…" autoComplete="off" />
            {suggestions.length > 0 && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--card)',
                border: '1px solid var(--border)', borderRadius: 'var(--radius)', zIndex: 100,
                boxShadow: 'var(--shadow-md)', marginTop: 2 }}>
                {suggestions.map(u => (
                  <div key={u.id}
                    style={{ padding: '9px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}
                    onMouseDown={() => pickSuggestion(u)}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--muted)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)', color: 'var(--primary-fg)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                      {u.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 500 }}>{u.username}</div>
                      {u.email && <div style={{ fontSize: 11, color: 'var(--muted-fg)' }}>{u.email}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
            {Object.entries(permInfo).map(([val, { label, desc, color }]) => (
              <div key={val} onClick={() => setPerm(val)} style={{ cursor: 'pointer', padding: '10px 12px',
                border: `1.5px solid ${perm === val ? 'var(--primary)' : 'var(--border)'}`,
                borderRadius: 'var(--radius)', background: perm === val ? 'oklch(0.96 0.01 160)' : 'var(--card)', transition: 'all .15s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                  <input type="radio" name="perm" value={val} checked={perm === val} onChange={() => setPerm(val)} style={{ accentColor: 'var(--primary)' }} readOnly />
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{label}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted-fg)', lineHeight: 1.4, paddingLeft: 20 }}>{desc}</div>
              </div>
            ))}
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={saving || !identifier.trim()}>
            {saving ? <span className="spinner" /> : 'Share task'}
          </button>
        </form>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.07em', color: 'var(--muted-fg)', marginBottom: 10 }}>
            {shares.length > 0 ? `${shares.length} collaborator${shares.length > 1 ? 's' : ''}` : 'No collaborators yet'}
          </div>
          {shares.map(s => (
            <div key={s.userId} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              {/* Avatar */}
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary)', color: 'var(--primary-fg)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, flexShrink: 0 }}>
                {s.username.charAt(0).toUpperCase()}
              </div>
              {/* Name + date */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 500, fontSize: 13 }}>{s.username}</div>
                {s.email && <div style={{ fontSize: 11, color: 'var(--muted-fg)' }}>{s.email}</div>}
                {s.sharedAt && <div style={{ fontSize: 11, color: 'var(--muted-fg)' }}>Since {new Date(s.sharedAt).toLocaleDateString()}</div>}
              </div>
              {/* Permission toggle button — click to switch Viewer ↔ Editor */}
              {isOwner ? (
                <button
                  onClick={() => togglePerm(s)}
                  disabled={!!changingPerm[s.userId]}
                  title={`Click to switch to ${s.permission === 'edit' ? 'Viewer' : 'Editor'}`}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 5,
                    padding: '4px 10px', borderRadius: 100, cursor: 'pointer', fontSize: 12, fontWeight: 500,
                    border: `1.5px solid ${s.permission === 'edit' ? 'oklch(0.75 0.13 85/.5)' : 'var(--border)'}`,
                    background: s.permission === 'edit' ? 'oklch(0.92 0.08 85)' : 'var(--muted)',
                    color: s.permission === 'edit' ? 'oklch(0.4 0.1 85)' : 'var(--muted-fg)',
                    transition: 'all .15s',
                    minWidth: 72, justifyContent: 'center'
                  }}>
                  {changingPerm[s.userId]
                    ? <span className="spinner" style={{ width: 12, height: 12 }} />
                    : <>
                        {s.permission === 'edit' ? '✎ Editor' : '👁 Viewer'}
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ opacity: 0.6 }}>
                          <path d="M3 4l2-2 2 2M3 6l2 2 2-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                        </svg>
                      </>
                  }
                </button>
              ) : (
                <span className={`badge ${permInfo[s.permission]?.color || 'badge-todo'}`}>
                  {permInfo[s.permission]?.label || s.permission}
                </span>
              )}
              {/* Remove button — only owner sees it */}
              {isOwner && (
                <button className="btn-ghost btn-sm" style={{ color: 'var(--destructive)', flexShrink: 0 }}
                  onClick={() => remove(s)} title="Remove access">
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
          <button className="btn-outline" onClick={onClose}>Done</button>
        </div>
      </div>
    </div>
  );
}

// ========================= TASK ROW =========================
function TaskRow({ task, onCycle, onEdit, onDelete, onShare, dragging, onDragStart, onDragOver, onDrop, isOwner, onSubtaskToggle }) {
  const due       = formatDate(task.dueDate);
  const [subs, setSubs] = useState(task.subtasks || []);
  const [expanded, setExpanded] = useState(false);

  // Keep local subtask state in sync when task prop changes (polling refresh)
  useEffect(() => { setSubs(task.subtasks || []); }, [task.subtasks]);

  const doneSubs  = subs.filter(s => s.completed).length;
  const totalSubs = subs.length;
  const pct       = totalSubs ? Math.round((doneSubs / totalSubs) * 100) : 0;

  const handleSubtaskTick = async (sub) => {
    // Optimistic update
    setSubs(prev => prev.map(s => s._id === sub._id ? { ...s, completed: !s.completed } : s));
    try {
      const r = await onSubtaskToggle(task._id, sub._id);
      if (r?.subtasks) setSubs(r.subtasks);
    } catch {
      // Roll back on failure
      setSubs(prev => prev.map(s => s._id === sub._id ? { ...s, completed: !s.completed } : s));
      toast.error('Failed to update subtask');
    }
  };

  return (
    <div
      className={`card task-row${dragging ? ' drag-over' : ''}`}
      style={{ marginBottom: 6, cursor: isOwner ? 'grab' : 'default', flexDirection: 'column', alignItems: 'stretch', padding: 0 }}
      draggable={isOwner}
      onDragStart={onDragStart}
      onDragOver={e => { e.preventDefault(); onDragOver(); }}
      onDrop={onDrop}
    >
      {/* Main row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 14px' }}>
        {/* Status cycle */}
        {isOwner ? (
          <button className="cycle-btn" onClick={() => onCycle(task, nextStatus[task.status])} title="Cycle status">
            {statusIcon(task.status)}
          </button>
        ) : (
          <span style={{ width: 28, marginTop: 2, color: 'var(--muted-fg)' }}>{statusIcon(task.status)}</span>
        )}

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 500, fontSize: 15, textDecoration: task.status === 'done' ? 'line-through' : 'none', color: task.status === 'done' ? 'var(--muted-fg)' : 'var(--primary)' }}>
              {task.title}
            </span>
            <span className={`badge badge-${task.priority}`}>{task.priority}</span>
            <span className={`badge badge-${task.status}`}>{task.status.replace('_', ' ')}</span>
            {!isOwner && <span className="badge badge-shared">shared</span>}
            {task.recurring !== 'none' && task.recurring && <span className="recurring-badge">↻ {task.recurring}</span>}
          </div>
          {task.description && <p style={{ marginTop: 3, fontSize: 13, color: 'var(--muted-fg)', lineHeight: 1.5 }}>{task.description}</p>}

          {/* Subtask progress bar + expand toggle */}
          {totalSubs > 0 && (
            <div style={{ marginTop: 6 }}>
              <button
                onClick={() => setExpanded(e => !e)}
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, width: '100%' }}
              >
                <span style={{ fontSize: 11, color: 'var(--muted-fg)', whiteSpace: 'nowrap' }}>
                  {doneSubs}/{totalSubs} subtasks
                </span>
                <div style={{ flex: 1 }}>
                  <div className="subtask-progress">
                    <div className="subtask-progress-bar" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <span style={{ fontSize: 11, color: 'var(--muted-fg)', whiteSpace: 'nowrap' }}>
                  {pct}% {expanded ? '▲' : '▼'}
                </span>
              </button>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
            {due && <span className={due.urgent ? 'due-soon' : 'due-ok'} style={{ fontSize: 12 }}>📅 {due.text}</span>}
            {(task.tags || []).map(t => <span key={t} className="tag-chip">{t}</span>)}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
          {isOwner && <button className="btn-ghost btn-sm hover-show" onClick={() => onShare(task)} title="Share"><Icon.Share /></button>}
          <button className="btn-ghost btn-sm hover-show" onClick={() => onEdit(task)} title="Edit"><Icon.Edit /></button>
          {isOwner && <button className="btn-ghost btn-sm hover-show" onClick={() => onDelete(task)} style={{ color: 'var(--destructive)' }} title="Delete"><Icon.Trash /></button>}
        </div>
      </div>

      {/* Inline subtask checklist — expands on click */}
      {expanded && totalSubs > 0 && (
        <div style={{ borderTop: '1px solid var(--border)', padding: '8px 14px 10px', background: 'var(--muted)' }}>
          {subs.map(s => (
            <div key={s._id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', borderBottom: '1px solid var(--border)' }}>
              <input
                type="checkbox"
                className="subtask-check"
                checked={!!s.completed}
                onChange={() => handleSubtaskTick(s)}
              />
              <span style={{ fontSize: 13, flex: 1, textDecoration: s.completed ? 'line-through' : 'none', color: s.completed ? 'var(--muted-fg)' : 'var(--primary)' }}>
                {s.title}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ========================= METRICS PAGE =========================
function MetricsPage({ token }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const fetchMetrics = useCallback(async () => {
    try { const r = await axios.get(`${API}/metrics-json`, { headers: authH(token) }); setData(r.data); }
    catch (err) { setError(err.response?.data?.error || 'Failed to load metrics'); }
  }, [token]);
  useEffect(() => { fetchMetrics(); const t = setInterval(fetchMetrics, 5000); return () => clearInterval(t); }, [fetchMetrics]);
  const fmtUptime = s => { const h = Math.floor(s/3600), m = Math.floor((s%3600)/60), sec=s%60; return h ? `${h}h ${m}m` : m ? `${m}m ${sec}s` : `${sec}s`; };
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem' }}>Gateway Metrics</h1>
        <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginTop: 4 }}>Live · 5s refresh · Prometheus scrape: <code style={{ background: 'var(--muted)', padding: '1px 6px', borderRadius: 4, fontSize: 11 }}>/metrics</code></p>
      </div>
      {error && <div style={{ padding: 14, background: 'oklch(0.95 0.04 25)', borderRadius: 'var(--radius)', color: 'var(--destructive)', marginBottom: 20 }}>{error}</div>}
      {!data && !error && <p style={{ color: 'var(--muted-fg)' }}>Loading…</p>}
      {data && <>
        <div className="metrics-grid" style={{ marginBottom: 24 }}>
          {[
            { label: 'Req/s (60s)', value: data.last60s.rps?.toFixed(2) ?? '0.00' },
            { label: 'Requests (60s)', value: data.last60s.requests ?? 0 },
            { label: 'Error rate', value: `${((data.errorRate||0)*100).toFixed(2)}%`, danger: (data.errorRate||0) > 0.05 },
            { label: 'Uptime', value: fmtUptime(data.uptimeSec||0) }
          ].map(({ label, value, danger }) => (
            <div key={label} className="card metric-card">
              <div className="metric-label">{label}</div>
              <div className={`metric-value${danger ? ' danger' : ''}`}>{value}</div>
            </div>
          ))}
        </div>
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>Requests by route</h2>
          </div>
          <table className="stats-table">
            <thead><tr><th>Method</th><th>Route</th><th>Status</th><th style={{ textAlign: 'right' }}>Count</th><th style={{ textAlign: 'right' }}>Avg ms</th></tr></thead>
            <tbody>
              {(!data.perRoute?.length) && <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--muted-fg)', padding: 32 }}>No data yet</td></tr>}
              {(data.perRoute||[]).map((r, i) => (
                <tr key={i}>
                  <td style={{ fontFamily: 'monospace' }}>{r.method}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{r.route}</td>
                  <td><span className={`badge ${r.status >= 500 ? 'badge-high' : r.status >= 400 ? 'badge-medium' : 'badge-done'}`}>{r.status}</span></td>
                  <td style={{ textAlign: 'right' }}>{r.count}</td>
                  <td style={{ textAlign: 'right' }}>{r.avgMs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>}
    </div>
  );
}

// ========================= AUDIT PAGE =========================
function AuditPage({ token, isAdmin }) {
  const [logs, setLogs]       = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const url = isAdmin ? `${API}/admin/audit` : `${API}/audit`;
      const r = await axios.get(url, { headers: authH(token) });
      setLogs(r.data);
    } catch { toast.error('Failed to load audit log'); }
    finally { setLoading(false); }
  }, [token, isAdmin]);
  useEffect(() => { fetchLogs(); }, [fetchLogs]);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem' }}>Activity Log</h1>
        <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginTop: 4 }}>
          {isAdmin ? 'All user activity — ' : 'Your activity — '}complete audit trail for accountability.
        </p>
      </div>
      {loading ? <p style={{ color: 'var(--muted-fg)' }}>Loading…</p> : (
        <div className="card" style={{ overflow: 'hidden' }}>
          <table className="stats-table">
            <thead><tr><th>Action</th><th>Detail</th><th>IP</th><th>When</th>{isAdmin && <th>User</th>}</tr></thead>
            <tbody>
              {!logs.length && <tr><td colSpan={isAdmin ? 5 : 4} style={{ textAlign: 'center', color: 'var(--muted-fg)', padding: 32 }}>No activity yet</td></tr>}
              {logs.map((l, i) => (
                <tr key={i}>
                  <td><span style={{ fontWeight: 500 }}>{fmtAction(l.action)}</span></td>
                  <td style={{ fontSize: 12, color: 'var(--muted-fg)' }}>{l.detail?.title || l.detail?.changes?.join(', ') || l.detail?.format || JSON.stringify(l.detail || {})}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{l.ip || '—'}</td>
                  <td style={{ fontSize: 12, color: 'var(--muted-fg)', whiteSpace: 'nowrap' }}>{new Date(l.createdAt).toLocaleString()}</td>
                  {isAdmin && <td style={{ fontWeight: 500 }}>{l.username}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ========================= EXPORT/IMPORT PANEL =========================
function ExportImportPanel({ token, onImported }) {
  const [importing, setImporting] = useState(false);
  const [drag, setDrag]           = useState(false);
  const fileRef = useRef();

  const downloadJSON = async () => {
    try {
      const r = await axios.get(`${API}/tasks/export/json`, { headers: authH(token), responseType: 'blob' });
      const url = URL.createObjectURL(r.data);
      const a = document.createElement('a'); a.href = url; a.download = 'tasks.json'; a.click(); URL.revokeObjectURL(url);
      toast.success('JSON exported');
    } catch { toast.error('Export failed'); }
  };
  const downloadCSV = async () => {
    try {
      const r = await axios.get(`${API}/tasks/export/csv`, { headers: authH(token), responseType: 'blob' });
      const url = URL.createObjectURL(r.data);
      const a = document.createElement('a'); a.href = url; a.download = 'tasks.csv'; a.click(); URL.revokeObjectURL(url);
      toast.success('CSV exported');
    } catch { toast.error('Export failed'); }
  };

  const handleFile = async (file) => {
    if (!file) return;
    setImporting(true);
    try {
      const text = await file.text();
      let tasks;
      if (file.name.endsWith('.json')) {
        tasks = JSON.parse(text);
        if (!Array.isArray(tasks)) throw new Error('JSON must be an array of tasks');
      } else if (file.name.endsWith('.csv')) {
        const lines = text.trim().split('\n');
        const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim());
        tasks = lines.slice(1).map(line => {
          const vals = line.split(',').map(v => v.replace(/^"(.*)"$/, '$1').replace(/""/g, '"').trim());
          const obj = {};
          headers.forEach((h, i) => { obj[h] = vals[i] || ''; });
          return { title: obj.title, description: obj.description, status: obj.status, priority: obj.priority, tags: obj.tags ? obj.tags.split(';').filter(Boolean) : [], dueDate: obj.dueDate || null, recurring: obj.recurring || 'none' };
        });
      } else throw new Error('Only .json and .csv files are supported');
      const r = await axios.post(`${API}/tasks/import`, { tasks }, { headers: authH(token) });
      toast.success(r.data.message);
      onImported();
    } catch (err) { toast.error(err.message || 'Import failed'); }
    finally { setImporting(false); }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem' }}>Export / Import</h1>
        <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginTop: 4 }}>Download your tasks or import from JSON/CSV. All imports are validated and sanitized.</p>
      </div>
      <div className="grid-2" style={{ marginBottom: 32 }}>
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 12 }}>Export</h3>
          <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginBottom: 16 }}>Download all your tasks. CSV injection is prevented per OWASP guidelines.</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn-outline" onClick={downloadJSON} style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon.Export /> JSON</button>
            <button className="btn-outline" onClick={downloadCSV} style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon.Export /> CSV</button>
          </div>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 12 }}>Import</h3>
          <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginBottom: 16 }}>Upload a JSON array or CSV file (max 200 tasks). Field values are validated before insertion.</p>
          <div
            className={`import-drop${drag ? ' drag-active' : ''}`}
            onDragOver={e => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={e => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); }}
            onClick={() => fileRef.current.click()}
          >
            {importing ? <><span className="spinner" /> Importing…</> : <><Icon.Import /> <span style={{ marginLeft: 8 }}>Drop .json or .csv here, or click to browse</span></>}
          </div>
          <input ref={fileRef} type="file" accept=".json,.csv" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />
        </div>
      </div>
    </div>
  );
}

// ========================= NOTIFICATION BELL =========================
// Polls /notifications every 10s — shows share invites, edits, completions
function NotificationBell({ token }) {
  const [notifs, setNotifs]   = useState([]);
  const [open, setOpen]       = useState(false);
  const ref                   = useRef();

  const fetch_ = useCallback(async () => {
    try {
      const r = await axios.get(`${API}/notifications`, { headers: authH(token) });
      setNotifs(r.data);
    } catch { /* silent */ }
  }, [token]);

  useEffect(() => {
    fetch_();
    const t = setInterval(fetch_, 10000);
    return () => clearInterval(t);
  }, [fetch_]);

  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const unread = notifs.filter(n => !n.read).length;

  const markRead = async (ids) => {
    try {
      await axios.patch(`${API}/notifications/read`, { ids }, { headers: authH(token) });
      setNotifs(prev => prev.map(n => ids.includes(n._id) ? { ...n, read: true } : n));
    } catch { /* silent */ }
  };

  const markAllRead = async () => {
    try {
      await axios.patch(`${API}/notifications/read`, {}, { headers: authH(token) });
      setNotifs(prev => prev.map(n => ({ ...n, read: true })));
    } catch { /* silent */ }
  };

  const dismiss = async (id) => {
    try {
      await axios.delete(`${API}/notifications/${id}`, { headers: authH(token) });
      setNotifs(prev => prev.filter(n => n._id !== id));
    } catch { /* silent */ }
  };

  const icon = (type) => {
    if (type === 'task.shared')    return { emoji: '↗', color: 'oklch(0.55 0.15 270)' };
    if (type === 'task.unshared')  return { emoji: '✕', color: 'var(--destructive)' };
    if (type === 'task.completed') return { emoji: '✓', color: 'oklch(0.55 0.15 160)' };
    return { emoji: '✎', color: 'var(--accent)' };
  };

  const label = (n) => {
    if (n.type === 'task.shared')    return `${n.fromUsername} shared "${n.taskTitle}" with you (${n.permission})`;
    if (n.type === 'task.unshared')  return `${n.fromUsername} removed your access to "${n.taskTitle}"`;
    if (n.type === 'task.completed') return `${n.fromUsername} completed "${n.taskTitle}"`;
    return `${n.fromUsername} updated "${n.taskTitle}"`;
  };

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button className="btn-ghost btn-sm" onClick={() => { setOpen(o => !o); if (!open && unread) markAllRead(); }}
        style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 4 }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 2a5 5 0 00-5 5v3l-1 2h12l-1-2V7a5 5 0 00-5-5z" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M6.5 13.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.4"/>
        </svg>
        {unread > 0 && (
          <span style={{ position: 'absolute', top: -3, right: -3, background: 'var(--destructive)',
            color: '#fff', fontSize: 10, fontWeight: 700, width: 16, height: 16, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}>
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div style={{ position: 'absolute', top: '110%', right: 0, zIndex: 300, background: 'var(--card)',
          border: '1px solid var(--border)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-md)',
          width: 340, maxHeight: 420, overflowY: 'auto' }}>
          <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Notifications</span>
            {notifs.length > 0 && (
              <button onClick={markAllRead} style={{ background: 'none', border: 'none', fontSize: 11, color: 'var(--muted-fg)', cursor: 'pointer', textDecoration: 'underline' }}>
                Mark all read
              </button>
            )}
          </div>
          {notifs.length === 0 ? (
            <div style={{ padding: '24px 14px', textAlign: 'center', color: 'var(--muted-fg)', fontSize: 13 }}>
              No notifications yet
            </div>
          ) : notifs.map(n => {
            const ic = icon(n.type);
            return (
              <div key={n._id}
                style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 10,
                  background: n.read ? 'transparent' : 'oklch(0.96 0.01 160 / 0.5)', cursor: 'default' }}
                onClick={() => !n.read && markRead([n._id])}>
                <span style={{ fontSize: 16, lineHeight: 1.4, color: ic.color, flexShrink: 0 }}>{ic.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, lineHeight: 1.4, color: 'var(--primary)', fontWeight: n.read ? 400 : 500 }}>
                    {label(n)}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted-fg)', marginTop: 3 }}>
                    {new Date(n.createdAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                <button onClick={e => { e.stopPropagation(); dismiss(n._id); }}
                  style={{ background: 'none', border: 'none', color: 'var(--muted-fg)', cursor: 'pointer', fontSize: 14, lineHeight: 1, flexShrink: 0, padding: 2 }}
                  title="Dismiss">✕</button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


// ========================= LIVE ACTIVITY FEED =========================
// Polls /audit every 8s for recent events — shows as a live sidebar panel
function LiveActivityFeed({ token, isAdmin }) {
  const [events, setEvents]   = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRecent = useCallback(async () => {
    try {
      const url = isAdmin ? `${API}/admin/audit?limit=20` : `${API}/audit?limit=20`;
      const r = await axios.get(url, { headers: authH(token) });
      setEvents(r.data.slice(0, 15));
    } catch { /* silent fail — don't disrupt dashboard */ }
    finally { setLoading(false); }
  }, [token, isAdmin]);

  useEffect(() => {
    fetchRecent();
    const interval = setInterval(fetchRecent, 8000);
    return () => clearInterval(interval);
  }, [fetchRecent]);

  const actionColor = a => {
    if (a === 'task.create') return 'var(--accent)';
    if (a === 'task.delete') return 'var(--destructive)';
    if (a === 'task.share')  return 'oklch(0.55 0.15 270)';
    return 'var(--muted-fg)';
  };

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{
        padding: '12px 16px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600 }}>
          Live Activity
        </span>
        <span style={{ fontSize: 11, color: 'var(--muted-fg)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          8s refresh
        </span>
      </div>
      <div className="activity-feed">
        {loading && <div style={{ padding: 16, color: 'var(--muted-fg)', fontSize: 13 }}>Loading…</div>}
        {!loading && events.length === 0 && (
          <div style={{ padding: 16, color: 'var(--muted-fg)', fontSize: 13 }}>No activity yet — create a task!</div>
        )}
        {events.map((e, i) => (
          <div key={i} className="activity-item">
            <span className="activity-dot" style={{ background: actionColor(e.action) }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: 'var(--primary)', display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' }}>
                {isAdmin && <span style={{ fontWeight: 600 }}>{e.username}</span>}
                <span style={{ color: actionColor(e.action), fontWeight: 500 }}>{fmtAction(e.action)}</span>
                {(e.detail?.title || e.detail?.changes) && (
                  <span style={{ color: 'var(--muted-fg)', fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 160 }}>
                    {e.detail.title || e.detail.changes?.join(', ')}
                  </span>
                )}
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted-fg)', marginTop: 2 }}>
                {new Date(e.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                {' · '}{new Date(e.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========================= COLLABORATIONS PAGE =========================
// ========================= NEW SHARED TASK MODAL =========================
// Creates a task and immediately requires adding at least one editor-collaborator
function CollabNewTaskModal({ onClose, token, onCreated }) {
  const [title, setTitle]       = useState('');
  const [desc, setDesc]         = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate]   = useState('');
  const [identifier, setIdent]  = useState('');
  const [suggestions, setSugg]  = useState([]);
  const [collaborators, setCollabs] = useState([]); // [{id,username,email}]
  const [saving, setSaving]     = useState(false);
  const searchTimer = useRef();

  const onSearch = (val) => {
    setIdent(val); clearTimeout(searchTimer.current);
    if (val.trim().length < 2) { setSugg([]); return; }
    searchTimer.current = setTimeout(async () => {
      try {
        const r = await axios.get(`${API}/users/search?q=${encodeURIComponent(val.trim())}`, { headers: authH(token) });
        // Filter out already-added collaborators
        setSugg(r.data.filter(u => !collaborators.find(c => c.id === u.id)));
      } catch { setSugg([]); }
    }, 300);
  };

  const addCollab = (u) => {
    setCollabs(prev => [...prev, u]);
    setIdent(''); setSugg([]);
  };

  const removeCollab = (id) => setCollabs(prev => prev.filter(c => c.id !== id));

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) { toast.error('Title is required'); return; }
    if (collaborators.length === 0) { toast.error('Add at least one collaborator'); return; }
    setSaving(true);
    try {
      // 1. Create the task
      const r = await axios.post(`${API}/tasks`, {
        title: title.trim(), description: desc.trim(),
        priority, dueDate: dueDate || null, status: 'todo'
      }, { headers: authH(token) });
      const taskId = r.data._id;
      // 2. Share with all collaborators as editors
      await Promise.all(collaborators.map(c =>
        axios.post(`${API}/tasks/${taskId}/share`,
          { identifier: c.username, permission: 'edit' },
          { headers: authH(token) }
        )
      ));
      toast.success(`Task created and shared with ${collaborators.length} editor${collaborators.length > 1 ? 's' : ''}`);
      onCreated();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create task');
    } finally { setSaving(false); }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 540 }}>
        <div className="modal-title">New shared task</div>
        <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginBottom: 20 }}>
          Create a task and add editors — all editors appear in everyone's Collaborations tab.
        </p>
        <form onSubmit={submit} noValidate>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input required value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea rows={2} value={desc} onChange={e => setDesc(e.target.value)} style={{ resize: 'vertical' }} placeholder="Optional details…" />
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select value={priority} onChange={e => setPriority(e.target.value)}>
                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Due date</label>
              <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} min={new Date().toISOString().slice(0,10)} />
            </div>
          </div>

          {/* Collaborator search */}
          <div className="form-group">
            <label className="form-label">Add editors * <span style={{ color: 'var(--muted-fg)', fontWeight: 400 }}>— at least one required</span></label>
            <div style={{ position: 'relative' }}>
              <input value={identifier} onChange={e => onSearch(e.target.value)}
                placeholder="Search by username or email…" autoComplete="off" />
              {suggestions.length > 0 && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--card)',
                  border: '1px solid var(--border)', borderRadius: 'var(--radius)', zIndex: 100,
                  boxShadow: 'var(--shadow-md)', marginTop: 2 }}>
                  {suggestions.map(u => (
                    <div key={u.id}
                      style={{ padding: '9px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}
                      onMouseDown={() => addCollab(u)}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--muted)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--primary)', color: 'var(--primary-fg)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, flexShrink: 0 }}>
                        {u.username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{u.username}</div>
                        {u.email && <div style={{ fontSize: 11, color: 'var(--muted-fg)' }}>{u.email}</div>}
                      </div>
                      <span className="badge badge-in_progress" style={{ marginLeft: 'auto' }}>Editor</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* Added collaborators */}
            {collaborators.length > 0 && (
              <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {collaborators.map(c => (
                  <span key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 6,
                    background: 'var(--muted)', border: '1px solid var(--border)',
                    borderRadius: 100, padding: '3px 10px 3px 8px', fontSize: 13 }}>
                    <span style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--primary)',
                      color: 'var(--primary-fg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10, fontWeight: 600 }}>
                      {c.username.charAt(0).toUpperCase()}
                    </span>
                    {c.username}
                    <button type="button" onClick={() => removeCollab(c.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted-fg)', fontSize: 14, lineHeight: 1, padding: 0 }}>✕</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <button type="button" className="btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving || !title.trim() || collaborators.length === 0}>
              {saving ? <span className="spinner" /> : 'Create & share'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


function CollaborationsPage({ token, currentUser, onEdit, onCycle, onSubtaskToggle, onTaskSaved, registerRefresh, onCreateTask, onShare, sharedOwnTasks = [] }) {
  const [sharedWithMe, setSharedWithMe] = useState([]);
  const [loading, setLoad] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetch_ = useCallback(async () => {
    try {
      const r = await axios.get(`${API}/tasks/shared`, { headers: authH(token) });
      setSharedWithMe(r.data);
    } catch { toast.error('Failed to load collaborations'); }
    finally { setLoad(false); }
  }, [token]);

  useEffect(() => { if (registerRefresh) registerRefresh(fetch_); }, [fetch_, registerRefresh]);

  useEffect(() => {
    fetch_();
    const t = setInterval(fetch_, 8000);
    return () => clearInterval(t);
  }, [fetch_]);

  // Merge: tasks you own with editors + tasks shared with you
  // Deduplicate by _id so nothing appears twice
  const allCollab = [
    ...sharedOwnTasks.map(t => ({ ...t, _isOwned: true })),
    ...sharedWithMe.filter(t => !sharedOwnTasks.find(o => o._id === t._id))
  ];

  const myPerm = (task) => {
    if (task._isOwned) return 'edit'; // owner always has full access
    return task.sharedWith?.find(s => s.userId === currentUser?.id)?.permission || 'read';
  };

  const filtered = allCollab.filter(t => filter === 'all' || t.status === filter);
  const counts = {
    todo:        allCollab.filter(t => t.status === 'todo').length,
    in_progress: allCollab.filter(t => t.status === 'in_progress').length,
    done:        allCollab.filter(t => t.status === 'done').length
  };

  const handleSubtaskToggle = async (taskId, subId) => {
    const r = await onSubtaskToggle(taskId, subId);
    fetch_();
    return r;
  };

  const handleEdit = (task) => { onEdit(task); };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem' }}>Collaborations</h1>
          <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginTop: 2 }}>
            {allCollab.length} task{allCollab.length !== 1 ? 's' : ''}
            {' · '}{counts.todo} todo · {counts.in_progress} in progress · {counts.done} done
            {' · '}<span style={{ color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              live · 8s refresh
            </span>
          </p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => onCreateTask()}>
          <Icon.Plus /> New shared task
        </button>
      </div>

      {/* Status filters */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
        {['all', 'todo', 'in_progress', 'done'].map(f => (
          <button key={f} className={`filter-pill${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f === 'in_progress' ? 'In progress' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {loading && <p style={{ color: 'var(--muted-fg)' }}>Loading…</p>}

      {!loading && allCollab.length === 0 && (
        <div className="empty-state">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem' }}>No collaborations yet</p>
          <p style={{ marginTop: 8, fontSize: 13, color: 'var(--muted-fg)' }}>
            Create a shared task above, or ask a teammate to share one with you.
          </p>
        </div>
      )}

      {/* Two-column: task list + live activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24, alignItems: 'start' }}>
        <div>
          {filtered.map(task => (
            <CollabTaskRow key={task._id} task={task} currentUser={currentUser}
              perm={myPerm(task)}
              onCycle={onCycle} onEdit={handleEdit} onSubtaskToggle={handleSubtaskToggle}
              onRefresh={fetch_} onShare={onShare} />
          ))}
        </div>
        <div style={{ position: 'sticky', top: 80 }}>
          <LiveActivityFeed token={token} isAdmin={false} />
        </div>
      </div>
    </div>
  );
}

// Sub-component for a single collaboration task row — has its own state for subtask expand/tick
function CollabTaskRow({ task, currentUser, onCycle, onEdit, onSubtaskToggle, onRefresh, onShare, perm }) {
  const canEdit = perm === 'edit';
  const isOwned = task._isOwned || task.userId === currentUser?.id;
  const due     = formatDate(task.dueDate);
  const [subsExpanded, setSubsExpanded] = useState(false);
  const [subs, setSubs] = useState(task.subtasks || []);

  useEffect(() => { setSubs(task.subtasks || []); }, [task.subtasks]);

  const doneSubs  = subs.filter(s => s.completed).length;
  const totalSubs = subs.length;
  const pct       = totalSubs ? Math.round((doneSubs / totalSubs) * 100) : 0;

  const tickSub = async (sub) => {
    setSubs(prev => prev.map(s => s._id === sub._id ? { ...s, completed: !s.completed } : s));
    try {
      const r = await onSubtaskToggle(task._id, sub._id);
      if (r?.subtasks) setSubs(r.subtasks);
    } catch {
      setSubs(prev => prev.map(s => s._id === sub._id ? { ...s, completed: !s.completed } : s));
    }
  };

  return (
    <div className="card task-row" style={{ marginBottom: 8, flexDirection: 'column', alignItems: 'stretch', cursor: 'default' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 14px' }}>

        {/* Status button */}
        {(canEdit || isOwned) ? (
          <button className="cycle-btn" onClick={() => { onCycle(task, nextStatus[task.status]); setTimeout(onRefresh, 800); }} title="Cycle status">
            {statusIcon(task.status)}
          </button>
        ) : (
          <span style={{ width: 28, marginTop: 2, color: 'var(--muted-fg)' }}>{statusIcon(task.status)}</span>
        )}

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 500, fontSize: 15,
              textDecoration: task.status === 'done' ? 'line-through' : 'none',
              color: task.status === 'done' ? 'var(--muted-fg)' : 'var(--primary)' }}>
              {task.title}
            </span>
            <span className={`badge badge-${task.priority}`}>{task.priority}</span>
            <span className={`badge badge-${task.status}`}>{task.status.replace('_', ' ')}</span>
            <span className={`badge ${isOwned ? 'badge-admin' : canEdit ? 'badge-in_progress' : 'badge-todo'}`}>
              {isOwned ? '★ Owner' : canEdit ? '✎ Editor' : '👁 Viewer'}
            </span>
          </div>

          <div style={{ fontSize: 12, color: 'var(--muted-fg)', marginTop: 3, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <span>Owner: <strong style={{ color: 'var(--primary)' }}>{isOwned ? 'You' : (task.ownerUsername || '—')}</strong></span>
            {task.lastEditedBy && (
              <span>Last edited by <strong style={{ color: 'var(--primary)' }}>{task.lastEditedBy}</strong>
                {task.lastEditedAt && <> on {new Date(task.lastEditedAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</>}
              </span>
            )}
          </div>

          {task.description && <p style={{ marginTop: 4, fontSize: 13, color: 'var(--muted-fg)', lineHeight: 1.5 }}>{task.description}</p>}

          {totalSubs > 0 && (
            <button onClick={() => setSubsExpanded(e => !e)}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, width: '100%', marginTop: 6 }}>
              <span style={{ fontSize: 11, color: 'var(--muted-fg)', whiteSpace: 'nowrap' }}>{doneSubs}/{totalSubs} subtasks</span>
              <div style={{ flex: 1 }}>
                <div className="subtask-progress"><div className="subtask-progress-bar" style={{ width: `${pct}%` }} /></div>
              </div>
              <span style={{ fontSize: 11, color: 'var(--muted-fg)', whiteSpace: 'nowrap' }}>{pct}% {subsExpanded ? '▲' : '▼'}</span>
            </button>
          )}

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
            {due && <span className={due.urgent ? 'due-soon' : 'due-ok'} style={{ fontSize: 12 }}>📅 {due.text}</span>}
            {(task.tags || []).map(t => <span key={t} className="tag-chip">{t}</span>)}
          </div>
        </div>

        {/* Actions — editors and owners can edit and share */}
        <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
          {(canEdit || isOwned) && <button className="btn-ghost btn-sm hover-show" onClick={() => onShare(task)} title="Share"><Icon.Share /></button>}
          {(canEdit || isOwned) && <button className="btn-ghost btn-sm hover-show" onClick={() => onEdit(task)} title="Edit"><Icon.Edit /></button>}
        </div>
      </div>

      {/* Inline subtask checklist */}
      {subsExpanded && totalSubs > 0 && (
        <div style={{ borderTop: '1px solid var(--border)', padding: '8px 14px 10px', background: 'var(--muted)' }}>
          {subs.map(s => (
            <div key={s._id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', borderBottom: '1px solid var(--border)' }}>
              <input type="checkbox" className="subtask-check"
                checked={!!s.completed}
                onChange={() => canEdit ? tickSub(s) : undefined}
                disabled={!canEdit}
                title={!canEdit ? 'You need editor access to tick subtasks' : ''}
              />
              <span style={{ fontSize: 13, flex: 1, textDecoration: s.completed ? 'line-through' : 'none', color: s.completed ? 'var(--muted-fg)' : 'var(--primary)' }}>
                {s.title}
              </span>
            </div>
          ))}
          {!canEdit && <p style={{ fontSize: 11, color: 'var(--muted-fg)', marginTop: 6 }}>Viewer access — ask the owner to grant editor access.</p>}
        </div>
      )}
    </div>
  );
}


// ========================= USER MENU =========================
function UserMenu({ username, onLogout, onChangePassword, onDeleteAccount }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button className="btn-ghost btn-sm" onClick={() => setOpen(o => !o)}
        style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)',
          color: 'var(--primary-fg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
          {username?.charAt(0).toUpperCase()}
        </div>
        <Icon.Menu />
      </button>
      {open && (
        <div style={{ position: 'absolute', top: '110%', right: 0, background: 'var(--card)',
          border: '1px solid var(--border)', borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow-md)', minWidth: 180, zIndex: 200 }}>
          <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>{username}</div>
            <div style={{ fontSize: 11, color: 'var(--muted-fg)', marginTop: 1 }}>Signed in</div>
          </div>
          <button onClick={() => { onLogout(); setOpen(false); }}
            style={{ width: '100%', padding: '10px 14px', background: 'none', border: 'none',
              textAlign: 'left', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
              color: 'var(--primary)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--muted)'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}>
            <Icon.Logout /> Sign out
          </button>
          <button onClick={() => { onChangePassword(); setOpen(false); }}
            style={{ width: '100%', padding: '10px 14px', background: 'none', border: 'none',
              textAlign: 'left', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
              color: 'var(--primary)', borderTop: '1px solid var(--border)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--muted)'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
            Change password
          </button>
          <button onClick={() => { onDeleteAccount(); setOpen(false); }}
            style={{ width: '100%', padding: '10px 14px', background: 'none', border: 'none',
              textAlign: 'left', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
              color: 'var(--destructive)', borderTop: '1px solid var(--border)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'oklch(0.97 0.02 25)'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M8 2a6 6 0 100 12A6 6 0 008 2zM2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M6 4L2 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Delete account
          </button>
        </div>
      )}
    </div>
  );
}


export default function App() {
  useEffect(() => { injectStyles(); }, []);

  // ---- Auth form state ----
  const [token, setToken]         = useState(localStorage.getItem('token'));
  const [currentUser, setUser]    = useState(null);
  const [mode, setMode]           = useState('signin');
  const [username, setUsername]   = useState('');
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw]       = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [authLoading, setAuthLoad] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [touched, setTouch]           = useState({});
  const [forgotMsg, setForgotMsg]     = useState('');
  const [forgotErr, setForgotErr]     = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  // ---- Task state ----
  const [tasks, setTasks]         = useState([]);
  const [loading, setLoading]     = useState(false);
  const [filter, setFilter]       = useState('all');
  const [tagFilter, setTagFilter] = useState(null);
  const [taskModal, setTaskModal] = useState(null);
  const [shareModal, setShareModal] = useState(null);
  const collabRefresh = useRef(null); // set by CollaborationsPage so we can trigger its refresh
  const [page, setPage]           = useState('tasks');

  // ---- Drag-and-drop ----
  const [dragSrc, setDragSrc]     = useState(null);
  const [dragOver, setDragOver]   = useState(null);

  // Check server capabilities (Google OAuth configured?)
  // /api/health proxies through to the service, which doesn't know about OAuth.
  // The gateway's own /health (port 8080) reports googleOAuth, but we can't
  // call that cross-origin. Instead we call our dedicated /api/auth/oauth/status endpoint.
  useEffect(() => {
    axios.get(`${API}/auth/oauth/status`).then(r => {
      setGoogleEnabled(!!r.data.googleOAuth);
    }).catch(() => setGoogleEnabled(false));
  }, []);

  // Decode JWT
  useEffect(() => {
    if (!token) return;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUser({ id: payload.id, username: payload.username, role: payload.role });
    } catch { localStorage.removeItem('token'); setToken(null); }
  }, [token]);

  // Handle OAuth redirect — gateway does res.redirect(FRONTEND_URL/?token=...) directly,
  // so the browser lands here with ?token= in the URL. Pick it up and store it.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t   = params.get('token');
    const err = params.get('error');
    if (t) {
      localStorage.setItem('token', t);
      setToken(t);
      window.history.replaceState({}, '', window.location.pathname);
      toast.success('Signed in with Google ✓');
    }
    if (err === 'oauth_failed') {
      window.history.replaceState({}, '', window.location.pathname);
      toast.error('Google sign-in failed. Please try again.');
    }
  }, []);

  const fetchTasks = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const r = await axios.get(`${API}/tasks`, { headers: authH(token) });
      setTasks(r.data);
    } catch (err) {
      if (err.response?.status === 401) handleLogout();
      else toast.error('Failed to load tasks');
    } finally { setLoading(false); }
  }, [token]);

  useEffect(() => { if (token) fetchTasks(); }, [token, fetchTasks]);

  const handleLogout = () => {
    localStorage.removeItem('token'); setToken(null); setUser(null); setTasks([]); setPage('tasks');
    toast.success('Signed out');
  };

  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showCollabNewTask, setShowCollabNewTask] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw]         = useState('');
  const [confirmNewPw, setConfirmNewPw] = useState('');
  const [changingPw, setChangingPw]     = useState(false);
  const [showCurrentPw, setShowCurrentPw]   = useState(false);
  const [showNewPw, setShowNewPw]           = useState(false);
  const [showConfirmNewPw, setShowConfirmNewPw] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPw)               { toast.error('Enter your current password'); return; }
    if (newPw !== confirmNewPw)   { toast.error('New passwords do not match'); return; }
    const checks = pwStrength(newPw);
    if (!checks.every(c => c.met)) { toast.error('New password does not meet requirements'); return; }
    setChangingPw(true);
    try {
      await axios.patch(`${API}/auth/password`, { currentPassword: currentPw, newPassword: newPw }, { headers: authH(token) });
      toast.success('Password changed successfully');
      setShowChangePassword(false); setCurrentPw(''); setNewPw(''); setConfirmNewPw('');
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Failed to change password');
    } finally { setChangingPw(false); }
  };

  const handleDeleteAccount = async () => {
    if (!deletePassword) { toast.error('Enter your password to confirm'); return; }
    setDeleting(true);
    try {
      await axios.delete(`${API}/auth/account`, { data: { password: deletePassword }, headers: authH(token) });
      toast.success('Account deleted');
      handleLogout();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete account');
    } finally { setDeleting(false); setDeletePassword(''); }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    if (mode === 'signup') {
      if (password !== confirmPw) { toast.error('Passwords do not match'); return; }
      const checks = pwStrength(password);
      if (!checks.every(c => c.met)) { toast.error('Please meet all password requirements first'); return; }
    }
    setAuthLoad(true);
    try {
      if (mode === 'signup') {
        await axios.post(`${API}/auth/register`, { username, email, password });
        toast.success('Account created — please sign in');
        setMode('signin'); setPassword(''); setConfirmPw(''); setEmail('');
      } else {
        // identifier accepts email or username
        const r = await axios.post(`${API}/auth/login`, { identifier: username, password });
        localStorage.setItem('token', r.data.token); setToken(r.data.token);
        toast.success(`Welcome back, ${r.data.user.username}!`);
      }
    } catch (err) {
      const serverErr = err.response?.data?.error;
      const fieldErrs = err.response?.data?.errors;
      if (fieldErrs?.length) {
        // Show each field error from express-validator
        fieldErrs.forEach(e => toast.error(e.msg || e.message));
      } else if (serverErr === 'Username already taken') {
        toast.error('⚠ Username already taken — choose another');
      } else if (serverErr === 'Email already registered') {
        toast.error('⚠ That email is already registered — try signing in');
      } else {
        toast.error(serverErr || 'Authentication failed');
      }
    } finally { setAuthLoad(false); }
  };

  const cycleStatus = async (task, newStatus) => {
    try {
      await axios.put(`${API}/tasks/${task._id}`, { status: newStatus }, { headers: authH(token) });
      if (newStatus === 'done') launchConfetti();
      fetchTasks();
    } catch { toast.error('Failed to update'); }
  };

  const toggleSubtask = async (taskId, subId) => {
    const r = await axios.patch(`${API}/tasks/${taskId}/subtasks/${subId}`, {}, { headers: authH(token) });
    fetchTasks();
    return r.data;
  };

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try { await axios.delete(`${API}/tasks/${task._id}`, { headers: authH(token) }); toast.success('Deleted'); fetchTasks(); }
    catch { toast.error('Failed to delete'); }
  };

  // Drag-and-drop reorder
  const handleDrop = async (targetTask) => {
    if (!dragSrc || dragSrc._id === targetTask._id) { setDragSrc(null); setDragOver(null); return; }
    const ids = tasks.filter(t => t.userId === currentUser?.id).map(t => t._id.toString());
    const srcIdx = ids.indexOf(dragSrc._id.toString());
    const tgtIdx = ids.indexOf(targetTask._id.toString());
    if (srcIdx === -1 || tgtIdx === -1) return;
    ids.splice(srcIdx, 1); ids.splice(tgtIdx, 0, dragSrc._id.toString());
    setTasks(prev => {
      const own = ids.map(id => prev.find(t => t._id.toString() === id)).filter(Boolean);
      const shared = prev.filter(t => t.userId !== currentUser?.id);
      return [...own, ...shared];
    });
    try { await axios.post(`${API}/tasks/reorder`, { order: ids }, { headers: authH(token) }); }
    catch { fetchTasks(); }
    setDragSrc(null); setDragOver(null);
  };

  // Derived data
  const isAdmin = currentUser?.role === 'ADMIN';
  const ownTasks = tasks.filter(t => t.userId === currentUser?.id);

  // A task "belongs" to the Collaborations tab if it's owned by you AND
  // has at least one editor in sharedWith. The moment the last editor is
  // removed it drops back to the Tasks tab automatically.
  const hasEditor = (task) => (task.sharedWith || []).some(s => s.permission === 'edit');

  const privateTasks  = ownTasks.filter(t => !hasEditor(t));   // Tasks tab
  const sharedOwnTasks = ownTasks.filter(t => hasEditor(t));   // Collaborations tab (owned but shared with editors)

  const allTags  = [...new Set(privateTasks.flatMap(t => t.tags || []))];
  const filtered = privateTasks.filter(t => {
    if (filter !== 'all' && t.status !== filter) return false;
    if (tagFilter && !(t.tags || []).includes(tagFilter)) return false;
    return true;
  });
  const counts = {
    todo:        privateTasks.filter(t => t.status === 'todo').length,
    in_progress: privateTasks.filter(t => t.status === 'in_progress').length,
    done:        privateTasks.filter(t => t.status === 'done').length
  };

  // ========================= AUTH SCREEN =========================
  if (!token) {
    const isSignup = mode === 'signup';
    const isForgot = mode === 'forgot-password' || mode === 'forgot-username';

    // Password strength — only matters on signup
    const pwChecks   = pwStrength(password);
    const pwMet      = pwChecks.filter(c => c.met).length;
    const pwAllMet   = pwChecks.every(c => c.met);
    const pwColor    = pwMet <= 1 ? 'var(--destructive)' : pwMet <= 3 ? 'var(--accent)' : 'oklch(0.55 0.15 160)';
    const pwPct      = (pwMet / pwChecks.length) * 100;
    const confirmOk  = confirmPw.length > 0 && confirmPw === password;
    const confirmBad = confirmPw.length > 0 && confirmPw !== password;

    // Touched tracking — show red ⚠ only after the user has left (blurred) a field
    const touch = field => setTouch(t => ({ ...t, [field]: true }));

    // Field-level errors (shown only after touched)
    const emailValid   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const usernameValid = /^[a-zA-Z0-9_.-]{3,30}$/.test(username);
    const emailErr   = isSignup && touched.email   && !emailValid;
    const usernameErr= isSignup && touched.username && !usernameValid;
    const pwErr      = isSignup && touched.password  && !pwAllMet;
    const confirmErr = isSignup && touched.confirm   && confirmBad;

    const handleForgot = async (e) => {
      e.preventDefault();
      setForgotMsg(''); setForgotErr(''); setForgotLoading(true);
      try {
        const endpoint = mode === 'forgot-password' ? 'forgot-password' : 'forgot-username';
        const payload  = { email: forgotIdentifier };
        const r = await axios.post(`${API}/auth/${endpoint}`, payload);
        setForgotMsg(r.data.message);
      } catch (err) {
        setForgotErr(err.response?.data?.error || 'Request failed');
      } finally { setForgotLoading(false); }
    };

    // ---- FORGOT PASSWORD / USERNAME SCREEN ----
    if (isForgot) return (
      <>
        <ToastContainer />
        <div style={{ display: 'grid', minHeight: '100vh', gridTemplateColumns: window.innerWidth > 768 ? '1fr 1fr' : '1fr' }}>
          <div style={{ background: 'var(--primary)', padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, background: 'var(--accent)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 600 }}>T</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--primary-fg)', fontWeight: 600 }}>Tasken</span>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 3.4rem)', lineHeight: 1.25, color: 'var(--accent)', fontWeight: 600 }}>
                "Everyone forgets sometimes."
              </div>
              <p style={{ marginTop: 16, fontSize: 13, color: 'oklch(0.97 0.02 95/.6)' }}>— That's what this page is for.</p>
            </div>
            <div style={{ fontSize: 12, color: 'oklch(0.97 0.02 95/.4)' }}>Encrypted · Audited · Yours alone</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
            <div style={{ width: '100%', maxWidth: 400 }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: 6 }}>
                {mode === 'forgot-password' ? 'Reset your password' : 'Find your username'}
              </h1>
              <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginBottom: 28 }}>
                {mode === 'forgot-password'
                  ? 'Enter your email and we\'ll send a temporary password you can log in with.'
                  : 'Enter your email address and we\'ll send your username.'}
              </p>

              {forgotMsg && (
                <div style={{ padding: '12px 16px', background: 'oklch(0.9 0.06 160)', border: '1px solid oklch(0.55 0.15 160)', borderRadius: 'var(--radius)', marginBottom: 20, fontSize: 13, color: 'oklch(0.28 0.09 160)', lineHeight: 1.5 }}>
                  ✓ {forgotMsg}
                </div>
              )}
              {forgotErr && (
                <div style={{ padding: '12px 16px', background: 'oklch(0.95 0.04 25)', border: '1px solid var(--destructive)', borderRadius: 'var(--radius)', marginBottom: 20, fontSize: 13, color: 'var(--destructive)' }}>
                  {forgotErr}
                </div>
              )}

              <form onSubmit={handleForgot} noValidate>
                <div className="form-group">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    required
                    value={forgotIdentifier}
                    onChange={e => setForgotIdentifier(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '11px 0' }} disabled={forgotLoading || !forgotIdentifier.trim()}>
                  {forgotLoading ? <span className="spinner" /> : mode === 'forgot-password' ? 'Send temporary password' : 'Send my username'}
                </button>
              </form>

              <p style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: 'var(--muted-fg)' }}>
                <button type="button" style={{ background: 'none', border: 'none', color: 'var(--accent)', textDecoration: 'underline', cursor: 'pointer', fontSize: 13 }}
                  onClick={() => { setMode('signin'); setForgotIdentifier(''); setForgotMsg(''); setForgotErr(''); }}>
                  ← Back to sign in
                </button>
              </p>
            </div>
          </div>
        </div>
      </>
    );

    // ---- SIGN IN / SIGN UP SCREEN ----
    return (
      <>
        <ToastContainer />
        <div style={{ display: 'grid', minHeight: '100vh', gridTemplateColumns: window.innerWidth > 768 ? '1fr 1fr' : '1fr' }}>

          {/* Left hero */}
          <div style={{ background: 'var(--primary)', padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, background: 'var(--accent)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 600 }}>T</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--primary-fg)', fontWeight: 600 }}>Tasken</span>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 3.4rem)', lineHeight: 1.25, color: 'var(--accent)', fontWeight: 600 }}>
                "A task well-managed is a day well-lived."
              </div>
              <p style={{ marginTop: 16, fontSize: 13, color: 'oklch(0.97 0.02 95/.6)' }}>— The Tasken Manifesto</p>
            </div>
            <div style={{ fontSize: 12, color: 'oklch(0.97 0.02 95/.4)' }}>Encrypted · Audited · Yours alone</div>
          </div>

          {/* Right form */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, overflowY: 'auto' }}>
            <div style={{ width: '100%', maxWidth: 400 }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: 6 }}>
                {isSignup ? 'Create your account' : 'Welcome back'}
              </h1>
              <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginBottom: 24 }}>
                {isSignup ? 'Fill in the details below to get started.' : 'Sign in to access your tasks.'}
              </p>

              {/* Google OAuth */}
              {googleEnabled ? (
                <button className="btn-outline"
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 20, padding: '10px 16px' }}
                  onClick={() => { window.location.href = `${API}/auth/oauth/google`; }}>
                  <Icon.Google /> Continue with Google
                </button>
              ) : (
                <div style={{ border: '1px dashed var(--border)', borderRadius: 'var(--radius)', padding: '9px 12px', marginBottom: 20, fontSize: 12, color: 'var(--muted-fg)', textAlign: 'center', lineHeight: 1.5 }}>
                  Google sign-in not configured.{' '}
                  <span style={{ color: 'var(--accent)' }}>Set GOOGLE_CLIENT_ID &amp; GOOGLE_CLIENT_SECRET in .env</span> to enable.
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div className="divider" style={{ flex: 1 }} />
                <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--muted-fg)' }}>or</span>
                <div className="divider" style={{ flex: 1 }} />
              </div>

              <form onSubmit={handleAuth} noValidate>

                {/* Username */}
                <div className="form-group">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                    <label className="form-label" style={{ margin: 0 }}>
                      {isSignup ? 'Username' : 'Username or email'}
                    </label>
                    {usernameErr && <span style={{ fontSize: 12, color: 'var(--destructive)', display: 'flex', alignItems: 'center', gap: 3 }}>⚠ 3–30 chars, letters/numbers/._- only</span>}
                  </div>
                  <input
                    type="text" required value={username}
                    onChange={e => setUsername(e.target.value)}
                    onBlur={() => touch('username')}
                    placeholder={isSignup ? 'your_username' : 'username or you@example.com'}
                    autoComplete={isSignup ? 'username' : 'username email'}
                    style={{ borderColor: usernameErr ? 'var(--destructive)' : undefined }}
                  />
                </div>

                {/* Email — signup only */}
                {isSignup && (
                  <div className="form-group">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                      <label className="form-label" style={{ margin: 0 }}>Email address</label>
                      {emailErr && <span style={{ fontSize: 12, color: 'var(--destructive)', display: 'flex', alignItems: 'center', gap: 3 }}>⚠ Enter a valid email</span>}
                    </div>
                    <input
                      type="email" required value={email}
                      onChange={e => setEmail(e.target.value)}
                      onBlur={() => touch('email')}
                      placeholder="you@example.com"
                      autoComplete="email"
                      style={{ borderColor: emailErr ? 'var(--destructive)' : undefined }}
                    />
                  </div>
                )}

                {/* Password */}
                <div className="form-group">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                    <label className="form-label" style={{ margin: 0 }}>Password</label>
                    {pwErr && <span style={{ fontSize: 12, color: 'var(--destructive)' }}>⚠ Password incomplete</span>}
                  </div>
                  <div className="pw-wrap">
                    <input
                      type={showPw ? 'text' : 'password'} required value={password}
                      onChange={e => setPassword(e.target.value)}
                      onBlur={() => touch('password')}
                      placeholder={isSignup ? 'Create a strong password' : '••••••••'}
                      autoComplete={isSignup ? 'new-password' : 'current-password'}
                      style={{ borderColor: pwErr ? 'var(--destructive)' : undefined }}
                    />
                    <button type="button" className="pw-eye" onClick={() => setShowPw(v => !v)} tabIndex={-1}>
                      {showPw ? <Icon.EyeOff /> : <Icon.Eye />}
                    </button>
                  </div>

                  {/* Strength meter — only shows unmet rules, disappears when all met */}
                  {isSignup && password.length > 0 && !pwAllMet && (
                    <>
                      <div className="pw-bar-wrap">
                        <div className="pw-bar" style={{ width: `${pwPct}%`, background: pwColor }} />
                      </div>
                      <div className="pw-strength">
                        {pwChecks.filter(c => !c.met).map(c => (
                          <div key={c.label} className="pw-rule unmet">
                            <span className="pw-rule-dot" />○ {c.label}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  {/* All met — show a single green confirmation */}
                  {isSignup && pwAllMet && password.length > 0 && (
                    <p style={{ fontSize: 12, color: 'oklch(0.38 0.1 160)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <span style={{ fontWeight: 700 }}>✓</span> Strong password
                    </p>
                  )}
                </div>

                {/* Confirm password — signup only */}
                {isSignup && (
                  <div className="form-group">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                      <label className="form-label" style={{ margin: 0 }}>Confirm password</label>
                      {confirmErr && <span style={{ fontSize: 12, color: 'var(--destructive)' }}>⚠ Passwords don't match</span>}
                    </div>
                    <div className="pw-wrap">
                      <input
                        type={showConfirm ? 'text' : 'password'} required value={confirmPw}
                        onChange={e => setConfirmPw(e.target.value)}
                        onBlur={() => touch('confirm')}
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                        style={{ borderColor: confirmErr ? 'var(--destructive)' : confirmOk ? 'oklch(0.55 0.15 160)' : undefined }}
                      />
                      <button type="button" className="pw-eye" onClick={() => setShowConfirm(v => !v)} tabIndex={-1}>
                        {showConfirm ? <Icon.EyeOff /> : <Icon.Eye />}
                      </button>
                    </div>
                    {confirmOk && <p className="confirm-match ok">✓ Passwords match</p>}
                  </div>
                )}

                <button type="submit" className="btn-primary"
                  style={{ width: '100%', marginTop: 8, padding: '11px 0' }}
                  disabled={authLoading || (isSignup && (!pwAllMet || !confirmOk || !emailValid || !usernameValid))}>
                  {authLoading ? <span className="spinner" /> : isSignup ? 'Create account' : 'Sign in'}
                </button>
              </form>

              {/* Sign in helpers */}
              {!isSignup && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 14 }}>
                  <button type="button" style={{ background: 'none', border: 'none', color: 'var(--muted-fg)', fontSize: 12, cursor: 'pointer', textDecoration: 'underline' }}
                    onClick={() => { setMode('forgot-password'); setForgotIdentifier(''); setForgotMsg(''); setForgotErr(''); }}>
                    Forgot password?
                  </button>
                  <button type="button" style={{ background: 'none', border: 'none', color: 'var(--muted-fg)', fontSize: 12, cursor: 'pointer', textDecoration: 'underline' }}
                    onClick={() => { setMode('forgot-username'); setForgotIdentifier(''); setForgotMsg(''); setForgotErr(''); }}>
                    Forgot username?
                  </button>
                </div>
              )}

              <p style={{ marginTop: 16, textAlign: 'center', fontSize: 13, color: 'var(--muted-fg)' }}>
                {isSignup ? 'Already have an account? ' : 'New here? '}
                <button type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--accent)', textDecoration: 'underline', cursor: 'pointer', fontSize: 13 }}
                  onClick={() => { setMode(isSignup ? 'signin' : 'signup'); setPassword(''); setConfirmPw(''); setEmail(''); setTouch({}); }}>
                  {isSignup ? 'Sign in' : 'Create an account'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

    // ========================= DASHBOARD =========================
  return (
    <>
      <ToastContainer />
      {taskModal && <TaskModal task={taskModal === 'new' ? null : taskModal} token={token} onClose={() => setTaskModal(null)} onSaved={() => { fetchTasks(); if (collabRefresh.current) collabRefresh.current(); }} />}
      {shareModal && <ShareModal task={shareModal} token={token} currentUserId={currentUser?.id} onClose={() => { setShareModal(null); fetchTasks(); if (collabRefresh.current) collabRefresh.current(); }} />}
      {showCollabNewTask && <CollabNewTaskModal token={token} onClose={() => setShowCollabNewTask(false)} onCreated={() => { fetchTasks(); if (collabRefresh.current) collabRefresh.current(); }} />}

      <div style={{ minHeight: '100vh' }}>
        {/* Header */}
        <header style={{ borderBottom: '1px solid var(--border)', background: 'var(--card)', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 30, height: 30, background: 'var(--primary)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--accent)', fontWeight: 600 }}>T</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600 }}>Tasken</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {isAdmin && <span className="badge badge-admin">Admin</span>}
              <NotificationBell token={token} />
              <UserMenu
                username={currentUser?.username}
                onLogout={handleLogout}
                onChangePassword={() => setShowChangePassword(true)}
                onDeleteAccount={() => setShowDeleteAccount(true)}
              />
            </div>
          </div>
        </header>

        {/* Delete account confirmation modal */}
        {showDeleteAccount && (
          <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowDeleteAccount(false)}>
            <div className="modal" style={{ maxWidth: 420 }}>
              <div className="modal-title" style={{ color: 'var(--destructive)' }}>Delete account</div>
              <p style={{ fontSize: 14, color: 'var(--muted-fg)', marginBottom: 20, lineHeight: 1.6 }}>
                This will permanently delete your account, all your tasks, and remove you from any shared tasks.
                This <strong style={{ color: 'var(--primary)' }}>cannot be undone</strong>.
              </p>
              <div className="form-group">
                <label className="form-label">Enter your password to confirm</label>
                <input type="password" value={deletePassword} onChange={e => setDeletePassword(e.target.value)}
                  placeholder="Your current password" autoFocus />
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button className="btn-outline" onClick={() => { setShowDeleteAccount(false); setDeletePassword(''); }}>Cancel</button>
                <button className="btn-danger" onClick={handleDeleteAccount} disabled={deleting || !deletePassword}>
                  {deleting ? <span className="spinner" /> : 'Delete my account'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Change password modal */}
        {showChangePassword && (() => {
          const newPwChecks = pwStrength(newPw);
          const allMet      = newPwChecks.every(c => c.met);
          const matchOk     = confirmNewPw.length > 0 && confirmNewPw === newPw;
          const matchBad    = confirmNewPw.length > 0 && confirmNewPw !== newPw;
          return (
            <div className="modal-overlay" onClick={e => e.target === e.currentTarget && (setShowChangePassword(false), setCurrentPw(''), setNewPw(''), setConfirmNewPw(''))}>
              <div className="modal" style={{ maxWidth: 440 }}>
                <div className="modal-title">Change password</div>

                <div className="form-group">
                  <label className="form-label">Current password</label>
                  <div className="pw-wrap">
                    <input type={showCurrentPw ? 'text' : 'password'} value={currentPw}
                      onChange={e => setCurrentPw(e.target.value)} placeholder="Your current password" autoFocus />
                    <button type="button" className="pw-eye" onClick={() => setShowCurrentPw(v => !v)} tabIndex={-1}>
                      {showCurrentPw ? <Icon.EyeOff /> : <Icon.Eye />}
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">New password</label>
                  <div className="pw-wrap">
                    <input type={showNewPw ? 'text' : 'password'} value={newPw}
                      onChange={e => setNewPw(e.target.value)} placeholder="Create a strong password" />
                    <button type="button" className="pw-eye" onClick={() => setShowNewPw(v => !v)} tabIndex={-1}>
                      {showNewPw ? <Icon.EyeOff /> : <Icon.Eye />}
                    </button>
                  </div>
                  {newPw.length > 0 && !allMet && (
                    <>
                      <div className="pw-bar-wrap" style={{ marginTop: 6 }}>
                        <div className="pw-bar" style={{ width: `${(newPwChecks.filter(c=>c.met).length/newPwChecks.length)*100}%`, background: newPwChecks.filter(c=>c.met).length <= 2 ? 'var(--destructive)' : newPwChecks.filter(c=>c.met).length <= 3 ? 'var(--accent)' : 'oklch(0.55 0.15 160)' }} />
                      </div>
                      <div className="pw-strength">
                        {newPwChecks.filter(c => !c.met).map(c => (
                          <div key={c.label} className="pw-rule unmet"><span className="pw-rule-dot" />○ {c.label}</div>
                        ))}
                      </div>
                    </>
                  )}
                  {newPw.length > 0 && allMet && (
                    <p style={{ fontSize: 12, color: 'oklch(0.38 0.1 160)', marginTop: 6 }}>✓ Strong password</p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Confirm new password</label>
                  <div className="pw-wrap">
                    <input type={showConfirmNewPw ? 'text' : 'password'} value={confirmNewPw}
                      onChange={e => setConfirmNewPw(e.target.value)} placeholder="Re-enter new password"
                      style={{ borderColor: matchBad ? 'var(--destructive)' : matchOk ? 'oklch(0.55 0.15 160)' : undefined }} />
                    <button type="button" className="pw-eye" onClick={() => setShowConfirmNewPw(v => !v)} tabIndex={-1}>
                      {showConfirmNewPw ? <Icon.EyeOff /> : <Icon.Eye />}
                    </button>
                  </div>
                  {matchOk  && <p className="confirm-match ok">✓ Passwords match</p>}
                  {matchBad && <p className="confirm-match bad">✕ Passwords do not match</p>}
                </div>

                <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                  <button className="btn-outline" onClick={() => { setShowChangePassword(false); setCurrentPw(''); setNewPw(''); setConfirmNewPw(''); }}>
                    Cancel
                  </button>
                  <button className="btn-primary" onClick={handleChangePassword}
                    disabled={changingPw || !currentPw || !allMet || !matchOk}>
                    {changingPw ? <span className="spinner" /> : 'Change password'}
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Main */}
        <main style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
          {/* Tab nav */}
          <div className="tab-nav">
            {[
              { id: 'tasks',    label: 'Tasks' },
              { id: 'shared',   label: 'Collaborations' },
              { id: 'export',   label: 'Export / Import' },
              { id: 'audit',    label: 'Activity Log' },
              ...(isAdmin ? [{ id: 'metrics', label: 'Metrics' }] : [])
            ].map(t => (
              <button key={t.id} className={`tab-btn${page === t.id ? ' active' : ''}`} onClick={() => setPage(t.id)}>{t.label}</button>
            ))}
          </div>

          {page === 'metrics' && isAdmin && <MetricsPage token={token} />}
          {page === 'audit'   && <AuditPage token={token} isAdmin={isAdmin} />}
          {page === 'export'  && <ExportImportPanel token={token} onImported={fetchTasks} />}
          {page === 'shared'  && <CollaborationsPage token={token} currentUser={currentUser}
            onEdit={t => setTaskModal(t)} onCycle={cycleStatus} onSubtaskToggle={toggleSubtask}
            onTaskSaved={fetchTasks} registerRefresh={fn => { collabRefresh.current = fn; }}
            onCreateTask={() => setShowCollabNewTask(true)} onShare={t => setShareModal(t)}
            sharedOwnTasks={sharedOwnTasks} />}

          {page === 'tasks' && <>
            {/* Title row */}
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
              <div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem' }}>Your tasks</h1>
                <p style={{ fontSize: 13, color: 'var(--muted-fg)', marginTop: 2 }}>
                  {privateTasks.length} total · {counts.todo} todo · {counts.in_progress} active · {counts.done} done
                </p>
              </div>
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => setTaskModal('new')}>
                <Icon.Plus /> New task
              </button>
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginBottom: 20 }}>
              {['all', 'todo', 'in_progress', 'done'].map(f => (
                <button key={f} className={`filter-pill${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
                  {f === 'all' ? 'All' : f === 'in_progress' ? 'In progress' : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
              {allTags.length > 0 && <>
                <div style={{ width: 1, height: 18, background: 'var(--border)', margin: '0 4px' }} />
                {allTags.map(tag => (
                  <span key={tag} className={`badge ${tagFilter === tag ? 'badge-in_progress' : 'badge-todo'}`}
                    style={{ cursor: 'pointer' }} onClick={() => setTagFilter(tagFilter === tag ? null : tag)}>
                    {tag}
                  </span>
                ))}
              </>}
            </div>

            {/* Two-column layout: task list + live feed */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24, alignItems: 'start' }}>
              {/* Task list */}
              <div>
                {loading && !tasks.length ? (
                  <p style={{ color: 'var(--muted-fg)' }}>Loading tasks…</p>
                ) : filtered.length === 0 ? (
                  <div className="empty-state">
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem' }}>{tasks.length === 0 ? 'No tasks yet' : 'No matching tasks'}</p>
                    <p style={{ marginTop: 8, fontSize: 13, color: 'var(--muted-fg)' }}>{tasks.length === 0 ? 'Create your first task above.' : 'Try a different filter.'}</p>
                  </div>
                ) : (
                  filtered.map(task => (
                    <TaskRow
                      key={task._id}
                      task={task}
                      isOwner={task.userId === currentUser?.id}
                      onCycle={cycleStatus}
                      onEdit={t => setTaskModal(t)}
                      onDelete={deleteTask}
                      onShare={t => setShareModal(t)}
                      onSubtaskToggle={toggleSubtask}
                      dragging={dragOver?._id === task._id && dragSrc?._id !== task._id}
                      onDragStart={() => setDragSrc(task)}
                      onDragOver={() => setDragOver(task)}
                      onDrop={() => handleDrop(task)}
                    />
                  ))
                )}
              </div>

              {/* Live activity sidebar */}
              <div style={{ position: 'sticky', top: 80 }}>
                <LiveActivityFeed token={token} isAdmin={isAdmin} />
              </div>
            </div>
          </>}
        </main>
      </div>
    </>
  );
}
