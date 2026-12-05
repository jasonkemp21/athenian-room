/* Athenian Room concept. No framework, no build step.
   EDIT HERE: HOURS and MENU below are the only places hours, items and prices live. */
(function () {
  "use strict";

  /* ---------- Data (verified against athenianroom.net and Google, Dec 3 2026) ---------- */
  var TZ = "America/Chicago";
  var PHONE_DISPLAY = "773-348-5155";
  var CARRYOUT_FEE = 50; // cents, per Athenian Dinner, per the restaurant's menu

  // Minutes after midnight, [open, close]. 0 = Sunday.
  var HOURS = {
    0: [720, 1260],  // Sunday 12:00 pm to 9:00 pm
    1: [960, 1290],  // Monday 4:00 pm to 9:30 pm
    2: [960, 1290],
    3: [960, 1290],
    4: [960, 1320],  // Thursday 4:00 pm to 10:00 pm
    5: [960, 1320],
    6: [720, 1320]   // Saturday 12:00 pm to 10:00 pm
  };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // price in cents. fee: true adds the carryout charge. dineIn: true cannot go on a ticket.
  var MENU = [
    { id: "starters", name: "Starters", items: [
      { id: "taramosalata", name: "Taramosalata", desc: "Greek caviar", price: 750 },
      { id: "spanakopita", name: "Spanakopita", desc: "Spinach pie", price: 750 },
      { id: "feta", name: "Feta Cheese", price: 450 },
      { id: "olives", name: "Kalamata Olives", desc: "With pits", price: 450 },
      { id: "soup", name: "Bowl of Soup", desc: "Served in the winter only", price: 525 },
      { id: "pita", name: "Pita Bread", price: 125 },
      { id: "tzatziki", name: "Tzatziki", price: 125 },
      { id: "shrimp-starter", name: "Shrimp", ticket: "Shrimp (starter)", desc: "Breaded and fried", price: 1500 }
    ] },
    { id: "salads", name: "Salads", note: "Dressing: olive oil and red wine vinegar.", items: [
      { id: "greek-salad-lg", name: "Large Greek Salad", price: 1100 },
      { id: "greek-salad-sm", name: "Small Greek Salad", price: 1000 },
      { id: "villagers-salad", name: "Greek Villagers Salad", price: 1100 },
      { id: "vegetarian-salad", name: "Vegetarian Salad", desc: "With pita, tzatziki and Greek fries", price: 1100 },
      { id: "salad-gyros", name: "Large Salad with Gyros", desc: "With pita and tzatziki", price: 1600 },
      { id: "salad-chicken", name: "Large Salad with Chicken Breast Shish Kebob", desc: "With pita and tzatziki", price: 1600 },
      { id: "tossed-salad", name: "Tossed Salad", price: 700 },
      { id: "cucumber-salad", name: "Cucumber Salad", price: 700 }
    ] },
    { id: "athenian", name: "Athenian Dinners", note: "Includes tossed salad, Greek fries, French bread and butter. These dinners are 50 cents extra for carryout.", items: [
      { id: "skirt-steak", name: "Skirt Steak Alexandros Style", desc: "Steak pieces, cooked medium to medium well", price: 3100, fee: true },
      { id: "chicken-kalamata", name: "Chicken Kalamata Style", price: 1650, fee: true },
      { id: "chicken-bbq", name: "Chicken with Barbeque Sauce", price: 1650, fee: true },
      { id: "shrimp-dinner", name: "Shrimp", ticket: "Shrimp (Athenian Dinner)", desc: "Breaded and fried", price: 1500, fee: true }
    ] },
    { id: "kalamata", name: "Kalamata Dinners", items: [
      { id: "chicken-pita", name: "Chicken Breast on Pita", price: 1600 },
      { id: "chicken-kebob", name: "Chicken Breast Shish Kebob", price: 1600 },
      { id: "pork-kebob", name: "Pork Tenderloin Shish Kebob", price: 1700 },
      { id: "gyro-dinner", name: "Gyro Dinner", price: 1700 },
      { id: "feta-charburger-pita", name: "Greek Feta Charburger on Pita Bread", desc: "Includes Greek fries, pita bread, tomatoes, onions and tzatziki", price: 1700 },
      { id: "orfana-chicken", name: "Orfana Chicken Breast Shish Kebob", price: 1550 },
      { id: "orfana-pork", name: "Orfana Pork Tenderloin Shish Kebob", price: 1650 },
      { id: "orfana-gyros", name: "Orfana Gyros", price: 1550 }
    ] },
    { id: "spartan", name: "Spartan Sandwiches", items: [
      { id: "gyros-sandwich", name: "Gyros Sandwich", price: 1400 },
      { id: "feta-pita", name: "Feta Pita", price: 750 },
      { id: "cheese-pita", name: "Cheese Pita", desc: "With American cheese", price: 650 },
      { id: "greek-fries", name: "Greek Fries", price: 450 },
      { id: "french-fries", name: "French Fries", price: 450 }
    ] },
    { id: "charburgers", name: "Charburgers", note: "Half pound of 100% pure fresh beef, cooked medium to medium well. Includes Greek fries. Served with lettuce, tomatoes, onion and a pickle.", items: [
      { id: "charburger", name: "Charburger", price: 1500 },
      { id: "charburger-american", name: "Charburger with American Cheese", price: 1600 },
      { id: "charburger-feta", name: "Charburger with Feta Cheese", price: 1700 }
    ] },
    { id: "beverages", name: "Beverages", items: [
      { id: "soda", name: "Coke, Diet Coke, Sprite, Diet Sprite or Fanta Orange", desc: "No free refills", price: 250 },
      { id: "coffee", name: "Coffee or Decaf", price: 300, dineIn: true },
      { id: "tea", name: "Tea or Camomile", price: 250, dineIn: true },
      { id: "iced-tea", name: "Iced Tea", desc: "Brewed with cinnamon. No free refills", price: 250 },
      { id: "water", name: "Bottled Water", price: 350 },
      { id: "juice", name: "Bottled Fruit Juices", price: 350 }
    ] },
    { id: "dessert", name: "Dessert", items: [
      { id: "baklava", name: "Baklava", price: 350 }
    ] }
  ];

  var ITEMS = {};
  MENU.forEach(function (s) { s.items.forEach(function (it) { ITEMS[it.id] = it; }); });

  /* ---------- Small helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    if (attrs) for (k in attrs) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function money(cents) {
    var d = (cents / 100).toFixed(2);
    return "$" + (d.slice(-3) === ".00" ? d.slice(0, -3) : d);
  }
  function moneyFull(cents) { return "$" + (cents / 100).toFixed(2); }
  function clock(mins) {
    var h = Math.floor(mins / 60), m = mins % 60, ap = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  }

  // localStorage with an in-memory fallback, so the page works where storage is blocked.
  var mem = {};
  var store = {
    get: function (key, fallback) {
      try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : (key in mem ? mem[key] : fallback); }
      catch (e) { return key in mem ? mem[key] : fallback; }
    },
    set: function (key, val) {
      mem[key] = val;
      try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* memory only */ }
    }
  };
  var K_CART = "athenian_ticket", K_INBOX = "athenian_inbox";

  /* ---------- Hours ---------- */
  function chicagoNow() {
    var day = new Date().getDay(), mins = new Date().getHours() * 60 + new Date().getMinutes();
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      if (DAYS.indexOf(o.weekday) > -1) { day = DAYS.indexOf(o.weekday); mins = (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10); }
    } catch (e) { /* fall back to device time */ }
    return { day: day, mins: mins };
  }
  function openState() {
    var now = chicagoNow(), h = HOURS[now.day];
    if (now.mins >= h[0] && now.mins < h[1]) return { open: true, text: "Open now until " + clock(h[1]) };
    if (now.mins < h[0]) return { open: false, text: "Closed now. Opens today at " + clock(h[0]) };
    var next = (now.day + 1) % 7;
    return { open: false, text: "Closed now. Opens tomorrow at " + clock(HOURS[next][0]) };
  }
  function renderHours() {
    var now = chicagoNow(), st = openState();
    $$("[data-open-status]").forEach(function (n) { n.textContent = st.text; n.setAttribute("data-open", st.open ? "yes" : "no"); });
    $$("[data-hours]").forEach(function (t) {
      t.textContent = "";
      var body = el("tbody");
      [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
        var tr = el("tr", d === now.day ? { "class": "is-today" } : null, [
          el("th", { scope: "row", text: DAYS[d] }),
          el("td", { text: clock(HOURS[d][0]) + " to " + clock(HOURS[d][1]) })
        ]);
        body.appendChild(tr);
      });
      t.appendChild(body);
    });
  }
  function pickupSlots() {
    var now = chicagoNow(), h = HOURS[now.day], out = [], day = now.day, label = "Today", start;
    var openNow = now.mins >= h[0] && now.mins < h[1];
    if (now.mins < h[1] - 15) {
      start = Math.max(h[0], Math.ceil((now.mins + 20) / 15) * 15);
    } else {
      day = (now.day + 1) % 7; h = HOURS[day]; start = h[0]; label = "Tomorrow";
    }
    if (openNow && label === "Today") out.push("As soon as it is ready");
    for (var m = start; m <= h[1]; m += 15) out.push(label + ", " + clock(m));
    return { slots: out, openNow: openNow };
  }

  /* ---------- Ticket ---------- */
  var cart = store.get(K_CART, {});
  Object.keys(cart).forEach(function (id) { if (!ITEMS[id] || ITEMS[id].dineIn) delete cart[id]; });
  var draftNo = String(Math.floor(1000 + Math.random() * 9000));

  function cartLines() {
    return Object.keys(cart).filter(function (id) { return cart[id] > 0; }).map(function (id) {
      return { id: id, name: ITEMS[id].ticket || ITEMS[id].name, qty: cart[id], cents: ITEMS[id].price * cart[id], fee: !!ITEMS[id].fee };
    });
  }
  function totals() {
    var lines = cartLines(), sub = 0, dinners = 0, count = 0;
    lines.forEach(function (l) { sub += l.cents; count += l.qty; if (l.fee) dinners += l.qty; });
    return { lines: lines, sub: sub, dinners: dinners, fee: dinners * CARRYOUT_FEE, total: sub + dinners * CARRYOUT_FEE, count: count };
  }
  function setQty(id, qty) {
    if (!ITEMS[id] || ITEMS[id].dineIn) return;
    if (qty <= 0) delete cart[id]; else cart[id] = Math.min(qty, 20);
    store.set(K_CART, cart);
    renderTickets();
  }

  function buildCheck(mode) {
    var t = totals();
    var list = el("ul", { "class": "check__lines" });
    if (!t.lines.length) {
      list.appendChild(el("li", { "class": "check__empty", text: "Nothing on the ticket yet. Add plates from the menu." }));
    }
    t.lines.forEach(function (l) {
      var qty = el("span", { "class": "qty" }, [
        el("button", { type: "button", "data-qty": l.id, "data-d": "-1", "aria-label": "One less " + l.name, text: "−" }),
        el("span", { text: String(l.qty), "aria-label": "Quantity " + l.qty }),
        el("button", { type: "button", "data-qty": l.id, "data-d": "1", "aria-label": "One more " + l.name, text: "+" })
      ]);
      var name = el("span", { "class": "check__name", text: l.name });
      if (l.fee) name.appendChild(el("small", { text: "Athenian Dinner, carryout +" + moneyFull(CARRYOUT_FEE) + " each" }));
      list.appendChild(el("li", { "class": "check__line" }, [qty, name, el("span", { "class": "check__amt", text: moneyFull(l.cents) })]));
    });
    var sum = el("div", { "class": "check__sum" }, [
      el("div", null, [el("span", { text: "Subtotal" }), el("span", { text: moneyFull(t.sub) })]),
      t.fee ? el("div", null, [el("span", { text: "Carryout charge, " + t.dinners + " Athenian Dinner" + (t.dinners > 1 ? "s" : "") }), el("span", { text: moneyFull(t.fee) })]) : null,
      el("div", { "class": "check__total" }, [el("span", { text: "Total" }), el("span", { text: moneyFull(t.total) })])
    ]);
    var check = el("div", { "class": "check" }, [
      el("div", { "class": "check__head" }, [
        el("span", { "class": "check__title", text: "Guest check" }),
        el("span", { "class": "check__no", text: "No. " + draftNo })
      ]),
      list, sum,
      el("p", { "class": "check__foot", text: "Before tax. Cash only at pickup. Menu prices are from the restaurant's current site." })
    ]);
    if (mode === "mini") check.appendChild(el("a", { "class": "btn btn--primary", href: "#/order", text: t.count ? "Finish the ticket" : "Open the ticket" }));
    if (mode === "full" && !t.lines.length) check.appendChild(el("a", { "class": "btn btn--primary", href: "#/menu", text: "Go to the menu" }));
    return check;
  }

  function renderTickets() {
    var t = totals();
    $$("[data-ticket]").forEach(function (host) {
      host.textContent = "";
      host.appendChild(buildCheck(host.getAttribute("data-ticket")));
    });
    $$("[data-ticket-count]").forEach(function (n) { n.hidden = !t.count; n.textContent = String(t.count); });
    $$("[data-ticket-summary]").forEach(function (n) {
      n.textContent = t.count ? t.count + (t.count === 1 ? " item, " : " items, ") + moneyFull(t.total) : "Start an order";
    });
    $$("[data-add]").forEach(function (b) {
      var id = b.getAttribute("data-add"), q = cart[id] || 0;
      if (b.hasAttribute("data-short")) {
        b.textContent = q ? "Add · " + q : "Add";
        b.setAttribute("data-in", q ? "yes" : "no");
      }
      b.setAttribute("aria-label", "Add " + ITEMS[id].name + " to the ticket" + (q ? ", " + q + " on it now" : ""));
    });
  }

  /* ---------- Menu ---------- */
  function renderMenu() {
    var host = $("[data-menu]"), chips = $("[data-chips]");
    MENU.forEach(function (sec) {
      chips.appendChild(el("a", { href: "#/menu", "data-jump": "sec-" + sec.id, text: sec.name }));
      var box = el("section", { "class": "menu-sec", id: "sec-" + sec.id, "aria-labelledby": "h-sec-" + sec.id }, [
        el("h2", { id: "h-sec-" + sec.id, text: sec.name }),
        sec.note ? el("p", { "class": "menu-sec__note", text: sec.note }) : null
      ]);
      sec.items.forEach(function (it) {
        var side = el("div", { "class": "item__side" }, [
          el("span", { "class": "price", text: money(it.price) }),
          it.dineIn ? el("span", { "class": "item__tag", text: "Dine in only" })
                    : el("button", { type: "button", "class": "add", "data-add": it.id, "data-short": "", text: "Add" })
        ]);
        box.appendChild(el("div", { "class": "item" }, [
          el("span", { "class": "item__name", text: it.name }),
          side,
          it.desc ? el("span", { "class": "item__desc", text: it.desc }) : null
        ]));
      });
      host.appendChild(box);
    });
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("[data-toast]");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2200);
  }

  /* ---------- Inbox (demo) ---------- */
  function inbox() { var v = store.get(K_INBOX, []); return Array.isArray(v) ? v : []; }
  function saveInbox(list) { store.set(K_INBOX, list.slice(0, 100)); }
  function stamp(iso) {
    try { return new Date(iso).toLocaleString("en-US", { timeZone: TZ, month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); }
    catch (e) { return iso; }
  }
  var STATUS = { "new": "New", confirmed: "Confirmed", done: "Picked up" };
  var armed = null; // id of the entry whose Remove was tapped once

  function renderAdmin() {
    var list = inbox(), host = $("[data-admin-list]");
    host.textContent = "";
    $("[data-admin-count]").textContent = list.length ? list.length + (list.length === 1 ? " entry" : " entries") + ", newest first" : "No entries";
    $("#admin-clear").hidden = !list.length;
    if (!list.length) {
      host.appendChild(el("div", { "class": "empty" }, [
        el("p", { text: "Nothing here yet. Tickets and questions sent from this browser show up in this list." }),
        el("a", { "class": "btn btn--primary", href: "#/menu", text: "Send a test ticket" })
      ]));
      return;
    }
    var ul = el("ul", { "class": "admin-list" });
    list.forEach(function (m) {
      var isTicket = m.type === "ticket";
      var li = el("li", { "class": "msg", "data-status": m.status }, [
        el("div", { "class": "msg__top" }, [
          el("span", { "class": "msg__who", text: (isTicket ? "Ticket " + m.no + " · " : "Question · ") + m.name }),
          el("span", { "class": "pill", text: isTicket ? STATUS[m.status] || "New" : (m.status === "done" ? "Answered" : "New") })
        ]),
        el("p", { "class": "msg__meta", text: "Received " + stamp(m.at) + " · " + m.contact + (isTicket ? " · Pickup: " + m.time : "") })
      ]);
      if (isTicket) {
        var ol = el("ul", { "class": "msg__lines" });
        m.lines.forEach(function (l) { ol.appendChild(el("li", { text: l.qty + " x " + l.name + "  " + moneyFull(l.cents) })); });
        li.appendChild(ol);
        li.appendChild(el("p", { text: "Total before tax: " + moneyFull(m.total) + (m.fee ? " (includes " + moneyFull(m.fee) + " carryout charge)" : "") + ". Cash." }));
      }
      if (m.note) li.appendChild(el("p", { text: (isTicket ? "Note: " : "") + m.note }));
      var acts = el("div", { "class": "msg__actions" });
      if (isTicket && m.status === "new") acts.appendChild(el("button", { type: "button", "class": "btn btn--primary btn--sm", "data-act": "confirmed", "data-id": m.id, text: "Mark confirmed" }));
      if (m.status !== "done") acts.appendChild(el("button", { type: "button", "class": "btn btn--ghost btn--sm", "data-act": "done", "data-id": m.id, text: isTicket ? "Mark picked up" : "Mark answered" }));
      acts.appendChild(el("button", { type: "button", "class": "btn btn--ghost btn--sm", "data-act": "remove", "data-id": m.id, text: armed === m.id ? "Tap again to remove" : "Remove" }));
      li.appendChild(acts);
      ul.appendChild(li);
    });
    host.appendChild(ul);
  }

  /* ---------- Forms ---------- */
  function fillTimes() {
    var sel = $("#order-time"), p = pickupSlots(), keep = sel.value;
    sel.textContent = "";
    p.slots.forEach(function (s) { sel.appendChild(el("option", { value: s, text: s })); });
    if (keep && p.slots.indexOf(keep) > -1) sel.value = keep;
    $("[data-time-hint]").textContent = p.openNow
      ? "This is a requested time. The restaurant confirms it."
      : "The kitchen is closed right now. These are the next open hours. The restaurant confirms the time.";
  }
  function invalid(input, bad) { if (bad) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid"); return bad; }

  function onOrderSubmit(e) {
    e.preventDefault();
    var f = e.target, err = $("#order-err"), t = totals();
    var name = f.elements.name.value.trim(), phone = f.elements.phone.value.trim();
    var badName = invalid(f.elements.name, !name);
    var badPhone = invalid(f.elements.phone, phone.replace(/\D/g, "").length < 10);
    if (!t.lines.length) { err.textContent = "The ticket is empty. Add something from the menu first."; return; }
    if (badName) { err.textContent = "Add a name for the order."; f.elements.name.focus(); return; }
    if (badPhone) { err.textContent = "Add a phone number with area code so the restaurant can confirm."; f.elements.phone.focus(); return; }
    err.textContent = "";
    var list = inbox();
    list.unshift({
      id: "t" + Date.now(), type: "ticket", no: draftNo, at: new Date().toISOString(), status: "new",
      name: name, contact: phone, time: f.elements.time.value, note: f.elements.note.value.trim(),
      lines: t.lines.map(function (l) { return { name: l.name, qty: l.qty, cents: l.cents }; }), fee: t.fee, total: t.total
    });
    saveInbox(list);
    cart = {}; store.set(K_CART, cart);
    draftNo = String(Math.floor(1000 + Math.random() * 9000));
    f.reset(); f.hidden = true;
    renderTickets();
    var sent = $("#order-sent"); sent.hidden = false; sent.focus();
  }

  function onAskSubmit(e) {
    e.preventDefault();
    var f = e.target, err = $("#ask-err"), ok = $("#ask-ok");
    var name = f.elements.name.value.trim(), contact = f.elements.contact.value.trim(), msg = f.elements.msg.value.trim();
    var b1 = invalid(f.elements.name, !name), b2 = invalid(f.elements.contact, contact.length < 5), b3 = invalid(f.elements.msg, !msg);
    ok.hidden = true;
    if (b1 || b2 || b3) { err.textContent = "Fill in your name, a phone or email, and your question."; (b1 ? f.elements.name : b2 ? f.elements.contact : f.elements.msg).focus(); return; }
    err.textContent = "";
    var list = inbox();
    list.unshift({ id: "q" + Date.now(), type: "question", at: new Date().toISOString(), status: "new", name: name, contact: contact, note: msg });
    saveInbox(list);
    f.reset(); ok.hidden = false;
  }

  /* ---------- Router ---------- */
  var ROUTES = { home: "Home", menu: "Menu", order: "Carryout ticket", story: "Story", visit: "Visit", admin: "Staff inbox (demo)" };
  var first = true;
  function route() {
    var name = (location.hash || "").replace(/^#\/?/, "").split(/[/?]/)[0] || "home";
    if (!ROUTES[name]) name = "home";
    $$("[data-route]").forEach(function (s) { s.hidden = s.getAttribute("data-route") !== name; });
    $$("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = (name === "home" ? "" : ROUTES[name] + " · ") + "Athenian Room website concept";
    if (name === "order") { fillTimes(); if (totals().count || $("#order-sent").hidden) { $("#order-form").hidden = false; $("#order-sent").hidden = true; } }
    if (name === "admin") { armed = null; renderAdmin(); }
    if (name === "visit") $("#ask-ok").hidden = true;
    if (!first) { window.scrollTo(0, 0); try { $("#main").focus({ preventScroll: true }); } catch (e) { /* older browsers */ } }
    first = false;
  }

  /* ---------- About dialog ---------- */
  function setupAbout() {
    var dlg = $("#about"), tabs = $$('[role="tab"]', dlg);
    function pick(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        $("#" + t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
      $(".about__body", dlg).scrollTop = 0;
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(t); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") pick(tabs[(i + 1) % tabs.length], true);
        if (e.key === "ArrowLeft") pick(tabs[(i + tabs.length - 1) % tabs.length], true);
      });
    });
    $("#open-about").addEventListener("click", function () {
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    });
    $("#close-about").addEventListener("click", function () {
      if (dlg.close) dlg.close(); else dlg.removeAttribute("open");
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg && dlg.close) dlg.close(); });
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-add],[data-qty],[data-jump],[data-act]") : null;
    if (!t) return;
    if (t.hasAttribute("data-add")) {
      var id = t.getAttribute("data-add");
      setQty(id, (cart[id] || 0) + 1);
      toast("Added: " + ITEMS[id].name);
    } else if (t.hasAttribute("data-qty")) {
      var qid = t.getAttribute("data-qty"), host = t.closest("[data-ticket]"), d = parseInt(t.getAttribute("data-d"), 10);
      setQty(qid, (cart[qid] || 0) + d);
      var again = host ? $('[data-qty="' + qid + '"][data-d="' + d + '"]', host) : null;
      if (again) again.focus(); else if (host) { var b = $("button, a", host); if (b) b.focus(); }
    } else if (t.hasAttribute("data-jump")) {
      e.preventDefault();
      var sec = document.getElementById(t.getAttribute("data-jump"));
      if (sec) { sec.scrollIntoView({ block: "start" }); var h = $("h2", sec); h.tabIndex = -1; h.focus({ preventScroll: true }); }
    } else if (t.hasAttribute("data-act")) {
      var act = t.getAttribute("data-act"), mid = t.getAttribute("data-id"), list = inbox();
      if (act === "remove") {
        if (armed === mid) { list = list.filter(function (m) { return m.id !== mid; }); armed = null; }
        else armed = mid;
      } else {
        list.forEach(function (m) { if (m.id === mid) m.status = act; });
        armed = null;
      }
      saveInbox(list); renderAdmin();
    }
  });

  var clearArmed = false;
  $("#admin-clear").addEventListener("click", function () {
    if (!clearArmed) { clearArmed = true; this.textContent = "Tap again to clear everything"; return; }
    clearArmed = false; this.textContent = "Clear the inbox";
    saveInbox([]); renderAdmin();
  });
  ["order", "ask"].forEach(function (name) {
    $("#" + name + "-form").addEventListener("input", function (e) {
      if (e.target.removeAttribute) e.target.removeAttribute("aria-invalid");
      $("#" + name + "-err").textContent = "";
    });
  });
  $("#order-form").addEventListener("submit", onOrderSubmit);
  $("#ask-form").addEventListener("submit", onAskSubmit);
  $("#order-again").addEventListener("click", function () { $("#order-sent").hidden = true; $("#order-form").hidden = false; location.hash = "#/menu"; });
  window.addEventListener("hashchange", route);

  /* ---------- Start ---------- */
  renderMenu();
  renderHours();
  renderTickets();
  setupAbout();
  route();
  setInterval(renderHours, 60000);
})();
