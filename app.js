:root {
  --rose-deep: #7A3036;
  --rose-soft: #A95C62;
  --rose-tint: #F7F1EE;
  --slate-deep: #2F4B5E;
  --slate-soft: #69899E;
  --slate-tint: #F3F6F8;
  --bg-warm: #FBF8F6;
  --surface: #FFFFFF;
  --ink: #2B221E;
  --ink-muted: #6D5E57;
  --border: #E4D7D2;

  --zone-red-bg: #FDF3F3;
  --zone-red-border: #D9A7AB;
  --zone-red-ink: #7A3036;

  --zone-yellow-bg: #FCF8EE;
  --zone-yellow-border: #DFC89A;
  --zone-yellow-ink: #7A5C22;

  --zone-green-bg: #F2F7F4;
  --zone-green-border: #A8C7B7;
  --zone-green-ink: #2E5D47;

  --radius-md: 12px;
  --radius-sm: 8px;
  --shadow-sm: 0 2px 10px rgba(43, 34, 30, 0.05);
  --shadow-lg: 0 12px 32px rgba(43, 34, 30, 0.14);
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  background-color: var(--bg-warm);
  color: var(--ink);
  font-family: -apple-system, BlinkMacSystemFont, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.9em;
  background: var(--rose-tint);
  color: var(--rose-deep);
  padding: 1px 5px;
  border-radius: 4px;
}

a {
  color: var(--slate-deep);
  text-decoration: underline;
  word-break: break-word;
}

.hidden {
  display: none !important;
}

.app-shell {
  max-width: 1120px;
  margin: 0 auto;
  padding: 18px 16px 48px;
}

/* 頂部導覽列 */
.topbar {
  background: var(--surface);
  border: 1px solid var(--border);
  border-top: 4px solid var(--rose-deep);
  border-radius: var(--radius-md);
  padding: 16px 20px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.brand-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--rose-deep);
}

.brand-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.brand-title-row h1 {
  margin: 0;
  font-size: 21px;
  line-height: 1.3;
  color: var(--ink);
}

.brand-subtitle {
  font-size: 13px;
  color: var(--ink-muted);
  margin-top: 3px;
}

.topbar-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* 狀態徽章 */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  border: 1px solid transparent;
}

.badge-live {
  background: var(--rose-tint);
  color: var(--rose-deep);
  border-color: var(--zone-red-border);
}

.badge-archive {
  background: var(--slate-tint);
  color: var(--slate-deep);
  border-color: #BFCFD9;
}

.badge-demo {
  background: var(--zone-yellow-bg);
  color: var(--zone-yellow-ink);
  border-color: var(--zone-yellow-border);
}

.badge-empty {
  background: #F4EFEC;
  color: var(--ink-muted);
  border-color: var(--border);
}

/* 按鈕 */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.08s ease;
  font-family: inherit;
}

.btn:hover:not(:disabled) {
  background: var(--rose-tint);
  border-color: var(--rose-soft);
}

.btn:active:not(:disabled) {
  transform: translateY(1px);
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.btn-sm {
  padding: 6px 11px;
  font-size: 12.5px;
}

.btn-primary {
  background: var(--rose-deep);
  border-color: var(--rose-deep);
  color: #FFFFFF;
}

.btn-primary:hover:not(:disabled) {
  background: #64252A;
  border-color: #64252A;
}

.btn-secondary {
  background: var(--slate-tint);
  border-color: #CBD8E0;
  color: var(--slate-deep);
}

.btn-secondary:hover:not(:disabled) {
  background: #E5EDF2;
  border-color: var(--slate-soft);
}

.btn-ghost {
  background: transparent;
}

/* 連線橫幅 */
.banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: var(--slate-tint);
  border: 1px solid #C6D5DE;
  border-left: 4px solid var(--slate-deep);
  border-radius: var(--radius-sm);
  padding: 12px 16px;
  margin-bottom: 14px;
  font-size: 13.5px;
}

.banner-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* 主分頁切換列 */
.tab-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--border);
  padding-bottom: 10px;
  overflow-x: auto;
}

.tab-btn {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--ink-muted);
  padding: 9px 16px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
  transition: all 0.15s ease;
}

.tab-btn:hover {
  border-color: var(--rose-soft);
  color: var(--rose-deep);
}

.tab-btn.active {
  background: var(--rose-deep);
  border-color: var(--rose-deep);
  color: #FFFFFF;
}

.tab-view {
  display: none;
}

.tab-view.active {
  display: block;
}

/* 卡片與佈局 */
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stack-sm {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 20px;
  box-shadow: var(--shadow-sm);
}

.card h2 {
  margin: 0 0 12px 0;
  font-size: 17px;
  letter-spacing: 0.02em;
  color: var(--rose-deep);
  border-bottom: 1px solid var(--border);
  padding-bottom: 8px;
}

.section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}

.section-head h2 {
  border-bottom: none;
  padding-bottom: 0;
  margin-bottom: 4px;
}

.muted {
  color: var(--ink-muted);
  font-size: 13.5px;
  margin: 0;
}

.small {
  font-size: 12.5px;
}

/* 空狀態與載入 */
.empty-card {
  text-align: center;
  padding: 36px 20px;
}

.empty-card h2 {
  border-bottom: none;
  margin-bottom: 8px;
}

.empty-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}

.spinner {
  width: 30px;
  height: 30px;
  border: 3px solid var(--border);
  border-top-color: var(--rose-deep);
  border-radius: 50%;
  margin: 0 auto 12px;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* KPI 四格卡 */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}

.kpi-tile {
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px 14px;
}

.kpi-rose {
  background: var(--rose-tint);
}

.kpi-slate {
  background: var(--slate-tint);
}

.kpi-label {
  font-size: 12px;
  color: var(--ink-muted);
  margin-bottom: 4px;
}

.kpi-value {
  font-size: 21px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 4px;
}

.kpi-rose .kpi-value {
  color: var(--rose-deep);
}

.kpi-slate .kpi-value {
  color: var(--slate-deep);
}

.kpi-sub {
  font-size: 12.5px;
  color: var(--ink);
  word-break: break-word;
}

/* 今日簡報摘要與條列 */
.summary-callout {
  background: var(--bg-warm);
  border-left: 4px solid var(--rose-soft);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  padding: 12px 14px;
  font-size: 14px;
}

.summary-list {
  margin: 8px 0 0 0;
  padding-left: 18px;
  font-size: 13.5px;
  line-height: 1.65;
  word-break: break-word;
}

.summary-list li + li {
  margin-top: 5px;
}

.cycle-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  font-size: 13px;
  color: var(--ink-muted);
}

.cycle-pill {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  background: var(--rose-tint);
  color: var(--rose-deep);
  border: 1px solid var(--zone-red-border);
}

.cycle-pill.is-alert {
  background: #FBE9EB;
  border-color: var(--rose-soft);
}

.archive-action-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px dashed var(--border);
  font-size: 12.5px;
  color: var(--ink-muted);
}

/* 口頭回報區塊 */
.oral-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.oral-block {
  background: var(--bg-warm);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
}

.oral-date {
  font-size: 13px;
  font-weight: 700;
  color: var(--slate-deep);
  margin-bottom: 6px;
}

.oral-section + .oral-section {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px dashed var(--border);
}

.oral-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--slate-tint);
  color: var(--slate-deep);
  margin-bottom: 4px;
}

.oral-text {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  word-break: break-word;
}

.oral-list {
  margin: 2px 0 0 0;
  padding-left: 18px;
  font-size: 13.5px;
  line-height: 1.6;
  word-break: break-word;
}

.oral-list li + li {
  margin-top: 4px;
}

/* 進度條 */
.progress-group {
  margin-bottom: 14px;
}

.progress-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
  font-size: 13.5px;
  margin-bottom: 6px;
}

.progress-track {
  width: 100%;
  height: 12px;
  border-radius: 999px;
  background: #EFE6E2;
  overflow: hidden;
}

.progress-track-slate {
  background: #E6ECEF;
}

.progress-fill-rose {
  height: 100%;
  background: var(--rose-soft);
  border-radius: 999px;
}

.progress-fill-slate {
  height: 100%;
  background: var(--slate-soft);
  border-radius: 999px;
}

.note-box {
  background: var(--rose-tint);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  font-size: 13px;
}

.two-col-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.clean-list {
  margin: 0;
  padding-left: 18px;
  font-size: 13.5px;
  line-height: 1.65;
  word-break: break-word;
}

.clean-list li {
  margin-bottom: 5px;
}

.clean-list li + li {
  margin-top: 6px;
}

/* 停課／取消活動：變灰＋刪除線 */
.is-cancelled,
.is-cancelled .task-title,
.is-cancelled .task-time,
.is-cancelled .task-note {
  color: var(--ink-muted) !important;
  text-decoration: line-through;
  opacity: 0.65;
}

.task-item.is-cancelled {
  background: #F4F1EF;
  border-color: var(--border);
  border-left-color: #B9ADA7;
}

.upcoming-day {
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px dashed var(--border);
}

.upcoming-day:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.upcoming-day-title {
  font-weight: 700;
  color: var(--rose-deep);
  font-size: 14px;
  margin-bottom: 4px;
}

.course-remind-box {
  background: var(--bg-warm);
  border: 1px solid var(--border);
  border-left: 4px solid var(--slate-soft);
  border-radius: var(--radius-sm);
  padding: 14px;
}

/* 表格 */
.table-wrap {
  width: 100%;
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.data-table th,
.data-table td {
  padding: 8px 10px;
  border: 1px solid var(--border);
  text-align: left;
  vertical-align: top;
}

.data-table thead th {
  background: var(--rose-tint);
  color: var(--rose-deep);
  font-weight: 700;
  white-space: nowrap;
}

.data-table.slate-head thead th {
  background: var(--slate-tint);
  color: var(--slate-deep);
}

.data-table tbody tr:nth-child(even) {
  background: var(--bg-warm);
}

/* Weekly Board 工具列與能量配額 */
.board-header-card {
  margin-bottom: 16px;
}

.board-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.week-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.week-range-label {
  font-weight: 700;
  font-size: 14.5px;
  color: var(--slate-deep);
  margin-left: 4px;
}

.quota-box {
  background: var(--bg-warm);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px 14px;
  margin-bottom: 12px;
}

.quota-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 8px;
}

.quota-total-label {
  color: var(--rose-deep);
}

.quota-bar {
  display: flex;
  width: 100%;
  height: 12px;
  border-radius: 999px;
  overflow: hidden;
  background: #ECE4E0;
  margin-bottom: 8px;
}

.quota-seg {
  height: 100%;
  transition: width 0.25s ease;
}

.seg-red { background: var(--rose-soft); }
.seg-yellow { background: #D7AF5A; }
.seg-green { background: #64997D; }

.quota-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 12.5px;
  color: var(--ink);
}

.dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  margin-right: 5px;
}

.dot-red { background: var(--rose-soft); }
.dot-yellow { background: #D7AF5A; }
.dot-green { background: #64997D; }

.quota-advice {
  margin-top: 8px;
  font-size: 12.5px;
  color: var(--ink-muted);
}

.filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pill {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--ink-muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}

.pill.active {
  background: var(--slate-deep);
  border-color: var(--slate-deep);
  color: #FFFFFF;
}

/* 7 日看板網格 */
.board-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 14px;
}

.day-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 14px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.day-card.is-selected {
  border: 2px solid var(--rose-deep);
  box-shadow: 0 4px 14px rgba(122, 48, 54, 0.12);
}

.day-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}

.day-card-title {
  font-weight: 700;
  font-size: 15px;
  color: var(--ink);
  display: flex;
  align-items: center;
  gap: 6px;
}

.day-tasks {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.day-empty {
  font-size: 12.5px;
  color: var(--ink-muted);
  padding: 10px 4px;
  text-align: center;
  border: 1px dashed var(--border);
  border-radius: var(--radius-sm);
}

.task-item {
  border: 1px solid var(--border);
  border-left: 4px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 9px 10px;
  background: var(--bg-warm);
  transition: opacity 0.15s ease;
}

.task-item.zone-red {
  background: var(--zone-red-bg);
  border-color: var(--zone-red-border);
  border-left-color: var(--rose-deep);
}

.task-item.zone-yellow {
  background: var(--zone-yellow-bg);
  border-color: var(--zone-yellow-border);
  border-left-color: #C7993A;
}

.task-item.zone-green {
  background: var(--zone-green-bg);
  border-color: var(--zone-green-border);
  border-left-color: #4D8366;
}

.task-item.is-done {
  opacity: 0.62;
}

.task-top {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.task-check {
  margin-top: 3px;
  width: 16px;
  height: 16px;
  accent-color: var(--rose-deep);
  cursor: pointer;
  flex-shrink: 0;
}

.task-main {
  flex: 1;
  min-width: 0;
}

.task-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 3px;
}

.zone-tag {
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 4px;
}

.zone-tag-red { background: #F5DCE0; color: var(--zone-red-ink); }
.zone-tag-yellow { background: #F6E9C8; color: var(--zone-yellow-ink); }
.zone-tag-green { background: #DCEEE3; color: var(--zone-green-ink); }

.task-time {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-muted);
}

.task-title {
  font-size: 13.5px;
  font-weight: 600;
  word-break: break-word;
}

.task-item.is-done .task-title {
  text-decoration: line-through;
}

.task-note {
  margin-top: 4px;
  font-size: 12px;
  color: var(--ink-muted);
  word-break: break-word;
}

.task-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.icon-btn,
.btn-text {
  border: 1px solid transparent;
  background: transparent;
  color: var(--ink-muted);
  cursor: pointer;
  padding: 3px 7px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  font-family: inherit;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.icon-btn:hover,
.btn-text:hover {
  background: rgba(43, 34, 30, 0.06);
  color: var(--ink);
}

.task-actions .icon-btn:last-child:hover,
.icon-btn[data-action="delete"]:hover,
.btn-text-danger:hover {
  background: var(--zone-red-bg);
  border-color: var(--zone-red-border);
  color: var(--rose-deep);
}

/* 番茄鐘 JSON 匯入 */
.pomo-input-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.field-label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 4px;
}

.code-textarea,
.input {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 9px 12px;
  font-size: 13.5px;
  color: var(--ink);
  background: var(--surface);
  font-family: inherit;
}

.code-textarea {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12.5px;
  line-height: 1.5;
  resize: vertical;
}

.input:focus,
.code-textarea:focus {
  outline: none;
  border-color: var(--rose-soft);
  box-shadow: 0 0 0 3px rgba(169, 92, 98, 0.14);
}

.pomo-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.btn-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.checkbox-inline {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  cursor: pointer;
}

.checkbox-inline input {
  width: 16px;
  height: 16px;
  accent-color: var(--rose-deep);
}

.pomo-preview {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px dashed var(--border);
}

.preview-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}

.preview-summary {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--slate-deep);
}

.status-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 700;
  white-space: nowrap;
}

.status-new {
  background: #E2F1E8;
  color: #265D41;
}

.status-skip {
  background: #F4EFEA;
  color: var(--ink-muted);
}

.status-overwrite {
  background: #FCEAD9;
  color: #8A4A16;
}

.alert {
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  border: 1px solid var(--border);
  margin-top: 10px;
}

.alert-success {
  background: var(--zone-green-bg);
  border-color: var(--zone-green-border);
  color: var(--zone-green-ink);
}

.alert-danger {
  background: #FDF0F1;
  border-color: var(--zone-red-border);
  color: var(--rose-deep);
}

.alert-info {
  background: var(--slate-tint);
  border-color: #C3D4DE;
  color: var(--slate-deep);
}

/* 彈窗 */
.modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(43, 34, 30, 0.45);
}

.modal-card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  background: var(--surface);
  border: 1px solid var(--border);
  border-top: 4px solid var(--rose-deep);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
}

.modal-header h3 {
  margin: 0;
  font-size: 16.5px;
  color: var(--rose-deep);
}

.icon-close {
  border: none;
  background: transparent;
  font-size: 18px;
  color: var(--ink-muted);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
}

.icon-close:hover {
  background: var(--rose-tint);
  color: var(--rose-deep);
}

.modal-body {
  padding: 16px 18px;
}

.modal-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
}

.two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.inline-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.inline-controls .input {
  flex: 1;
  min-width: 150px;
}

.archive-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  max-height: 220px;
  overflow-y: auto;
  padding: 4px 0;
}

.archive-chip {
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--bg-warm);
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}

.archive-chip:hover {
  border-color: var(--rose-soft);
  background: var(--rose-tint);
}

.archive-chip.active {
  background: var(--rose-deep);
  border-color: var(--rose-deep);
  color: #FFFFFF;
}

/* Toast */
.toast-container {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100vw - 32px);
}

.toast {
  background: var(--ink);
  color: #FFFFFF;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  box-shadow: var(--shadow-lg);
}

.toast.toast-error {
  background: var(--rose-deep);
}

/* 次要數據預設收合 (<details> / .fold-card) */
details.fold-card {
  padding: 0;
  overflow: hidden;
}

details.fold-card > summary.fold-summary {
  list-style: none;
  cursor: pointer;
  padding: 14px 18px;
  font-size: 15px;
  font-weight: 700;
  color: var(--slate-deep);
  background: var(--bg-warm);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  user-select: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

details.fold-card > summary.fold-summary::-webkit-details-marker {
  display: none;
}

details.fold-card > summary.fold-summary::after {
  content: "+";
  font-size: 16px;
  font-weight: 700;
  color: var(--ink-muted);
  line-height: 1;
}

details.fold-card[open] > summary.fold-summary {
  border-bottom: 1px solid var(--border);
  color: var(--rose-deep);
}

details.fold-card[open] > summary.fold-summary::after {
  content: "−";
  color: var(--rose-deep);
}

details.fold-card > summary.fold-summary:hover {
  background: var(--rose-tint);
  color: var(--rose-deep);
}

details.fold-card > .fold-body {
  padding: 16px 18px;
}

/* 卡片內小型折疊（如昨日日曆紀錄） */
details.sub-details {
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-warm);
  padding: 8px 12px;
}

details.sub-details > summary {
  list-style: none;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  color: var(--slate-deep);
  display: flex;
  align-items: center;
  justify-content: space-between;
  user-select: none;
}

details.sub-details > summary::-webkit-details-marker {
  display: none;
}

details.sub-details > summary::after {
  content: "+";
  font-size: 14px;
  color: var(--ink-muted);
}

details.sub-details[open] > summary::after {
  content: "−";
}

/* 過去日期預設收合 */
details.day-card.is-past {
  padding: 0;
  opacity: 0.78;
}

details.day-card.is-past[open] {
  opacity: 1;
}

details.day-card.is-past > summary.day-card-head {
  list-style: none;
  cursor: pointer;
  padding: 11px 14px;
  border-bottom: none;
  background: var(--bg-warm);
  font-size: 14px;
  color: var(--ink-muted);
  user-select: none;
}

details.day-card.is-past > summary.day-card-head::-webkit-details-marker {
  display: none;
}

details.day-card.is-past > summary.day-card-head::after {
  content: "+";
  font-size: 15px;
  font-weight: 700;
  color: var(--ink-muted);
}

details.day-card.is-past[open] > summary.day-card-head {
  border-bottom: 1px solid var(--border);
  color: var(--ink);
}

details.day-card.is-past[open] > summary.day-card-head::after {
  content: "−";
}

details.day-card.is-past > .day-card-body {
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.past-summary-meta {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-muted);
  margin-left: auto;
  margin-right: 6px;
}

@media (max-width: 760px) {
  .app-shell {
    padding: 12px 10px 40px;
  }
  .topbar {
    padding: 14px;
  }
  .card {
    padding: 15px 14px;
  }
  details.fold-card > summary.fold-summary {
    padding: 12px 14px;
  }
  details.fold-card > .fold-body {
    padding: 14px;
  }
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .two-col-cards,
  .two-col {
    grid-template-columns: 1fr;
  }
  .hide-sm {
    display: none;
  }
}
