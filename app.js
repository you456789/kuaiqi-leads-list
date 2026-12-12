/* 线索管理列表页 · 交互逻辑（纯原生 JS，无框架）
 * 状态全部收敛在 state 里：改条件 → 重算 filtered → 重新渲染。
 * 想加功能（比如排序、批量操作）就按这个模式加。
 */
"use strict";

const PAGE_SIZE = 10;

const state = {
  q: "",        // 搜索关键词
  industry: "", // 行业筛选
  region: "",   // 地区筛选
  status: "",   // 状态筛选
  page: 1,      // 当前页（从 1 开始）
};

// ---- DOM 引用 ----
const $ = (id) => document.getElementById(id);
const searchInput = $("searchInput");
const industryFilter = $("industryFilter");
const regionFilter = $("regionFilter");
const statusFilter = $("statusFilter");
const resetBtn = $("resetBtn");
const resultCount = $("resultCount");
const tableBody = $("tableBody");
const emptyState = $("emptyState");
const checkAll = $("checkAll");
const prevPage = $("prevPage");
const nextPage = $("nextPage");
const pageInfo = $("pageInfo");

// ---- 初始化下拉选项 ----
function fillOptions(select, options) {
  options.forEach((opt) => {
    const el = document.createElement("option");
    el.value = opt;
    el.textContent = opt;
    select.appendChild(el);
  });
}
fillOptions(industryFilter, INDUSTRIES);
fillOptions(regionFilter, REGIONS);
fillOptions(statusFilter, STATUSES);

// ---- 过滤 ----
function getFiltered() {
  const q = state.q.trim();
  return LEADS.filter((lead) => {
    if (state.industry && lead.industry !== state.industry) return false;
    if (state.region && lead.region !== state.region) return false;
    if (state.status && lead.status !== state.status) return false;
    if (q && !(lead.company.includes(q) || lead.contact.includes(q) || lead.phone.includes(q))) return false;
    return true;
  });
}

// ---- 渲染一行 ----
function renderRow(lead) {
  const tr = document.createElement("tr");
  const badgeClass = STATUS_BADGE[lead.status] || "badge-dead";
  tr.innerHTML =
    '<td><input type="checkbox" class="row-check" aria-label="选择该线索" /></td>' +
    '<td class="company-name">' + escapeHtml(lead.company) + "</td>" +
    "<td>" + escapeHtml(lead.industry) + "</td>" +
    "<td>" + escapeHtml(lead.region) + "</td>" +
    "<td>" + escapeHtml(lead.contact) + "</td>" +
    '<td class="dim">' + escapeHtml(lead.phone) + "</td>" +
    "<td>" + escapeHtml(lead.source) + "</td>" +
    '<td><span class="score"><span class="score-bar"><span class="score-fill" style="width:' +
    lead.score + '%"></span></span>' + lead.score + "</span></td>" +
    '<td><span class="badge ' + badgeClass + '">' + escapeHtml(lead.status) + "</span></td>" +
    "<td>" + escapeHtml(lead.owner) + "</td>" +
    '<td class="dim">' + escapeHtml(lead.updated) + "</td>";
  return tr;
}

// 简单转义：测试数据是自己写的，这里是防御性习惯，真实项目必备
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---- 渲染主流程 ----
function render() {
  const filtered = getFiltered();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;

  const start = (state.page - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(start, start + PAGE_SIZE);

  tableBody.innerHTML = "";
  pageRows.forEach((lead) => tableBody.appendChild(renderRow(lead)));

  emptyState.hidden = filtered.length > 0;
  resultCount.textContent = "共 " + filtered.length + " 条线索";
  pageInfo.textContent = "第 " + state.page + " / " + totalPages + " 页";
  prevPage.disabled = state.page <= 1;
  nextPage.disabled = state.page >= totalPages;
  checkAll.checked = false;
}

// ---- 事件：任何条件变化都回到第 1 页 ----
searchInput.addEventListener("input", (e) => { state.q = e.target.value; state.page = 1; render(); });
industryFilter.addEventListener("change", (e) => { state.industry = e.target.value; state.page = 1; render(); });
regionFilter.addEventListener("change", (e) => { state.region = e.target.value; state.page = 1; render(); });
statusFilter.addEventListener("change", (e) => { state.status = e.target.value; state.page = 1; render(); });
resetBtn.addEventListener("click", () => {
  state.q = ""; state.industry = ""; state.region = ""; state.status = ""; state.page = 1;
  searchInput.value = ""; industryFilter.value = ""; regionFilter.value = ""; statusFilter.value = "";
  render();
});
prevPage.addEventListener("click", () => { if (state.page > 1) { state.page -= 1; render(); } });
nextPage.addEventListener("click", () => { state.page += 1; render(); });
checkAll.addEventListener("change", () => {
  document.querySelectorAll(".row-check").forEach((c) => { c.checked = checkAll.checked; });
});

// ---- 首次渲染 ----
render();
