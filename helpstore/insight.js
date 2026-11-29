/* 동곤 헬프스토어 PRO — 무료 인사이트(위너·유입·지역) · 리스팅 100점 · 리뷰 게이트
   계산은 전부 이 브라우저에서 한다. 스냅샷은 data/insight_snapshot.js(window.HS_INSIGHT)에서 읽는다. */
(function () {
  "use strict";
  const HS = window.HS;
  if (!HS) return;
  const { $, $$, esc, won, toast, num, numOrNull } = HS;
  const INS = window.HS_INSIGHT || null;
  const REVIEW_COST = 2420;            // 리뷰 이벤트 1건: 2,200원 + VAT
  const PROMO_WARN = 15;               // 10% 특가 후 마진율 기준

  const fmt = (n) => (n === null || n === undefined || !isFinite(n)) ? "—" : Math.round(n).toLocaleString("ko-KR");
  const pctf = (n, d) => (n === null || n === undefined || !isFinite(n)) ? "—" : n.toFixed(d === undefined ? 1 : d) + "%";
  const intOf = (el, def) => {
    const v = parseInt(String(el.value).replace(/[^0-9\-]/g, ""), 10);
    return isFinite(v) ? v : (def || 0);
  };

  /* ══════════════════════════════════════════
     1. 실측 스냅샷
     ══════════════════════════════════════════ */
  function statusPill(it) {
    if (it.sold_out === null || it.sold_out === undefined) return '<span class="pill-mini gray">미확인</span>';
    return it.sold_out ? '<span class="pill-mini bad">품절</span>' : '<span class="pill-mini ok">판매중</span>';
  }

  function inspectCell(it) {
    const tc = it.title_check;
    if (!tc) return '<span class="pill-mini gray">검사 안 함</span>';
    const warnN = tc.warnings + (tc.extra_warnings || []).length;
    if (tc.errors > 0) return '<span class="pill-mini bad">오류 ' + tc.errors + '</span>';
    if (warnN > 0) return '<span class="pill-mini warn">주의 ' + warnN + '</span>';
    return '<span class="pill-mini ok">이상 없음</span>';
  }

  function renderSnapshot() {
    const body = $("#inSnapBody");
    if (!body) return;
    if (!INS || !INS.items) {
      body.innerHTML = '<tr><td colspan="8" class="note">스냅샷 파일을 불러오지 못했습니다. data/insight_snapshot.js 가 같은 폴더에 있는지 확인하세요.</td></tr>';
      return;
    }
    const items = INS.items;
    const liveN = items.filter((i) => i.verified_live).length;
    const reviews = items.reduce((a, i) => a + (i.reviews || 0), 0);
    const contribs = items.map((i) => (i.margin || {}).contribution).filter((v) => v !== undefined);
    const avg = contribs.length ? contribs.reduce((a, b) => a + b, 0) / contribs.length : null;
    const promos = items.filter((i) => (i.promo10 || {}).warn);

    $("#inStamp").textContent = "기준 " + (INS.generated_label || "—");
    $("#inKpiLive").textContent = liveN + "/" + items.length + "종";
    $("#inKpiReviews").textContent = reviews + "건";
    $("#inKpiContrib").textContent = won(avg);
    $("#inKpiPromo").textContent = promos.length + "종";
    $("#inKpiPromo").className = promos.length ? "warn" : "ok";

    body.innerHTML = items.map((it) => {
      const p = it.price || {};
      const m = it.margin || {};
      const pr = it.promo10 || {};
      const coupon = p.coupon ? "쿠폰 −" + fmt(p.coupon) + " · 정가 " + fmt(p.list) : (p.base ? "정가 " + fmt(p.list) : "확인 불가");
      const nameTip = esc(it.title || "") + (it.product_id_note ? " / " + esc(it.product_id_note) : "");
      const promoCell = pr.rate === undefined
        ? '<span class="num">—</span>'
        : '<span class="pill-mini ' + (pr.warn ? "warn" : "ok") + '">' + pctf(pr.rate) + '</span>';
      return '<tr>' +
        '<td><b>' + esc(it.sku) + '</b><br><span class="small">' + esc(it.product_id) + '</span></td>' +
        '<td title="' + nameTip + '">' + esc(it.title || "—") + '<br><span class="small">' + (it.title_length || 0) + '자 · ' + (it.verified_live ? "페이지 확인" : "미확인") + '</span></td>' +
        '<td class="num">' + (p.final ? '<b>' + fmt(p.final) + '원</b>' : '—') + '<br><span class="small">' + esc(coupon) + '</span></td>' +
        '<td class="num">' + (it.reviews === null || it.reviews === undefined ? '—' : fmt(it.reviews) + '건') + '</td>' +
        '<td>' + statusPill(it) + '</td>' +
        '<td class="num">' + (m.contribution !== undefined ? '<b>' + fmt(m.contribution) + '원</b><br><span class="small">' + pctf(m.rate) + ' · BEP ROAS ' + pctf(m.bep_roas, 0) + '</span>' : '—') + '</td>' +
        '<td class="num">' + promoCell + (pr.price ? '<br><span class="small">' + fmt(pr.price) + '원</span>' : '') + '</td>' +
        '<td>' + inspectCell(it) + '</td>' +
        '</tr>';
    }).join("");

    // 표시광고·상품명 경고 모아 보기
    const warns = [];
    items.forEach((it) => {
      const tc = it.title_check;
      if (!tc) return;
      (tc.issues || []).forEach((i) => warns.push(it.sku + " · " + i.area + " — " + i.message));
      (tc.extra_warnings || []).forEach((w) => warns.push(it.sku + " · " + w));
    });
    const box = $("#inWarnBox");
    if (warns.length) {
      box.hidden = false;
      box.innerHTML = "<b>상품명에서 손볼 것 " + warns.length + "건</b><br>" +
        warns.map(esc).join("<br>");
    } else {
      box.hidden = true;
    }

    const src = INS.source || {};
    $("#inSource").innerHTML = "수집: " + esc(src.method || "—") + " · " + esc(src.verified_live || "") +
      " · 금액은 쿠폰 적용 후 실결제가, 공헌이익은 원가·수수료(" + esc((INS.fee || {}).label || "") + ")만 뺀 값입니다(광고비·반품 미포함). " +
      "직접 요청은 " + esc(src.direct_http || "");

    const wing = $("#inWingBody");
    if (wing) {
      wing.innerHTML = (INS.wing_only || []).map((w) =>
        '<tr><td><b>' + esc(w.label) + '</b></td><td class="note" style="color:var(--muted)">' + esc(w.why) + '</td></tr>'
      ).join("") || '<tr><td colspan="2" class="note">없음</td></tr>';
    }
    const how = $("#inHowList");
    if (how) {
      how.innerHTML = (INS.how_to_read || []).map((t) => '<li>' + esc(t) + '</li>').join("");
    }
    renderReviewSkus();
  }

  /* ══════════════════════════════════════════
     2. 채널별 외부 유입 손익
     ══════════════════════════════════════════ */
  const CHANNELS = [
    { id: "thread", name: "스레드", fee: 0, note: "직접 거래" },
    { id: "danggeun", name: "당근", fee: 3.3, note: "비즈프로필" },
    { id: "toss", name: "토스쇼핑", fee: 1.76, note: "" },
    { id: "smart", name: "스마트스토어", fee: 6.63, note: "" },
    { id: "coupang", name: "쿠팡 (참고)", fee: 11.66, note: "외부 유입 아님" }
  ];

  function buildChannelRows() {
    const body = $("#inChBody");
    if (!body) return;
    body.innerHTML = CHANNELS.map((c) =>
      '<tr>' +
      '<td><b>' + esc(c.name) + '</b>' + (c.note ? '<br><span class="small">' + esc(c.note) + '</span>' : '') + '</td>' +
      '<td class="num"><input class="inp" data-ch="ord" data-id="' + c.id + '" id="chOrd_' + c.id + '" type="number" min="0" step="1" value="0" style="width:62px;text-align:right"></td>' +
      '<td class="num"><input class="inp" data-ch="ad" data-id="' + c.id + '" id="chAd_' + c.id + '" type="number" min="0" step="1000" value="0" style="width:78px;text-align:right"></td>' +
      '<td class="num"><input class="inp" data-ch="fee" data-id="' + c.id + '" id="chFee_' + c.id + '" type="number" min="0" max="30" step="0.01" value="' + c.fee + '" style="width:54px;text-align:right"></td>' +
      '<td class="num" id="chRev_' + c.id + '">—</td>' +
      '<td class="num" id="chCon_' + c.id + '">—</td>' +
      '<td class="num" id="chPer_' + c.id + '">—</td>' +
      '<td class="num" id="chShare_' + c.id + '">—</td>' +
      '</tr>'
    ).join("") +
      '<tr class="total"><td>합계</td><td class="num" id="chTOrd">0</td><td class="num" id="chTAd">0원</td><td class="num">—</td>' +
      '<td class="num" id="chTRev">0원</td><td class="num" id="chTCon">0원</td><td class="num">—</td><td class="num">100%</td></tr>';

    $$("[data-ch]", body).forEach((el) => el.addEventListener("input", renderChannels));
    renderChannels();
  }

  function renderChannels() {
    const price = num("inPrice"), supply = num("inSupply"), ship = num("inShip");
    const rows = CHANNELS.map((c) => {
      const ord = num("chOrd_" + c.id), ad = num("chAd_" + c.id), feeRate = num("chFee_" + c.id);
      const rev = price * ord;
      const fee = rev * feeRate / 100;
      const contrib = rev - supply * ord - fee - ad - ship * ord;
      return { c, ord, ad, feeRate, rev, contrib, per: ord > 0 ? contrib / ord : 0, cpa: ord > 0 ? ad / ord : 0 };
    });
    const active = rows.filter((r) => r.ord > 0);
    const totalCon = active.reduce((a, r) => a + r.contrib, 0);

    rows.forEach((r) => {
      $("#chRev_" + r.c.id).textContent = r.ord > 0 ? fmt(r.rev) + "원" : "—";
      $("#chCon_" + r.c.id).innerHTML = r.ord > 0
        ? '<b style="color:' + (r.contrib >= 0 ? "var(--ok)" : "var(--bad)") + '">' + fmt(r.contrib) + '원</b>' +
          (r.cpa > 0 ? '<br><span class="small">CPA ' + fmt(r.cpa) + '원</span>' : '')
        : "—";
      $("#chPer_" + r.c.id).textContent = r.ord > 0 ? fmt(r.per) + "원" : "—";
      $("#chShare_" + r.c.id).innerHTML = (r.ord > 0 && totalCon !== 0)
        ? fmt(r.contrib / totalCon * 100) + "%"
        : (r.ord > 0 ? "—" : "");
    });

    $("#chTOrd").textContent = active.reduce((a, r) => a + r.ord, 0) + "건";
    $("#chTAd").textContent = fmt(rows.reduce((a, r) => a + r.ad, 0)) + "원";
    $("#chTRev").textContent = fmt(active.reduce((a, r) => a + r.rev, 0)) + "원";
    $("#chTCon").innerHTML = '<b>' + fmt(totalCon) + '원</b>';

    const note = $("#inChNote");
    if (!active.length) {
      note.className = "callout info";
      note.textContent = "주문 수를 넣으면 채널별 공헌이익이 계산됩니다. 주문이 0인 채널은 계산에서 빠집니다.";
      return;
    }
    const best = active.slice().sort((a, b) => b.contrib - a.contrib)[0];
    const risky = active.filter((r) => r.ad > 0 && r.cpa > r.per);
    const parts = [];
    parts.push("가장 많이 남는 채널: <b>" + esc(best.c.name) + "</b> (기여이익 " + fmt(best.contrib) + "원, 주문당 " + fmt(best.per) + "원)");
    if (risky.length) {
      parts.push("광고 CPA가 주문당 기여이익을 넘는 채널: <b>" + risky.map((r) => esc(r.c.name) + " (CPA " + fmt(r.cpa) + " > " + fmt(r.per) + ")").join(", ") + "</b> — 광고를 줄이거나 판매가를 올려야 합니다.");
      note.className = "callout warn";
    } else {
      note.className = "callout ok";
    }
    parts.push("합계 기여이익 " + fmt(totalCon) + "원 · 채널 비중은 기여이익 기준입니다.");
    note.innerHTML = parts.join("<br>");
  }

  /* ══════════════════════════════════════════
     3. 주문 지역 집중도
     ══════════════════════════════════════════ */
  const SIDO_MAP = {
    "서울": "서울", "서울특별시": "서울", "서울시": "서울",
    "부산": "부산", "부산광역시": "부산",
    "대구": "대구", "대구광역시": "대구",
    "인천": "인천", "인천광역시": "인천",
    "광주": "광주", "광주광역시": "광주",
    "대전": "대전", "대전광역시": "대전",
    "울산": "울산", "울산광역시": "울산",
    "세종": "세종", "세종시": "세종", "세종특별자치시": "세종",
    "경기": "경기", "경기도": "경기",
    "강원": "강원", "강원도": "강원", "강원특별자치도": "강원",
    "충북": "충북", "충청북도": "충북",
    "충남": "충남", "충청남도": "충남",
    "전북": "전북", "전라북도": "전북", "전북특별자치도": "전북",
    "전남": "전남", "전라남도": "전남",
    "경북": "경북", "경상북도": "경북",
    "경남": "경남", "경상남도": "경남",
    "제주": "제주", "제주도": "제주", "제주특별자치도": "제주"
  };
  const SIDO_KEYS = Object.keys(SIDO_MAP).sort((a, b) => b.length - a.length);

  function splitCsvLine(line, d) {
    const out = []; let cur = ""; let q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q;
      } else if (ch === d && !q) { out.push(cur.trim()); cur = ""; }
      else cur += ch;
    }
    out.push(cur.trim());
    return out;
  }
  function detectDelim(line) {
    let best = ",", bestN = -1;
    [",", "\t", "|", ";"].forEach((d) => {
      const n = line.split(d).length;
      if (n > bestN) { bestN = n; best = d; }
    });
    return bestN >= 2 ? best : ",";
  }
  const normKey = (s) => String(s || "").replace(/\s/g, "").replace(/[()]/g, "").toLowerCase();
  function findCol(head, names) {
    for (let i = 0; i < head.length; i++) {
      const h = normKey(head[i]);
      for (const n of names) if (h.indexOf(normKey(n)) >= 0) return i;
    }
    return -1;
  }
  function parseRegion(addr) {
    const tokens = String(addr).replace(/[(),]/g, " ").split(/\s+/).filter(Boolean);
    if (!tokens.length) return null;
    let sido = null; let sIdx = -1;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (SIDO_MAP[t]) { sido = SIDO_MAP[t]; sIdx = i; break; }
      const hit = SIDO_KEYS.find((k) => k.length >= 2 && t.indexOf(k) === 0 && t.length - k.length <= 2);
      if (hit) { sido = SIDO_MAP[hit]; sIdx = i; break; }
    }
    if (!sido) return null;
    let sigungu = "";
    for (let i = sIdx + 1; i < Math.min(tokens.length, sIdx + 3); i++) {
      const t = tokens[i];
      if (/(시|군|구)$/.test(t) && !/(도|읍|면|동|로|길)$/.test(t)) { sigungu = t; break; }
    }
    if (!sigungu) sigungu = sido;
    return { sido, sigungu };
  }

  function runRegion() {
    const raw = ($("#inOrders") || {}).value || "";
    const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const status = $("#inOrdersStatus");
    if (!lines.length) {
      status.textContent = "주문 목록을 붙여넣으세요. 주소 열만 있으면 됩니다.";
      $("#inSidoBody").innerHTML = '<tr><td colspan="5" class="note">집계 전입니다.</td></tr>';
      $("#inSigunguBody").innerHTML = '<tr><td colspan="4" class="note">집계 전입니다.</td></tr>';
      return;
    }
    const d = detectDelim(lines[0]);
    let head = splitCsvLine(lines[0], d);
    let start = 0;
    const looksHead = head.some((h) => /주소|배송지|수령|수량|금액|주문|결제/.test(h));
    let addrIdx = 0, qtyIdx = -1, amtIdx = -1;
    if (looksHead) {
      addrIdx = findCol(head, ["주소", "배송지", "수령지", "도로명", "주소지"]);
      if (addrIdx < 0) addrIdx = 0;
      qtyIdx = findCol(head, ["수량", "개수"]);
      amtIdx = findCol(head, ["금액", "결제", "판매가", "매출"]);
      start = 1;
    }
    const sidoAgg = {}, sggAgg = {};
    let ok = 0, bad = 0, qtySum = 0, amtSum = 0;
    for (let i = start; i < lines.length; i++) {
      const cells = splitCsvLine(lines[i], d);
      const addr = cells[addrIdx] || cells[0] || "";
      const reg = parseRegion(addr);
      if (!reg) { bad++; continue; }
      const qty = qtyIdx >= 0 ? (parseInt(String(cells[qtyIdx] || "1").replace(/[^0-9]/g, ""), 10) || 1) : 1;
      const amt = amtIdx >= 0 ? (parseInt(String(cells[amtIdx] || "0").replace(/[^0-9]/g, ""), 10) || 0) : 0;
      ok++; qtySum += qty; amtSum += amt;
      if (!sidoAgg[reg.sido]) sidoAgg[reg.sido] = { orders: 0, qty: 0, amt: 0 };
      sidoAgg[reg.sido].orders++; sidoAgg[reg.sido].qty += qty; sidoAgg[reg.sido].amt += amt;
      const key = reg.sigungu === reg.sido ? reg.sido : reg.sido + " " + reg.sigungu;
      if (!sggAgg[key]) sggAgg[key] = { orders: 0, amt: 0 };
      sggAgg[key].orders++; sggAgg[key].amt += amt;
    }

    const sidoArr = Object.keys(sidoAgg).map((k) => Object.assign({ name: k }, sidoAgg[k])).sort((a, b) => b.orders - a.orders || b.amt - a.amt);
    $("#inSidoBody").innerHTML = sidoArr.length ? sidoArr.map((r) =>
      '<tr><td>' + esc(r.name) + '</td><td class="num">' + r.orders + '</td><td class="num">' + r.qty + '</td>' +
      '<td class="num">' + (r.amt ? fmt(r.amt) + "원" : "—") + '</td>' +
      '<td class="num">' + (ok ? fmt(r.orders / ok * 100) + "%" : "—") + '</td></tr>'
    ).join("") : '<tr><td colspan="5" class="note">주소에서 시·도를 읽지 못했습니다.</td></tr>';

    const sggArr = Object.keys(sggAgg).map((k) => Object.assign({ name: k }, sggAgg[k])).sort((a, b) => b.orders - a.orders || b.amt - a.amt);
    $("#inSigunguBody").innerHTML = sggArr.length ? sggArr.slice(0, 12).map((r) =>
      '<tr><td>' + esc(r.name) + '</td><td class="num">' + r.orders + '</td>' +
      '<td class="num">' + (r.amt ? fmt(r.amt) + "원" : "—") + '</td>' +
      '<td class="num">' + (ok ? fmt(r.orders / ok * 100) + "%" : "—") + '</td></tr>'
    ).join("") : '<tr><td colspan="4" class="note">—</td></tr>';

    const top3 = sidoArr.slice(0, 3);
    const top3Share = ok ? top3.reduce((a, r) => a + r.orders, 0) / ok * 100 : 0;
    const names = top3.map((r) => r.name + " " + fmt(r.orders / ok * 100) + "%").join(" · ");
    status.innerHTML = "인식 " + ok + "건" + (bad ? " · 미인식 " + bad + "건(주소 칸 확인)" : "") +
      " · 수량 합계 " + qtySum + " · 금액 합계 " + (amtSum ? fmt(amtSum) + "원" : "—") +
      (ok ? "<br>상위 3개 시·도 <b>" + fmt(top3Share) + "%</b> — " + esc(names) : "");
  }

  /* ══════════════════════════════════════════
     4. 리스팅 100점
     ══════════════════════════════════════════ */
  const BAR_COLORS = ["#4f46e5", "#6366f1", "#818cf8", "#a5b4fc", "#c7d2fe"];

  function scoreListing() {
    const ota = $("#lsOta").checked ? 20 : 0;
    const attrs = intOf($("#lsAttrs"), 0);
    const tags = intOf($("#lsTags"), 0);
    const images = intOf($("#lsImages"), 0);
    const brandOn = $("#lsBrand").value === "1";

    let aS, aN;
    if (attrs <= 0) { aS = 0; aN = "추천 속성 0개 — 검색 필터에서 빠집니다"; }
    else if (attrs < 2) { aS = 10; aN = "1개 — 최소 2개가 필요합니다"; }
    else if (attrs <= 8) { aS = 20; aN = "2~8개 권장 범위"; }
    else { aS = 10; aN = "8개 초과 — 실제 상품과 맞는 항목만 남기세요"; }

    let tS, tN;
    if (tags <= 0) { tS = 0; tN = "검색 태그 없음"; }
    else if (tags < 5) { tS = 5; tN = "5개 미만 — 10개 이상 권장"; }
    else if (tags < 10) { tS = 10; tN = "10개 미만 — 10~20개 권장"; }
    else if (tags <= 20) { tS = 20; tN = "10~20개 — 권장 충족"; }
    else { tS = 15; tN = "20개 초과 입력 불가 — 관련성 높은 20개로"; }

    let iS, iN;
    if (images <= 0) { iS = 0; iN = "이미지 없음"; }
    else if (images < 3) { iS = 5; iN = "3장 미만"; }
    else if (images < 5) { iS = 10; iN = "5장 미만 — 대표 + 추가 4장 권장"; }
    else { iS = 20; iN = "5장 이상 — 대표 + 추가 구성"; }

    const rows = [
      { label: "OTA Fill", score: ota, note: ota ? "필수 표기·옵션 중량/수량 일치" : "옵션·필수정보 누락 — 상품 수정에서 점검" },
      { label: "추천 속성", score: aS, note: aN },
      { label: "검색 태그", score: tS, note: tN },
      { label: "이미지", score: iS, note: iN },
      { label: "브랜드", score: brandOn ? 20 : 0, note: brandOn ? "포장 표기와 일치" : "브랜드가 없으면 '비브랜드' 선택" }
    ];
    const total = rows.reduce((a, r) => a + r.score, 0);

    $("#lsBody").innerHTML = rows.map((r) =>
      '<tr><td>' + esc(r.label) + '</td><td class="num"><b>' + r.score + '</b>/20</td>' +
      '<td><span class="small">' + esc(r.note) + '</span></td></tr>'
    ).join("") + '<tr class="total"><td>합계</td><td class="num">' + total + '/100</td><td><span class="small">90점 이상이면 광고를 켜도 되는 상태</span></td></tr>';

    $("#lsBar").innerHTML = rows.map((r, i) =>
      '<i style="width:' + (r.score / 100 * 100) + '%;background:' + BAR_COLORS[i] + '"></i>'
    ).join("");

    const grade = total >= 90 ? "A" : total >= 70 ? "B" : total >= 50 ? "C" : "D";
    const gradeText = total >= 90 ? "A · 광고 켜도 됨" : total >= 70 ? "B · 광고 전에 빈 항목부터" : total >= 50 ? "C · 등록 보완 필요" : "D · 재등록 수준";
    const badge = $("#lsGrade");
    badge.textContent = total + "점 · " + grade;
    badge.className = "badge " + (total >= 90 ? "ok" : total >= 70 ? "brand" : total >= 50 ? "warn" : "bad");

    const miss = rows.filter((r) => r.score < 20).sort((a, b) => a.score - b.score).slice(0, 3);
    const note = $("#lsNote");
    if (!miss.length) {
      note.className = "callout ok";
      note.textContent = "100점입니다. 이제 광고와 특가를 붙여도 됩니다.";
    } else {
      note.className = "callout info";
      note.innerHTML = "<b>" + gradeText + "</b> — 먼저 채울 항목: " +
        miss.map((r) => esc(r.label) + "(" + r.score + "/20)").join(", ");
    }
  }

  /* ══════════════════════════════════════════
     5. 리뷰 게이트
     ══════════════════════════════════════════ */
  function renderReview() {
    if (!$("#lrBody")) return;
    const c = numOrNull("lrContrib");
    const units = Math.max(1, intOf($("#lrUnits"), 10));
    const badge = $("#lrBadge");
    const note = $("#lrNote");
    if (c === null) {
      $("#lrBody").innerHTML = '<tr><td class="note">기여이익을 넣으면 계산됩니다.</td></tr>';
      badge.textContent = "대기";
      badge.className = "badge gray";
      note.className = "callout";
      note.textContent = "기여이익이 " + fmt(REVIEW_COST) + "원 이상이어야 리뷰를 사는 게 손해가 아닙니다.";
      return;
    }
    const total = REVIEW_COST * units;
    const sales = c * units;
    const diff = sales - total;
    const ok = c >= REVIEW_COST;

    $("#lrBody").innerHTML =
      '<tr><td>리뷰 1건 단가</td><td class="num">' + fmt(REVIEW_COST) + '원</td></tr>' +
      '<tr><td>' + units + '건 총 비용</td><td class="num"><b>' + fmt(total) + '원</b></td></tr>' +
      '<tr><td>' + units + '건 판매 기여이익</td><td class="num">' + fmt(sales) + '원</td></tr>' +
      '<tr class="total"><td>차이</td><td class="num" style="color:' + (diff >= 0 ? "var(--ok)" : "var(--bad)") + '">' + (diff >= 0 ? "+" : "") + fmt(diff) + '원</td></tr>';

    badge.textContent = ok ? "통과" : "미달";
    badge.className = "badge " + (ok ? "ok" : "bad");
    if (ok) {
      note.className = "callout ok";
      note.innerHTML = "기여이익 " + fmt(c) + "원 ≥ 게이트 " + fmt(REVIEW_COST) + "원 — " + units + "건을 채우는 동안 " + fmt(diff) + "원이 남습니다. 신청 화면에서 판매자배송 리뷰 이벤트 대상인지 먼저 확인하세요.";
    } else {
      note.className = "callout bad";
      note.innerHTML = "기여이익 " + fmt(c) + "원 < 게이트 " + fmt(REVIEW_COST) + "원 — " + units + "건을 채우면 " + fmt(Math.abs(diff)) + "원 손해입니다. 리뷰를 사기 전에 리스팅·판매가부터 고치세요.";
    }
  }

  function renderReviewSkus() {
    const body = $("#lrSkuBody");
    if (!body) return;
    if (!INS || !INS.items) return;
    body.innerHTML = INS.items.map((it) => {
      const g = it.review_gate;
      const m = it.margin || {};
      if (!g) return '<tr><td><b>' + esc(it.sku) + '</b></td><td class="num">—</td><td class="num">—</td><td><span class="pill-mini gray">확인 불가</span></td></tr>';
      return '<tr><td><b>' + esc(it.sku) + '</b></td><td class="num">' + fmt(m.contribution) + '원</td>' +
        '<td class="num">' + (g.diff >= 0 ? "+" : "") + fmt(g.diff) + '원</td>' +
        '<td><span class="pill-mini ' + (g.eligible ? "ok" : "bad") + '">' + (g.eligible ? "가능" : "보류") + '</span></td></tr>';
    }).join("");
  }

  /* ══════════════════════════════════════════
     6. 초기화
     ══════════════════════════════════════════ */
  // 소싱 상품 요약(상단 KPI)은 소싱 계산기 전용 값이라 이 두 화면에서는 감춘다
  function syncSummary() {
    const id = (location.hash || "").replace("#", "");
    const bar = document.querySelector(".summary");
    if (bar) bar.style.display = (id === "insight" || id === "listing") ? "none" : "";
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncSummary();
    window.addEventListener("hashchange", syncSummary);
    $$(".nav-item").forEach((b) => b.addEventListener("click", () => setTimeout(syncSummary, 0)));

    renderSnapshot();
    buildChannelRows();

    ["inPrice", "inSupply", "inShip"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", renderChannels);
    });

    const runBtn = $("#inOrdersRun");
    if (runBtn) runBtn.addEventListener("click", runRegion);
    const tplBtn = $("#inOrdersTemplate");
    if (tplBtn) tplBtn.addEventListener("click", () => {
      const ta = $("#inOrders");
      if (!ta.value.trim()) ta.value = "주문번호,주소,수량,결제금액\n";
      ta.focus();
    });
    const clrBtn = $("#inOrdersClear");
    if (clrBtn) clrBtn.addEventListener("click", () => {
      $("#inOrders").value = "";
      runRegion();
    });

    // 리스팅 탭
    $$("#lsTabs [data-lstab]").forEach((b) => b.addEventListener("click", () => {
      $$("#lsTabs [data-lstab]").forEach((x) => x.classList.toggle("active", x === b));
      const pane = b.dataset.lstab;
      $("#lsPaneScore").classList.toggle("hidden", pane !== "score");
      $("#lsPaneReview").classList.toggle("hidden", pane !== "review");
      if (pane === "score") scoreListing(); else renderReview();
    }));

    ["lsOta", "lsAttrs", "lsTags", "lsImages", "lsBrand"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.addEventListener("input", scoreListing); el.addEventListener("change", scoreListing); }
    });
    scoreListing();

    ["lrContrib", "lrUnits"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", renderReview);
    });
    renderReview();
  });
})();
