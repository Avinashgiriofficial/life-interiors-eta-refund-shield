// =========================================================
// Life Interiors — Predictive ETA & 90-Day Refund Shield
// =========================================================

const DEFAULT_ORDERS = [
  {
    orderId: 'LI-88412',
    customer: 'Rohan (NSW)',
    sku: 'Atelier Boucle Lounge Chair — Oatmeal',
    carrierLane: 'Designer Transport',
    orderDate: '2026-08-15',
    promisedEta: '2026-10-20',
    forecastEta: '2027-01-22',
    warehouseStatus: 'Vessel Delayed (Port Botany)',
    daysToRefundCliff: 8,
    slippageDays: 94,
    billingPostcode: '2040',
    shippingPostcode: '2040',
    addressMatch: true,
    riskTier: 'P1 Critical',
    evidenceNote: 'Oct 2026 ProductReview signal: Aug 15 order promised mid-to-late Oct pushed past Jan 15, 2027 with no confirmed date.'
  },
  {
    orderId: 'LI-88439',
    customer: 'Claire M. (Melbourne VIC)',
    sku: 'Linen Cushion Cover Set (2-Pack Sage)',
    carrierLane: 'Australia Post',
    orderDate: '2026-10-02',
    promisedEta: '2026-10-28',
    forecastEta: '2026-12-22',
    warehouseStatus: 'Supplier Backorder Clearing',
    daysToRefundCliff: 11,
    slippageDays: 55,
    billingPostcode: '3000',
    shippingPostcode: '3000',
    addressMatch: true,
    riskTier: 'P1 Critical',
    evidenceNote: 'Dec 2026 ProductReview signal (5 days ago): cushion cover ordered 2+ months earlier suffered repeated delays & refund refusal.'
  },
  {
    orderId: 'LI-88104',
    customer: 'Marcus T. (Brisbane QLD)',
    sku: 'Nordic Cloud Queen Mattress',
    carrierLane: 'Designer Transport',
    orderDate: '2026-07-14',
    promisedEta: '2026-09-30',
    forecastEta: '2026-12-19',
    warehouseStatus: 'Warehouse Received — Unshipped (14d)',
    daysToRefundCliff: 5,
    slippageDays: 80,
    billingPostcode: '4000',
    shippingPostcode: '4000',
    addressMatch: true,
    riskTier: 'P1 Critical',
    evidenceNote: '2026 review pattern: July mattress reached warehouse without expedited dispatch booking.'
  },
  {
    orderId: 'LI-88501',
    customer: 'Hannah W. (Paddington NSW)',
    sku: 'Sienna Oak King Bed-Head',
    carrierLane: 'Designer Transport',
    orderDate: '2026-07-10',
    promisedEta: '2026-10-02',
    forecastEta: '2026-12-28',
    warehouseStatus: 'In Transit — Customs Hold',
    daysToRefundCliff: 4,
    slippageDays: 87,
    billingPostcode: '2021',
    shippingPostcode: '2021',
    addressMatch: true,
    riskTier: 'P1 Critical',
    evidenceNote: '2026 review pattern: 12-week bed-head lead time stretched past 5 months.'
  },
  {
    orderId: 'LI-88618',
    customer: 'Daniel K. (Adelaide SA)',
    sku: 'Terracotta Ceramic Side Table',
    carrierLane: 'Australia Post',
    orderDate: '2026-11-18',
    promisedEta: '2026-12-16',
    forecastEta: '2026-12-18',
    warehouseStatus: 'Ready for Label Print',
    daysToRefundCliff: 62,
    slippageDays: 2,
    billingPostcode: '5000 (Office)',
    shippingPostcode: '5061 (Residence)',
    addressMatch: false,
    riskTier: 'P1 Critical',
    evidenceNote: 'Address Mismatch Guard: Billing postcode 5000 differs from Shipping postcode 5061 — prevents billing-address misdelivery.'
  },
  {
    orderId: 'LI-88644',
    customer: 'Sophie L. (Surry Hills NSW)',
    sku: 'Kyoto Timber Dining Table 220cm',
    carrierLane: 'Designer Transport',
    orderDate: '2026-09-25',
    promisedEta: '2026-11-28',
    forecastEta: '2026-12-29',
    warehouseStatus: 'Container Discharged — Sydney',
    daysToRefundCliff: 34,
    slippageDays: 31,
    billingPostcode: '2010',
    shippingPostcode: '2010',
    addressMatch: true,
    riskTier: 'P2 Elevated',
    evidenceNote: 'Container slipped 31 days; proactive partial-dispatch & delivery window SMS prevents WISMO inquiry.'
  },
  {
    orderId: 'LI-88672',
    customer: 'Liam B. (Perth WA)',
    sku: 'Woven Jute Floor Rug 240x340',
    carrierLane: 'Designer Transport',
    orderDate: '2026-10-18',
    promisedEta: '2026-12-01',
    forecastEta: '2026-12-24',
    warehouseStatus: 'Warehouse Staged — Awaiting Linehaul',
    daysToRefundCliff: 42,
    slippageDays: 23,
    billingPostcode: '6000',
    shippingPostcode: '6008',
    addressMatch: false,
    riskTier: 'P1 Critical',
    evidenceNote: 'Combined 23-day slippage + billing (6000) vs. shipping (6008) postcode discrepancy caught pre-consignment.'
  },
  {
    orderId: 'LI-88705',
    customer: 'Emma R. (Manly NSW)',
    sku: 'Rattan Pendant Shade (Natural)',
    carrierLane: 'Australia Post',
    orderDate: '2026-11-12',
    promisedEta: '2026-12-02',
    forecastEta: '2026-12-21',
    warehouseStatus: 'Warehouse Received Today',
    daysToRefundCliff: 51,
    slippageDays: 19,
    billingPostcode: '2095',
    shippingPostcode: '2095',
    addressMatch: true,
    riskTier: 'P2 Elevated',
    evidenceNote: '19-day supplier delay; ready for Australia Post eParcel manifest tonight.'
  },
  {
    orderId: 'LI-88731',
    customer: 'Olivia P. (Fitzroy VIC)',
    sku: 'Travertine Coffee Table',
    carrierLane: 'Designer Transport',
    orderDate: '2026-11-28',
    promisedEta: '2026-12-22',
    forecastEta: '2026-12-23',
    warehouseStatus: 'Booked — Designer Transport',
    daysToRefundCliff: 74,
    slippageDays: 1,
    billingPostcode: '3065',
    shippingPostcode: '3065',
    addressMatch: true,
    riskTier: 'On Track',
    evidenceNote: 'Within SLA tolerance; automated carrier tracking milestone sent.'
  },
  {
    orderId: 'LI-88759',
    customer: 'Noah G. (Byron Bay NSW)',
    sku: 'Coastal Linen Throw (Olive)',
    carrierLane: 'Australia Post',
    orderDate: '2026-12-04',
    promisedEta: '2026-12-18',
    forecastEta: '2026-12-18',
    warehouseStatus: 'Dispatched — In AusPost Network',
    daysToRefundCliff: 81,
    slippageDays: 0,
    billingPostcode: '2481',
    shippingPostcode: '2481',
    addressMatch: true,
    riskTier: 'On Track',
    evidenceNote: 'On-time parcel dispatch; zero intervention required.'
  }
];

const SCENARIOS = {
  rohan: {
    orderId: 'LI-88412',
    customer: 'Rohan (NSW)',
    sku: 'Atelier Boucle Lounge Chair (Oatmeal)',
    carrier: 'Designer Transport',
    slippage: 94,
    cliff: 8,
    addressStatus: 'Matched',
    strategy: 'proactive_eta',
    notes: 'Ordered Aug 15, 2026 (promised mid-to-late Oct). Vessel delayed into Port Botany; updated delivery pushed past Jan 15, 2027.'
  },
  cushion: {
    orderId: 'LI-88439',
    customer: 'Claire M. (Melbourne VIC)',
    sku: 'Linen Cushion Cover Set (2-Pack Sage)',
    carrier: 'Australia Post',
    slippage: 55,
    cliff: 11,
    addressStatus: 'Matched',
    strategy: 'partial_dispatch',
    notes: 'Dec 2026 order delayed 2+ months with repeated ETA shifts. Only 11 days remain before the 90-day full-refund eligibility cliff.'
  },
  mattress: {
    orderId: 'LI-88104',
    customer: 'Marcus T. (Brisbane QLD)',
    sku: 'Nordic Cloud Queen Mattress',
    carrier: 'Designer Transport',
    slippage: 80,
    cliff: 5,
    addressStatus: 'Matched',
    strategy: 'expedite',
    notes: 'July mattress order arrived at Sydney warehouse 14 days ago without expedited dispatch booking. Customer approaching 90-day refund cliff.'
  },
  address: {
    orderId: 'LI-88618',
    customer: 'Daniel K. (Adelaide SA)',
    sku: 'Terracotta Ceramic Side Table',
    carrier: 'Australia Post',
    slippage: 2,
    cliff: 62,
    addressStatus: 'Mismatch',
    strategy: 'address_confirm',
    notes: 'Pre-label validation detected Billing Postcode 5000 (CBD Office) != Shipping Postcode 5061 (Residence). Consignment held prior to label print.'
  }
};

const AUDIT_LOG = [
  {
    orderId: 'LI-88412',
    customer: 'Rohan (NSW)',
    actionType: 'Proactive ETA + Goodwill Offer',
    carrierLane: 'Designer Transport',
    headroom: '8 days to 90d cliff',
    status: 'Sent & Logged'
  },
  {
    orderId: 'LI-88618',
    customer: 'Daniel K. (SA)',
    actionType: 'Address Verification Hold',
    carrierLane: 'Australia Post',
    headroom: '62 days to 90d cliff',
    status: 'Label Held'
  },
  {
    orderId: 'LI-88104',
    customer: 'Marcus T. (QLD)',
    actionType: 'Warehouse Expedite Ticket',
    carrierLane: 'Designer Transport',
    headroom: '5 days to 90d cliff',
    status: 'Escalated'
  },
  {
    orderId: 'LI-88644',
    customer: 'Sophie L. (NSW)',
    actionType: 'Container Discharge SMS',
    carrierLane: 'Designer Transport',
    headroom: '34 days to 90d cliff',
    status: 'Delivered'
  }
];

let ordersData = [...DEFAULT_ORDERS];
let selectedOrderId = DEFAULT_ORDERS[0].orderId;

// =========================================================
// NAVIGATION & TAB SWITCHING
// =========================================================
function switchTab(tabKey) {
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));

  const target = document.getElementById(`tab-${tabKey}`);
  if (target) target.classList.add('active');

  const navBtn = document.querySelector(`.nav-btn[data-tab="${tabKey}"]`);
  if (navBtn) navBtn.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('[data-goto]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.goto));
});

document.querySelector('.brand')?.addEventListener('click', (e) => {
  e.preventDefault();
  switchTab('overview');
});

// =========================================================
// DASHBOARD RENDERING & FILTERING
// =========================================================
function getRiskTagClass(tier) {
  if (tier === 'P1 Critical') return 'tag-red';
  if (tier === 'P2 Elevated') return 'tag-amber';
  return 'tag-green';
}

function getFilteredOrders() {
  const carrier = document.getElementById('filter-carrier').value;
  const risk = document.getElementById('filter-risk').value;
  const query = document.getElementById('filter-search').value.trim().toLowerCase();

  return ordersData.filter((o) => {
    const matchCarrier = carrier === 'ALL' || o.carrierLane === carrier;
    const matchRisk = risk === 'ALL' || o.riskTier === risk;
    const matchQuery =
      !query ||
      o.orderId.toLowerCase().includes(query) ||
      o.customer.toLowerCase().includes(query) ||
      o.sku.toLowerCase().includes(query);
    return matchCarrier && matchRisk && matchQuery;
  });
}

function renderDashboard() {
  const filtered = getFilteredOrders();
  const total = filtered.length;
  const cliffOrders = filtered.filter((o) => o.daysToRefundCliff <= 14).length;
  const mismatchOrders = filtered.filter((o) => !o.addressMatch).length;
  const avgSlippage = total
    ? Math.round(filtered.reduce((acc, o) => acc + o.slippageDays, 0) / total)
    : 0;

  document.getElementById('kpi-total').textContent = total;
  document.getElementById('kpi-cliff').textContent = cliffOrders;
  document.getElementById('kpi-mismatch').textContent = mismatchOrders;
  document.getElementById('kpi-slippage').textContent = `${avgSlippage}d`;

  const p1Count = filtered.filter((o) => o.riskTier === 'P1 Critical').length;
  document.getElementById('p1-counter').textContent = `${p1Count} P1 Critical`;
  document.getElementById('table-count-badge').textContent = `Showing ${total} orders`;

  renderLaneBars(filtered);
  renderAlerts(filtered);
  renderOrdersTable(filtered);
}

function renderLaneBars(list) {
  const dtOrders = list.filter((o) => o.carrierLane === 'Designer Transport');
  const apOrders = list.filter((o) => o.carrierLane === 'Australia Post');
  const cliffNear = list.filter((o) => o.daysToRefundCliff <= 14);
  const mismatchList = list.filter((o) => !o.addressMatch);

  const safePct = (num) => (list.length ? Math.round((num / list.length) * 100) : 0);
  const dtDelayed = dtOrders.filter((o) => o.slippageDays > 14).length;
  const apDelayed = apOrders.filter((o) => o.slippageDays > 14).length;

  const bars = [
    {
      label: 'Designer Transport (Bulky) Delayed >14d',
      val: `${dtDelayed} / ${dtOrders.length} orders`,
      pct: dtOrders.length ? Math.round((dtDelayed / dtOrders.length) * 100) : 0,
      cls: 'fill-red'
    },
    {
      label: 'Australia Post (Parcel) Delayed >14d',
      val: `${apDelayed} / ${apOrders.length} orders`,
      pct: apOrders.length ? Math.round((apDelayed / apOrders.length) * 100) : 0,
      cls: 'fill-amber'
    },
    {
      label: 'Within 14 Days of 90-Day Refund Cliff',
      val: `${cliffNear.length} orders`,
      pct: safePct(cliffNear.length),
      cls: 'fill-blue'
    },
    {
      label: 'Address Mismatch Flagged Pre-Dispatch',
      val: `${mismatchList.length} orders`,
      pct: safePct(mismatchList.length),
      cls: 'fill-green'
    }
  ];

  const container = document.getElementById('lane-bars');
  container.innerHTML = bars
    .map(
      (b) => `
      <div>
        <div class="bar-meta">
          <span>${b.label}</span>
          <span>${b.val} (${b.pct}%)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${b.cls}" style="width: ${b.pct}%"></div>
        </div>
      </div>`
    )
    .join('');
}

function renderAlerts(list) {
  const alertsEl = document.getElementById('live-alerts');
  const critical = list.filter((o) => o.riskTier === 'P1 Critical');

  if (!critical.length) {
    alertsEl.innerHTML = '<p class="small-muted">No P1 critical alerts match the current filter.</p>';
    return;
  }

  alertsEl.innerHTML = critical
    .map(
      (o) => `
      <div class="alert-item">
        <div>
          <strong>${o.orderId} · ${o.customer}</strong>
          <p>${o.sku} — ${!o.addressMatch ? 'Billing vs. Shipping mismatch held' : `${o.daysToRefundCliff}d to 90-day refund cliff (${o.slippageDays}d slip)`}</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" onclick="inspectOrder('${o.orderId}')">Inspect</button>
      </div>`
    )
    .join('');
}

function renderOrdersTable(list) {
  const tbody = document.getElementById('orders-tbody');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="7">No orders match the active filter criteria.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map((o) => {
      const selectedCls = o.orderId === selectedOrderId ? 'selected-row' : '';
      const cliffTag =
        o.daysToRefundCliff <= 14
          ? `<span class="status-tag tag-red">${o.daysToRefundCliff}d left</span>`
          : `<span class="status-tag tag-green">${o.daysToRefundCliff}d buffer</span>`;
      const addrTag = o.addressMatch
        ? '<span class="status-tag tag-green">Verified Match</span>'
        : `<span class="status-tag tag-red">Mismatch (${o.billingPostcode} &ne; ${o.shippingPostcode})</span>`;

      return `
        <tr class="${selectedCls}" data-order-id="${o.orderId}">
          <td data-label="Order ID"><strong>${o.orderId}</strong></td>
          <td data-label="Customer & SKU"><strong>${o.customer}</strong><br><span class="small-muted">${o.sku}</span></td>
          <td data-label="Carrier Lane">${o.carrierLane}</td>
          <td data-label="Promised -> Forecast">${o.promisedEta} &rarr; <strong>${o.forecastEta}</strong><br><span class="small-muted">+${o.slippageDays}d slip</span></td>
          <td data-label="90-Day Cliff">${cliffTag}</td>
          <td data-label="Address Check">${addrTag}</td>
          <td data-label="Risk Tier"><span class="status-tag ${getRiskTagClass(o.riskTier)}">${o.riskTier}</span></td>
        </tr>`;
    })
    .join('');

  tbody.querySelectorAll('tr[data-order-id]').forEach((row) => {
    row.addEventListener('click', () => inspectOrder(row.dataset.orderId));
  });
}

window.inspectOrder = function inspectOrder(orderId) {
  selectedOrderId = orderId;
  const o = ordersData.find((item) => item.orderId === orderId);
  if (!o) return;

  renderOrdersTable(getFilteredOrders());
  const panel = document.getElementById('order-detail-panel');
  panel.classList.remove('hidden');

  document.getElementById('detail-title').textContent = `${o.orderId} — ${o.customer} (${o.sku})`;
  document.getElementById('detail-grid').innerHTML = `
    <div class="detail-item"><span>Warehouse / Vessel</span><strong>${o.warehouseStatus}</strong></div>
    <div class="detail-item"><span>Carrier Lane</span><strong>${o.carrierLane}</strong></div>
    <div class="detail-item"><span>90-Day Refund Cliff</span><strong>${o.daysToRefundCliff} days left (+${o.slippageDays}d slip)</strong></div>
    <div class="detail-item"><span>Billing vs. Shipping</span><strong>${o.addressMatch ? `Matched (${o.shippingPostcode})` : `HOLD: ${o.billingPostcode} != ${o.shippingPostcode}`}</strong></div>
  `;
  document.getElementById('detail-evidence').textContent = o.evidenceNote;

  document.getElementById('btn-send-to-copilot').onclick = () => {
    loadOrderIntoCopilot(o);
    switchTab('copilot');
  };

  document.getElementById('btn-flag-expedite').onclick = () => {
    openExpediteModal(o);
  };
};

document.getElementById('btn-close-detail').addEventListener('click', () => {
  document.getElementById('order-detail-panel').classList.add('hidden');
});

['filter-carrier', 'filter-risk'].forEach((id) => {
  document.getElementById(id).addEventListener('change', renderDashboard);
});
document.getElementById('filter-search').addEventListener('input', renderDashboard);

document.getElementById('btn-clear-filters').addEventListener('click', () => {
  document.getElementById('filter-carrier').value = 'ALL';
  document.getElementById('filter-risk').value = 'ALL';
  document.getElementById('filter-search').value = '';
  renderDashboard();
});

// =========================================================
// CSV UPLOAD & SAMPLE EXPORT
// =========================================================
document.getElementById('btn-upload-csv').addEventListener('click', () => {
  document.getElementById('csv-file-input').click();
});

document.getElementById('csv-file-input').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    const text = String(evt.target?.result || '');
    const parsed = parseOrderCsv(text);
    if (parsed.length) {
      ordersData = parsed;
      selectedOrderId = parsed[0].orderId;
      document.getElementById('csv-status-text').textContent =
        `Parsed ${parsed.length} orders from "${file.name}" — slippage & 90-day cliff scored live.`;
      renderDashboard();
      inspectOrder(selectedOrderId);
    } else {
      document.getElementById('csv-status-text').textContent =
        `Could not parse rows from "${file.name}". Ensure CSV includes orderId, customer, sku, carrierLane, slippageDays, daysToRefundCliff.`;
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

function parseOrderCsv(csvText) {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());

  return lines.slice(1).map((line, idx) => {
    const cols = line.split(',').map((c) => c.trim());
    const get = (name, fallback = '') => {
      const i = headers.indexOf(name.toLowerCase());
      return i >= 0 && cols[i] !== undefined ? cols[i] : fallback;
    };

    const slippage = parseInt(get('slippagedays', '0'), 10) || 0;
    const cliff = parseInt(get('daystorefundcliff', '45'), 10);
    const bPost = get('billingpostcode', '2000');
    const sPost = get('shippingpostcode', bPost);
    const match = bPost.split(' ')[0] === sPost.split(' ')[0];
    const riskTier =
      !match || cliff <= 14 || slippage >= 45
        ? 'P1 Critical'
        : slippage >= 15
        ? 'P2 Elevated'
        : 'On Track';

    return {
      orderId: get('orderid', `LI-CSV-${idx + 1}`),
      customer: get('customer', 'Online Customer'),
      sku: get('sku', 'Furniture Item'),
      carrierLane: get('carrierlane', 'Designer Transport'),
      orderDate: get('orderdate', '2026-10-01'),
      promisedEta: get('promisedeta', '2026-11-15'),
      forecastEta: get('forecasteta', '2026-12-28'),
      warehouseStatus: get('warehousestatus', 'Inbound CSV Record'),
      daysToRefundCliff: Number.isNaN(cliff) ? 45 : cliff,
      slippageDays: slippage,
      billingPostcode: bPost,
      shippingPostcode: sPost,
      addressMatch: match,
      riskTier,
      evidenceNote: `Uploaded via CSV: ${slippage}d slippage variance, ${cliff}d to 90-day refund cliff.`
    };
  });
}

document.getElementById('btn-download-sample').addEventListener('click', () => {
  const header = 'orderId,customer,sku,carrierLane,orderDate,promisedEta,forecastEta,warehouseStatus,daysToRefundCliff,slippageDays,billingPostcode,shippingPostcode';
  const rows = DEFAULT_ORDERS.map((o) =>
    [
      o.orderId,
      o.customer.replace(/,/g, ''),
      o.sku.replace(/,/g, ''),
      o.carrierLane,
      o.orderDate,
      o.promisedEta,
      o.forecastEta,
      o.warehouseStatus.replace(/,/g, ''),
      o.daysToRefundCliff,
      o.slippageDays,
      o.billingPostcode,
      o.shippingPostcode
    ].join(',')
  );
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'life-interiors-synthetic-orders.csv';
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('btn-reset-sample').addEventListener('click', () => {
  ordersData = [...DEFAULT_ORDERS];
  selectedOrderId = DEFAULT_ORDERS[0].orderId;
  document.getElementById('csv-status-text').textContent =
    'Loaded 10 synthetic orders (SKU, promised ETA, warehouse receipt, billing/shipping postcode, carrier lane).';
  renderDashboard();
});

// =========================================================
// GENAI OUTREACH COPILOT (TAB 4)
// =========================================================
function loadOrderIntoCopilot(o) {
  document.getElementById('cp-order-id').value = o.orderId;
  document.getElementById('cp-customer').value = o.customer;
  document.getElementById('cp-sku').value = o.sku;
  document.getElementById('cp-carrier').value = o.carrierLane;
  document.getElementById('cp-slippage').value = o.slippageDays;
  document.getElementById('cp-cliff').value = o.daysToRefundCliff;
  document.getElementById('cp-address-status').value = o.addressMatch ? 'Matched' : 'Mismatch';
  document.getElementById('cp-strategy').value = !o.addressMatch
    ? 'address_confirm'
    : o.warehouseStatus.toLowerCase().includes('received')
    ? 'expedite'
    : 'proactive_eta';
  document.getElementById('cp-notes').value = o.evidenceNote;
  generateCopilotOutput(false);
}

document.querySelectorAll('#scenario-chips .chip-btn').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#scenario-chips .chip-btn').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const sc = SCENARIOS[chip.dataset.scenario];
    if (!sc) return;

    document.getElementById('cp-order-id').value = sc.orderId;
    document.getElementById('cp-customer').value = sc.customer;
    document.getElementById('cp-sku').value = sc.sku;
    document.getElementById('cp-carrier').value = sc.carrier;
    document.getElementById('cp-slippage').value = sc.slippage;
    document.getElementById('cp-cliff').value = sc.cliff;
    document.getElementById('cp-address-status').value = sc.addressStatus;
    document.getElementById('cp-strategy').value = sc.strategy;
    document.getElementById('cp-notes').value = sc.notes;
    generateCopilotOutput(false);
  });
});

document.getElementById('copilot-form').addEventListener('submit', (e) => {
  e.preventDefault();
  generateCopilotOutput(true);
});

function generateCopilotOutput(appendLog) {
  const orderId = document.getElementById('cp-order-id').value.trim();
  const customer = document.getElementById('cp-customer').value.trim();
  const sku = document.getElementById('cp-sku').value.trim();
  const carrier = document.getElementById('cp-carrier').value;
  const slippage = parseInt(document.getElementById('cp-slippage').value, 10) || 0;
  const cliff = parseInt(document.getElementById('cp-cliff').value, 10) || 0;
  const addrStatus = document.getElementById('cp-address-status').value;
  const strategy = document.getElementById('cp-strategy').value;
  const notes = document.getElementById('cp-notes').value.trim();

  const isCritical = addrStatus === 'Mismatch' || cliff <= 14 || slippage >= 45;
  const badge = document.getElementById('cp-risk-badge');
  badge.textContent = isCritical ? 'P1 CRITICAL' : slippage >= 15 ? 'P2 ELEVATED' : 'ON TRACK';
  badge.className = `status-tag ${isCritical ? 'tag-red' : slippage >= 15 ? 'tag-amber' : 'tag-green'}`;

  document.getElementById('out-policy-state').textContent =
    addrStatus === 'Mismatch'
      ? 'Dispatch Label Held (Address Mismatch)'
      : cliff <= 14
      ? `${cliff} Days to 90-Day Refund Cliff`
      : `${cliff} Days Headroom`;

  const actionNames = {
    proactive_eta: `Proactive ETA Update (${carrier})`,
    partial_dispatch: 'Split Dispatch (AusPost + DT)',
    expedite: `Priority Expedite (${carrier})`,
    address_confirm: 'Pre-Label Address Verification'
  };
  document.getElementById('out-action-state').textContent = actionNames[strategy];

  let emailDraft = '';
  if (strategy === 'address_confirm' || addrStatus === 'Mismatch') {
    emailDraft = `Subject: Quick Address Confirmation Before We Dispatch Your Life Interiors Order (${orderId})

Hi ${customer},

Before we release your ${sku} via ${carrier}, our pre-dispatch check flagged a difference between your billing address and your shipping destination.

To make sure your order arrives at the right door without carrier redirection delays, please reply with your preferred delivery street address and postcode (or call our Lilyfield team on +61 1300 873 595).

Your consignment is staged and ready to label as soon as you confirm.

Warm regards,
Life Interiors Customer Care`;
  } else if (strategy === 'partial_dispatch') {
    emailDraft = `Subject: Priority Update on Your Life Interiors Order ${orderId} — Partial Dispatch Option

Hi ${customer},

Thank you for your patience on ${orderId} (${sku}). We want to give you complete transparency: inbound container scheduling has shifted your remaining ETA by ${slippage} days (${notes}).

Because your order is approaching our 90-day delivery window (${cliff} days remaining), we would like to offer two immediate options at no extra cost:
1. Priority Partial Dispatch: Ship available items immediately via Australia Post tracked parcel while we lock priority Designer Transport handover for the remaining piece.
2. Full Refund Flexibility: If the revised window does not suit your timeline, reply directly and we will process a fee-free resolution without friction.

Warm regards,
Life Interiors Fulfillment & Care Team`;
  } else if (strategy === 'expedite') {
    emailDraft = `Subject: Good News — ${sku} (${orderId}) Has Reached Our Warehouse & Is Being Expedited

Hi ${customer},

Your ${sku} has officially cleared inbound receiving at our Sydney warehouse. Given the ${slippage}-day delay from the original promised window, we have moved your consignment to the top of our ${carrier} priority dispatch manifest.

You will receive your live ${carrier} tracking link within 24 business hours. Thank you for bearing with us—we appreciate your support of Life Interiors.

Warm regards,
Life Interiors Fulfillment & Care Team`;
  } else {
    emailDraft = `Subject: Transparent Delivery Update & Priority Care for Order ${orderId}

Hi ${customer},

We are writing proactively regarding your ${sku} (${orderId}) before you need to chase an update. Inbound port/supplier delays have pushed your original ETA by ${slippage} days (${notes}).

We are actively monitoring your order ahead of our 90-day policy milestone (${cliff} days remaining) and have flagged ${orderId} for priority ${carrier} booking the moment it clears warehouse receiving. If you prefer an alternative in-stock piece or wish to discuss cancellation options, simply reply to this email or call +61 1300 873 595.

Warm regards,
Life Interiors Customer Care`;
  }

  const ticketText = `[EXPEDITE / EXCEPTION TICKET #${orderId}]
OWNER: Fulfillment Logistics Specialist (Lilyfield, NSW)
PRIORITY: ${isCritical ? 'P1-URGENT' : 'P2-ELEVATED'}
CARRIER LANE: ${carrier}
ADDRESS CHECK: ${addrStatus === 'Mismatch' ? 'HOLD LABEL — Verify Billing vs. Shipping Postcode' : 'Verified Match'}
90-DAY CLIFF HEADROOM: ${cliff} days remaining (Slippage: +${slippage}d)
NEXT ACTION: ${actionNames[strategy]} — Sync tracking & notify Basil Karam digest if unresolved >24h.`;

  document.getElementById('out-email-body').textContent = emailDraft;
  document.getElementById('out-ticket-body').textContent = ticketText;

  if (appendLog) {
    AUDIT_LOG.unshift({
      orderId,
      customer,
      actionType: actionNames[strategy],
      carrierLane: carrier,
      headroom: `${cliff}d to 90d cliff`,
      status: addrStatus === 'Mismatch' ? 'Label Held' : 'Draft Ready'
    });
    renderAuditLog();
  }
}

function renderAuditLog() {
  document.getElementById('audit-count-label').textContent = `${AUDIT_LOG.length} logged actions`;
  document.getElementById('audit-tbody').innerHTML = AUDIT_LOG.map(
    (item) => `
      <tr>
        <td data-label="Order ID"><strong>${item.orderId}</strong></td>
        <td data-label="Customer">${item.customer}</td>
        <td data-label="Action Type">${item.actionType}</td>
        <td data-label="Carrier Lane">${item.carrierLane}</td>
        <td data-label="Policy Headroom">${item.headroom}</td>
        <td data-label="Status"><span class="status-tag tag-blue">${item.status}</span></td>
      </tr>`
  ).join('');
}

// Copy buttons
function bindCopy(btnId, sourceId, label) {
  document.getElementById(btnId).addEventListener('click', () => {
    const text = document.getElementById(sourceId).textContent;
    navigator.clipboard?.writeText(text);
    const btn = document.getElementById(btnId);
    const orig = btn.textContent;
    btn.textContent = `Copied ${label}!`;
    setTimeout(() => (btn.textContent = orig), 1600);
  });
}
bindCopy('btn-copy-email', 'out-email-body', 'Email');
bindCopy('btn-copy-ticket', 'out-ticket-body', 'Ticket');

// =========================================================
// EXPEDITE MODAL
// =========================================================
function openExpediteModal(o) {
  const modal = document.getElementById('expedite-modal');
  document.getElementById('modal-body-content').innerHTML = `
    <p><strong>${o.orderId}</strong> (${o.customer} — ${o.sku}) has been queued for immediate action by the <strong>Fulfillment Logistics Specialist</strong>.</p>
    <ul>
      <li><strong>Carrier Lane:</strong> ${o.carrierLane}</li>
      <li><strong>Address Gate:</strong> ${o.addressMatch ? 'Passed' : 'HOLD — Billing vs. Shipping mismatch'}</li>
      <li><strong>90-Day Refund Cliff:</strong> ${o.daysToRefundCliff} days remaining (+${o.slippageDays}d slippage)</li>
    </ul>
    <p class="small-muted">Digest notification prepared for Co-Founders Basil &amp; Geoff Karam.</p>
  `;
  modal.classList.remove('hidden');
}

document.getElementById('btn-close-modal').addEventListener('click', () => {
  document.getElementById('expedite-modal').classList.add('hidden');
});

document.getElementById('expedite-modal').addEventListener('click', (e) => {
  if (e.target.id === 'expedite-modal') {
    e.target.classList.add('hidden');
  }
});

// Initialize
renderDashboard();
renderAuditLog();
generateCopilotOutput(false);
