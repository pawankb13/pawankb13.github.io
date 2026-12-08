/* ==========================================================================
   Pawan & Ruchita | Wedding Invitation
   All wedding details live in config.js. This file only handles behaviour.

   1. Helpers and derived values     5. Countdown
   2. Fill the page from config      6. RSVP form (WhatsApp)
   3. Page navigation and history    7. Background music (off by default)
   4. Drag to turn and keyboard      8. Floating petals and glints
   ========================================================================== */
(function () {
  "use strict";

  var C = window.WEDDING;
  if (!C) { console.error("config.js did not load."); return; }

  /* ---------- 1. Helpers and derived values ------------------------------ */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = function () { return motionQuery.matches; };

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function parseDate(str) {
    var p = String(str).split("-").map(Number);
    return { y: p[0], m: p[1], d: p[2], dow: new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay() };
  }
  function timeLabel(hhmm) {
    var p = String(hhmm).split(":").map(Number);
    var h = p[0], m = p[1] || 0;
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  }
  function fullDate(str) {
    var d = parseDate(str);
    return DAYS[d.dow] + ", " + d.d + " " + MONTHS[d.m - 1] + " " + d.y;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }

  var wd = parseDate(C.wedding.date);
  var data = {
    wedding: {
      dayName: DAYS[wd.dow],
      dayNum: String(wd.d),
      monthName: MONTHS[wd.m - 1],
      year: String(wd.y),
      timeLabel: timeLabel(C.wedding.time) + " onwards",
      fullDate: fullDate(C.wedding.date)
    },
    groom: Object.assign({}, C.groom, {
      parentsLine: C.groom.relation + " " + C.groom.parents,
      addressLine: C.groom.address ? "R/o. " + C.groom.address : ""
    }),
    bride: Object.assign({}, C.bride, {
      parentsLine: C.bride.relation + " " + C.bride.parents,
      addressLine: C.bride.address ? "R/o. " + C.bride.address : ""
    })
  };
  ["motto", "welcome", "invitation", "venue", "families", "closing", "rsvp"].forEach(function (k) { data[k] = C[k]; });

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, data);
  }

  /* ---------- 2. Fill the page from config ------------------------------- */
  $$("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (v != null) el.textContent = v;
  });
  $$("[data-list]").forEach(function (ul) {
    (get(ul.getAttribute("data-list")) || []).forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });
  });
  $("#names").setAttribute("aria-label", C.bride.name + " and " + C.groom.name);
  $("#venue-address").innerHTML = (C.venue.addressLines || []).map(function (l) {
    return "<span>" + esc(l) + "</span>";
  }).join("");

  var note = C.families && C.families.littleNote;
  if (!note || !note.text) $("#little-note").hidden = true;

  // Personal greeting: share the link as  ...index.html?to=Sharma%20Family
  var params = new URLSearchParams(location.search);
  var guest = (params.get("to") || params.get("guest") || "").trim().slice(0, 60);
  if (guest) {
    var gl = $("#guest-line");
    gl.textContent = "Dear " + guest + ",";
    gl.hidden = false;
  }

  // Events
  var ICONS = {
    lotus: ["#i-lotus", "0 0 48 44"],
    chakra: ["#i-chakra", "0 0 104 104"],
    leaf: ["#i-leaf", "0 0 44 70"],
    lamp: ["#i-lamp", "0 0 44 44"]
  };
  var PIN = '<svg class="event__pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>';
  $("#event-list").innerHTML = (C.events || []).map(function (ev) {
    var ic = ICONS[ev.icon] || ICONS.lotus;
    var d = parseDate(ev.date);
    var hasTime = !!(ev.time && /\d/.test(ev.time));
    var mapHref = ev.mapsUrl || (ev.mapsQuery
      ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ev.mapsQuery) : "");
    var map = mapHref
      ? '<a class="event__map" href="' + esc(mapHref) + '" target="_blank" rel="noopener">' + PIN +
          '<span>Map<span class="sr-only"> for ' + esc(ev.name) + "</span></span></a>"
      : "";
    return '<li class="event">' +
      '<span class="event__medal" aria-hidden="true"><svg viewBox="' + ic[1] + '"><use href="' + ic[0] + '"/></svg></span>' +
      '<h3 class="event__name">' + esc(ev.name) + "</h3>" +
      '<p class="event__when' + (hasTime ? "" : " event__when--date") + '">' +
        '<span class="event__date"><b>' + DAYS[d.dow] + "</b>" + d.d + " " + MONTHS[d.m - 1] + " " + d.y + "</span>" +
        (hasTime ? '<span class="event__time">' + timeLabel(ev.time) +
          (ev.onwards ? "<small>onwards</small>" : "") + "</span>" : "") +
      "</p>" +
      (ev.venue ? '<p class="event__venue">' + esc(ev.venue) + "</p>" : "") +
      (ev.place ? '<p class="event__place">' + esc(ev.place) + "</p>" : "") +
      (ev.note ? '<p class="event__note">' + esc(ev.note) + "</p>" : "") +
      map +
      "</li>";
  }).join("");

  // Google Maps
  var mq = encodeURIComponent(C.venue.mapsQuery || [C.venue.name].concat(C.venue.addressLines || []).join(" "));
  $("#maps-view").href = C.venue.mapsUrl || ("https://www.google.com/maps/search/?api=1&query=" + mq);
  $("#maps-dir").href = "https://www.google.com/maps/dir/?api=1&destination=" + mq;

  // WhatsApp direct chat (shown only when a number is set)
  var waNumber = digits(C.rsvp && C.rsvp.whatsappNumber);
  var contact = (C.rsvp && C.rsvp.contactName) || C.groom.name;
  if (waNumber) {
    var chat = $("#wa-chat");
    chat.href = "https://wa.me/" + waNumber + "?text=" +
      encodeURIComponent("Hello " + contact + ", I received your wedding invitation.");
    chat.hidden = false;
  }

  // Stagger index for the gentle reveals on each page
  $$(".page").forEach(function (page) {
    $$(".rv, .event", page).forEach(function (el, i) { el.style.setProperty("--d", i); });
  });

  /* ---------- 3. Page navigation and history ----------------------------- */
  var book = $("#book");
  var pages = $$(".page", book);
  var slugs = pages.map(function (p) { return p.getAttribute("data-slug"); });
  var current = -1;
  var busy = false;
  var pending = null;
  var announcer = $("#announcer");

  $("#progress-total").textContent = pad(pages.length);

  function setHistory(method, state, url) {
    try { history[method](state, "", url); } catch (err) { /* blocked in some embedded previews */ }
  }
  function urlFor(i) {
    return location.pathname + location.search + (i === 0 ? "" : "#" + slugs[i]);
  }
  function indexFromHash() {
    var i = slugs.indexOf(location.hash.replace("#", ""));
    return i < 0 ? 0 : i;
  }
  function depth() {
    return history.state && typeof history.state.depth === "number" ? history.state.depth : 0;
  }

  function setActive(i) {
    pages.forEach(function (p, k) {
      var on = k === i;
      p.classList.toggle("is-active", on);
      p.setAttribute("aria-hidden", on ? "false" : "true");
      if ("inert" in p) p.inert = !on;
    });
    book.setAttribute("data-page", i);
    $("#progress-now").textContent = pad(i + 1);
    $("#progress-fill").style.width = ((i + 1) / pages.length * 100) + "%";
  }

  /* Prepare a page before it is revealed. Pages you go back to appear at
     once; a page you move forward to reveals its content as it opens. */
  function prepare(page, dir) {
    page.classList.remove("is-shown", "instant");
    void page.offsetWidth;
    $(".page__scroll", page).scrollTop = 0;
    if (dir < 0) page.classList.add("instant");
    page.classList.add("is-shown");
  }

  /* ---------- Page turn ---------------------------------------------------
     The turning page folds along a line, like lifting its bottom-right
     corner. The part beyond the fold is clipped away and its paper back
     (the "flap") is drawn mirrored over the page, with a soft crease
     highlight and a shadow cast on the page underneath. u = 0 is a flat
     page, u = 1 is a page turned fully over to the left.                   */
  var Turn = (function () {
    var fx = $("#turn-fx"), flap = $("#flap"), shade = $("#flap-shade"),
        ghost = $("#flap-ghost"), cast = $("#cast");
    var W = 0, H = 0, D = 0, page = null, raf = null;

    // the corner travels from the bottom-right to past the left edge,
    // rising in a gentle arc on the way, as a hand would carry it
    function cornerAt(u, lift) {
      return { x: W - 2 * W * u, y: H - (0.3 * W + (lift || 0)) * Math.sin(Math.PI * u) };
    }
    // keep the corner where a real sheet could reach without tearing
    function constrain(c) {
      var dx = c.x, dy = c.y - H, r = Math.sqrt(dx * dx + dy * dy);
      if (r > W) { c.x = dx / r * W; c.y = H + dy / r * W; }
      var R = Math.sqrt(W * W + H * H), r2 = Math.sqrt(c.x * c.x + c.y * c.y);
      if (r2 > R) { c.x = c.x / r2 * R; c.y = c.y / r2 * R; }
      return c;
    }
    // keep the part of a polygon on one side of the line n·p = k
    function cut(poly, nx, ny, k, keepFar) {
      var out = [];
      for (var i = 0; i < poly.length; i++) {
        var a = poly[i], b = poly[(i + 1) % poly.length];
        var da = a.x * nx + a.y * ny - k, db = b.x * nx + b.y * ny - k;
        var ina = keepFar ? da >= 0 : da <= 0, inb = keepFar ? db >= 0 : db <= 0;
        if (ina) out.push(a);
        if (ina !== inb) {
          var t = da / (da - db);
          out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
        }
      }
      return out;
    }
    function poly(pts) {
      if (pts.length < 3) return "polygon(0 0, 0 0, 0 0)";
      return "polygon(" + pts.map(function (p) { return p.x.toFixed(1) + "px " + p.y.toFixed(1) + "px"; }).join(",") + ")";
    }
    function setClip(el, v) { el.style.clipPath = v; el.style.webkitClipPath = v; }

    function render(u, lift) {
      var c = constrain(cornerAt(u, lift));
      var vx = W - c.x, vy = H - c.y, len = Math.sqrt(vx * vx + vy * vy);
      if (len < 1) {
        setClip(page, "");
        flap.style.visibility = "hidden";
        cast.style.opacity = 0;
        return;
      }
      var nx = vx / len, ny = vy / len;
      var mx = (W + c.x) / 2, my = (H + c.y) / 2, k = mx * nx + my * ny;
      var rect = [{ x: 0, y: 0 }, { x: W, y: 0 }, { x: W, y: H }, { x: 0, y: H }];
      setClip(page, poly(cut(rect, nx, ny, k, false)));

      // the flap: the folded part, mirrored across the fold line
      var a = 1 - 2 * nx * nx, b = -2 * nx * ny, d = 1 - 2 * ny * ny;
      flap.style.visibility = "visible";
      flap.style.transform = "matrix(" + a + "," + b + "," + b + "," + d + "," + (2 * k * nx) + "," + (2 * k * ny) + ")";
      setClip(flap, poly(cut(rect, nx, ny, k, true)));

      var ang = Math.atan2(ny, nx) * 180 / Math.PI;
      var place = "translate(" + mx.toFixed(1) + "px," + my.toFixed(1) + "px) rotate(" + ang.toFixed(2) + "deg) translate(0,-" + D + "px)";
      shade.style.width = Math.max(1, len / 2).toFixed(1) + "px";
      shade.style.transform = place;

      // shadow on the page underneath, strongest mid-turn, gone at the end
      var fadeEnd = Math.min(1, Math.max(0, (c.x + W) / (0.5 * W)));
      cast.style.width = Math.min(W * 0.22, 16 + len * 0.18).toFixed(1) + "px";
      cast.style.transform = place;
      cast.style.opacity = (Math.min(1, len / (W * 0.25)) * fadeEnd).toFixed(3);
    }

    function begin(turning, below) {
      stop();
      W = book.clientWidth; H = book.clientHeight;
      D = Math.ceil(Math.sqrt(W * W + H * H));
      page = turning;
      turning.classList.add("turning");
      below.classList.add("under");
      shade.style.height = cast.style.height = (2 * D) + "px";
      // faint mirrored print showing through the back of the paper
      ghost.innerHTML = "";
      var g = $(".page__inner", turning).cloneNode(true);
      $$("[id]", g).forEach(function (el) { el.removeAttribute("id"); });
      g.removeAttribute("id");
      ghost.appendChild(g);
      fx.hidden = false;
      Petals.pause();
    }
    function end(turning, below) {
      stop();
      setClip(turning, "");
      turning.classList.remove("turning");
      below.classList.remove("under");
      fx.hidden = true;
      ghost.innerHTML = "";
      page = null;
      Petals.start();
    }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }

    // animate u from u0 to u1
    function run(u0, u1, ms, ease, lift0, done) {
      stop();
      var t0 = performance.now();
      function step(now) {
        var t = Math.min(1, (now - t0) / ms);
        var e = ease(t);
        render(u0 + (u1 - u0) * e, (lift0 || 0) * (1 - e));
        if (t < 1) raf = requestAnimationFrame(step);
        else { raf = null; done(); }
      }
      raf = requestAnimationFrame(step);
    }
    return { begin: begin, end: end, render: render, run: run, stop: stop,
      width: function () { return W; } };
  })();

  var EASE = {
    // eases in as the corner lifts, eases out as the page settles
    turn: function (t) { return 0.5 - 0.5 * Math.cos(Math.PI * t); },
    out: function (t) { return 1 - Math.pow(1 - t, 3); },
    inOut: function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  };
  var TURN_MS = 1000;

  function finish(i, from, to) {
    from.classList.remove("is-shown", "instant", "fade-out");
    to.classList.remove("fade-in");
    busy = false;
    afterShow(i, {});
    if (pending) { var p = pending; pending = null; show(p.i, p.dir); }
  }

  function show(i, dir, opts) {
    opts = opts || {};
    if (i < 0 || i >= pages.length || i === current) return;
    if (busy) { pending = { i: i, dir: dir }; return; }
    Peel.cancel();

    var from = current >= 0 ? pages[current] : null;
    var to = pages[i];
    prepare(to, from ? dir : 1);
    current = i;
    setActive(i);

    if (!from || opts.instant) { afterShow(i, opts); return; }

    busy = true;
    more.classList.remove("on");

    if (reduced()) {
      from.classList.add("fade-out");
      to.classList.add("fade-in");
      setTimeout(function () { finish(i, from, to); }, 320);
    } else if (dir > 0) {
      Turn.begin(from, to);
      Turn.render(0, 0);
      Turn.run(0, 1, TURN_MS, EASE.turn, 0, function () { Turn.end(from, to); finish(i, from, to); });
    } else {
      Turn.begin(to, from);
      Turn.render(1, 0);
      Turn.run(1, 0, TURN_MS, EASE.turn, 0, function () { Turn.end(to, from); finish(i, from, to); });
    }
  }

  // "more below" hint for pages taller than the screen
  var more = $("#more");
  function updateMore() {
    var sc = current >= 0 ? $(".page__scroll", pages[current]) : null;
    more.classList.toggle("on", !!sc && !busy && sc.scrollHeight - sc.clientHeight - sc.scrollTop > 24);
  }
  $$(".page__scroll").forEach(function (sc) { sc.addEventListener("scroll", updateMore, { passive: true }); });
  window.addEventListener("resize", updateMore);

  function afterShow(i, opts) {
    var page = pages[i];
    updateMore();
    announcer.textContent = "Page " + (i + 1) + " of " + pages.length + ": " + page.getAttribute("data-label");
    if (!opts.initial) {
      var h = $("[tabindex='-1']", page);
      if (h) h.focus({ preventScroll: true });
    }
    if (slugs[i] === "events") Countdown.start(); else Countdown.stop();
    Peel.schedule();
  }

  function go(i) {
    Peel.cancel();
    // ignore taps while a page is still turning, so a double tap never skips a page
    if (busy || i < 0 || i >= pages.length || i === current) return;
    setHistory("pushState", { i: i, depth: depth() + 1 }, urlFor(i));
    show(i, i > current ? 1 : -1);
  }
  function next() { if (current < pages.length - 1) go(current + 1); }
  function back() {
    Peel.cancel();
    if (busy || current <= 0) return;
    if (depth() > 0) {
      history.back();             // our own previous entry: let the browser handle it
    } else {
      var i = current - 1;        // opened directly on an inner page
      setHistory("replaceState", { i: i, depth: 0 }, urlFor(i));
      show(i, -1);
    }
  }

  window.addEventListener("popstate", function (e) {
    var i = e.state && typeof e.state.i === "number" ? e.state.i : indexFromHash();
    var target = busy && pending ? pending.i : current;
    if (i === target) return;
    show(i, i > target ? 1 : -1);
  });

  $$("[data-go]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var g = btn.getAttribute("data-go");
      if (g === "next") next();
      else if (g === "home") go(0);
    });
  });
  $("#btn-back").addEventListener("click", back);
  $("#btn-home").addEventListener("click", function () { go(0); });

  /* ---------- 4. Drag to turn, and keyboard ------------------------------
     Drag a page left to turn it, or right to bring the previous one back.
     The corner follows your finger; let go past a third of the way (or
     with a flick) and it completes, otherwise it settles back.            */
  var drag = null, suppressClick = false;

  book.addEventListener("pointerdown", function (e) {
    Peel.cancel();
    if (busy || sheetOpen() || drag || !e.isPrimary || (e.pointerType === "mouse" && e.button !== 0)) return;
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, lx: e.clientX, lt: performance.now(), vx: 0, mode: null };
  });

  book.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    var now = performance.now();
    if (now > drag.lt) {
      drag.vx = 0.7 * ((e.clientX - drag.lx) / (now - drag.lt)) + 0.3 * drag.vx;
      drag.lx = e.clientX; drag.lt = now;
    }

    if (!drag.mode) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }   // a scroll
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      var dir = dx < 0 ? 1 : -1, target = current + dir;
      if (target < 0 || target >= pages.length) { drag = null; return; }
      drag.dir = dir; drag.target = target;
      if (reduced()) { drag.mode = "swipe"; return; }
      drag.mode = "turn";
      busy = true;
      more.classList.remove("on");
      drag.from = pages[current]; drag.to = pages[target];
      prepare(drag.to, dir);
      if (dir > 0) Turn.begin(drag.from, drag.to); else Turn.begin(drag.to, drag.from);
      book.classList.add("dragging");
      try { book.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    if (drag.mode !== "turn") return;

    var W = Turn.width();
    var cx = drag.dir > 0 ? W + 1.5 * dx : -W + 1.5 * dx;
    drag.u = Math.max(0, Math.min(1, (W - cx) / (2 * W)));
    drag.lift = Math.max(-W * 0.25, Math.min(W * 0.4, -dy * 0.5));
    Turn.render(drag.u, drag.lift);
  });

  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    if (!d.mode) return;
    suppressClick = true;
    setTimeout(function () { suppressClick = false; }, 60);

    if (d.mode === "swipe") {
      if (Math.abs(e.clientX - d.x0) > 50) { if (d.dir > 0) next(); else back(); }
      return;
    }
    book.classList.remove("dragging");
    var fast = Math.abs(d.vx) > 0.45;
    var complete = d.dir > 0
      ? (d.u > 0.3 || (fast && d.vx < 0)) && !(fast && d.vx > 0)
      : (d.u < 0.7 || (fast && d.vx > 0)) && !(fast && d.vx < 0);
    var turning = d.dir > 0 ? d.from : d.to, below = d.dir > 0 ? d.to : d.from;
    var endU = complete ? (d.dir > 0 ? 1 : 0) : (d.dir > 0 ? 0 : 1);
    var ms = 250 + 650 * Math.abs(endU - d.u);

    Turn.run(d.u, endU, ms, EASE.out, d.lift || 0, function () {
      Turn.end(turning, below);
      if (complete) {
        current = d.target;
        setActive(d.target);
        if (d.dir > 0) setHistory("pushState", { i: d.target, depth: depth() + 1 }, urlFor(d.target));
        else if (depth() > 0) history.back();     // popstate sees we are already there
        else setHistory("replaceState", { i: d.target, depth: 0 }, urlFor(d.target));
        finish(d.target, d.from, d.to);
      } else {
        d.to.classList.remove("is-shown", "instant");
        busy = false;
        updateMore();
        Peel.schedule();
      }
    });
  }
  book.addEventListener("pointerup", release);
  book.addEventListener("pointercancel", release);
  // a drag that started on a button should not also press it
  book.addEventListener("click", function (e) {
    if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; }
  }, true);

  document.addEventListener("keydown", function (e) {
    Peel.cancel();
    if (sheetOpen()) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); back(); }
  });

  /* A gentle hint that pages can be turned: once, the corner of the
     invitation page lifts a little and settles back.                      */
  var Peel = (function () {
    var timer = null, running = null, done = false;
    function schedule() {
      clearTimeout(timer);
      if (done || reduced() || slugs[current] !== "invitation") return;
      timer = setTimeout(play, 2600);
    }
    function play() {
      if (busy || done || sheetOpen() || current >= pages.length - 1) return;
      done = true;
      var from = pages[current], to = pages[current + 1];
      busy = true;
      running = { from: from, to: to };
      Turn.begin(from, to);
      Turn.run(0, 0.07, 650, EASE.inOut, 0, function () {
        Turn.run(0.07, 0, 600, EASE.inOut, 0, function () { cancel(); });
      });
    }
    function cancel() {
      clearTimeout(timer);
      if (!running) return;
      Turn.end(running.from, running.to);
      running = null;
      busy = false;
    }
    return { schedule: schedule, cancel: cancel };
  })();

  /* ---------- 5. Countdown ------------------------------------------------ */
  var Countdown = (function () {
    var target = new Date(C.wedding.date + "T" + C.wedding.time + ":00" + (C.wedding.timezone || "+05:30")).getTime();
    var box = $("#countdown"), label = $("#countdown-label");
    var els = { d: $("#cd-days"), h: $("#cd-hours"), m: $("#cd-mins"), s: $("#cd-secs") };
    var timer = null;

    function tick() {
      var diff = target - Date.now();
      if (isNaN(target)) { box.hidden = true; return; }
      if (diff <= 0) {
        box.classList.add("is-over");
        label.textContent = diff > -12 * 3600 * 1000
          ? "The celebration is today"
          : "Thank you for celebrating with us";
        stop();
        return;
      }
      var s = Math.floor(diff / 1000);
      els.d.textContent = pad(Math.floor(s / 86400));
      els.h.textContent = pad(Math.floor(s % 86400 / 3600));
      els.m.textContent = pad(Math.floor(s % 3600 / 60));
      els.s.textContent = pad(s % 60);
    }
    function start() { stop(); tick(); if (!box.classList.contains("is-over")) timer = setInterval(tick, 1000); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    tick();
    return { start: start, stop: stop };
  })();

  /* ---------- 6. RSVP form (WhatsApp) ------------------------------------ */
  var sheet = $("#rsvp-sheet");
  var form = $("#rsvp-form");
  var nameInput = $("#rsvp-name");
  var guests = 1;
  var maxGuests = Math.max(1, (C.rsvp && C.rsvp.maxGuests) || 10);
  var lastFocus = null;

  if (guest) nameInput.value = guest;

  function sheetOpen() { return !sheet.hidden; }

  function openSheet() {
    lastFocus = document.activeElement;
    $("#rsvp-step-form").hidden = false;
    $("#rsvp-step-done").hidden = true;
    sheet.hidden = false;
    void sheet.offsetWidth;
    sheet.classList.add("is-open");
    setTimeout(function () {
      // on phones, focus the title so the keyboard does not pop up uninvited
      if (window.matchMedia("(pointer: fine)").matches) nameInput.focus();
      else $("#rsvp-title").focus({ preventScroll: true });
    }, 350);
  }
  function closeSheet() {
    sheet.classList.remove("is-open");
    setTimeout(function () {
      sheet.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }, reduced() ? 0 : 420);
  }

  $("#open-rsvp").addEventListener("click", openSheet);
  $$("[data-close]", sheet).forEach(function (el) { el.addEventListener("click", closeSheet); });

  sheet.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeSheet(); return; }
    if (e.key !== "Tab") return;
    var f = $$("button, input, textarea, a[href]", form).filter(function (el) {
      return !el.disabled && el.offsetParent !== null;
    });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  function attending() { return form.elements.attending.value !== "no"; }
  function syncGuests() {
    $("#guests-val").textContent = guests;
    $("#guests-minus").disabled = guests <= 1;
    $("#guests-plus").disabled = guests >= maxGuests;
    $("#guests-field").hidden = !attending();
  }
  $("#guests-minus").addEventListener("click", function () { guests = Math.max(1, guests - 1); syncGuests(); });
  $("#guests-plus").addEventListener("click", function () { guests = Math.min(maxGuests, guests + 1); syncGuests(); });
  $$("input[name='attending']", form).forEach(function (r) { r.addEventListener("change", syncGuests); });
  syncGuests();

  nameInput.addEventListener("input", function () {
    nameInput.removeAttribute("aria-invalid");
    $("#rsvp-name-error").hidden = true;
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = nameInput.value.trim();
    if (!name) {
      nameInput.setAttribute("aria-invalid", "true");
      $("#rsvp-name-error").hidden = false;
      nameInput.focus();
      return;
    }
    var couple = C.groom.name + " & " + C.bride.name;
    var noteText = $("#rsvp-note").value.trim();
    var msg;
    if (attending()) {
      msg = "Hello " + contact + ", this is " + name + ".\n" +
        (guests > 1 ? "We" : "I") + " will be happy to attend " + couple + "'s wedding on " +
        data.wedding.fullDate + " at " + data.wedding.timeLabel + ".\n" +
        "Number of guests: " + guests;
    } else {
      msg = "Hello " + contact + ", this is " + name + ".\n" +
        "Sorry, I will not be able to attend " + couple + "'s wedding on " + data.wedding.fullDate +
        ". Sending my blessings to you both.";
    }
    if (noteText) msg += "\n\n" + noteText;

    var url = "https://wa.me/" + (waNumber || "") + "?text=" + encodeURIComponent(msg);

    // show the thank-you step first, then hand over to WhatsApp
    $("#rsvp-step-form").hidden = true;
    $("#rsvp-step-done").hidden = false;
    $("#rsvp-done-title").textContent = attending() ? "Thank you, " + name.split(" ")[0] : "Thank you for letting us know";
    $("#rsvp-done-msg").textContent = waNumber
      ? "Your reply is ready in WhatsApp. Tap send there to share it with us."
      : "Your reply is ready in WhatsApp. Choose " + contact + " and tap send.";
    $("#rsvp-done-title").focus({ preventScroll: true });

    var w = window.open(url, "_blank");
    if (w) { try { w.opener = null; } catch (err) { /* ignore */ } }
    else { window.location.href = url; }
  });

  /* ---------- 7. Background music (off by default) ----------------------- */
  var Music = (function () {
    var btn = $("#btn-music");
    var playing = false, resumeOnShow = false;
    var audio = null, ctx = null, master = null, bus = null, loop = null;

    // Soft singing-bowl ambience, generated in the browser (no file needed)
    function impulse(seconds, decay) {
      var rate = ctx.sampleRate, len = Math.floor(rate * seconds);
      var buf = ctx.createBuffer(2, len, rate);
      for (var ch = 0; ch < 2; ch++) {
        var d = buf.getChannelData(ch);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      return buf;
    }
    function initSynth() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0;
      bus = ctx.createGain(); bus.gain.value = 1;
      var dry = ctx.createGain(); dry.gain.value = .75;
      var wet = ctx.createGain(); wet.gain.value = .5;
      var verb = ctx.createConvolver(); verb.buffer = impulse(3.5, 2.4);
      bus.connect(dry); dry.connect(master);
      bus.connect(verb); verb.connect(wet); wet.connect(master);
      master.connect(ctx.destination);

      // a low, breathing drone
      [146.83, 220].forEach(function (f, k) {
        var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
        var g = ctx.createGain(); g.gain.value = .022;
        var lfo = ctx.createOscillator(); lfo.frequency.value = .05 + k * .03;
        var lg = ctx.createGain(); lg.gain.value = .012;
        lfo.connect(lg); lg.connect(g.gain);
        o.connect(g); g.connect(bus);
        o.start(); lfo.start();
      });
      return true;
    }
    function strike(freq, when, vel) {
      var partials = [[1, 1, 9], [2.76, .42, 5.5], [5.4, .2, 3.2], [8.93, .08, 2]];
      partials.forEach(function (p) {
        [0, .9].forEach(function (detune) {
          var o = ctx.createOscillator(); o.type = "sine";
          o.frequency.value = freq * p[0] + detune;
          var g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, when);
          g.gain.exponentialRampToValueAtTime(vel * p[1] * .5, when + .015);
          g.gain.exponentialRampToValueAtTime(0.0001, when + p[2]);
          o.connect(g); g.connect(bus);
          o.start(when); o.stop(when + p[2] + .1);
        });
      });
    }
    var NOTES = [196, 220, 261.63, 293.66, 329.63, 392, 440];
    function schedule() {
      var t = ctx.currentTime + .05;
      strike(NOTES[Math.floor(Math.random() * NOTES.length)], t, .09 + Math.random() * .05);
      if (Math.random() < .3) strike(NOTES[Math.floor(Math.random() * NOTES.length)] / 2, t + 1.6, .07);
      loop = setTimeout(schedule, 4200 + Math.random() * 3800);
    }

    function play() {
      if (C.music && C.music.src) {
        if (!audio) { audio = new Audio(C.music.src); audio.loop = true; audio.volume = .5; }
        var p = audio.play();
        if (p && p.catch) p.catch(function () { setState(false); });
      } else {
        if (!ctx && !initSynth()) return;
        ctx.resume();
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(.6, ctx.currentTime + 2.5);
        clearTimeout(loop);
        schedule();
      }
      setState(true);
    }
    function pause() {
      if (audio) audio.pause();
      if (ctx) {
        clearTimeout(loop);
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + .6);
        setTimeout(function () { if (!playing && ctx) ctx.suspend(); }, 700);
      }
      setState(false);
    }
    function setState(on) {
      playing = on;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", on ? "Pause background music" : "Play background music");
    }
    btn.addEventListener("click", function () { if (playing) pause(); else play(); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && playing) { resumeOnShow = true; pause(); }
      else if (!document.hidden && resumeOnShow) { resumeOnShow = false; play(); }
    });
    return { play: play, pause: pause };
  })();

  /* ---------- 8. Floating petals and glints ------------------------------ */
  var Petals = (function () {
    var canvas = $("#petals");
    var cx = canvas.getContext && canvas.getContext("2d");
    if (!cx) return { start: function () {} };
    var W = 0, H = 0, dpr = 1, petals = [], glints = [], raf = null, last = 0;
    var COLORS = ["#F1C5B5", "#EDB49F", "#F5D8BC", "#E9A98D", "#F4D1C3", "#E8B87F"];

    function rand(a, b) { return a + Math.random() * (b - a); }
    function makePetal(top) {
      return {
        x: rand(0, W), y: top ? rand(-60, -20) : rand(-20, H),
        s: rand(6, 12), vy: rand(14, 30), sway: rand(10, 28), ph: rand(0, 6.28), fs: rand(.4, .9),
        rot: rand(0, 6.28), vr: rand(-.6, .6), flip: rand(0, 6.28), vf: rand(1, 2.4),
        c: COLORS[Math.floor(Math.random() * COLORS.length)], a: rand(.5, .8)
      };
    }
    function makeGlint() {
      return { x: rand(0, W), y: rand(0, H), r: rand(.6, 1.7), ph: rand(0, 6.28), sp: rand(.5, 1.3) };
    }
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var area = W * H;
      var np = Math.round(Math.max(24, Math.min(64, area / 13000)));
      var ng = Math.round(Math.max(10, Math.min(26, area / 30000)));
      while (petals.length < np) petals.push(makePetal(false));
      petals.length = np;
      glints = []; for (var i = 0; i < ng; i++) glints.push(makeGlint());
    }
    function drawPetal(p) {
      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.rot);
      cx.scale(Math.cos(p.flip) * .9 + .1, 1);
      cx.globalAlpha = p.a;
      cx.fillStyle = p.c;
      cx.beginPath();
      cx.moveTo(0, -p.s);
      cx.bezierCurveTo(p.s * .75, -p.s * .55, p.s * .6, p.s * .7, 0, p.s);
      cx.bezierCurveTo(-p.s * .6, p.s * .7, -p.s * .75, -p.s * .55, 0, -p.s);
      cx.fill();
      cx.globalAlpha = p.a * .5;
      cx.strokeStyle = "#fff";
      cx.lineWidth = .6;
      cx.beginPath(); cx.moveTo(0, -p.s * .7); cx.lineTo(0, p.s * .7); cx.stroke();
      cx.restore();
    }
    function frame(now) {
      var dt = Math.min(.05, (now - last) / 1000 || 0);
      last = now;
      cx.clearRect(0, 0, W, H);
      var t = now / 1000;
      for (var i = 0; i < glints.length; i++) {
        var g = glints[i];
        var a = Math.pow(Math.max(0, Math.sin(t * g.sp + g.ph)), 4);
        if (a < .02) { if (a < .001 && Math.random() < .01) { g.x = rand(0, W); g.y = rand(0, H); } continue; }
        cx.globalAlpha = a * .85;
        cx.fillStyle = "#E3C27E";
        cx.beginPath(); cx.arc(g.x, g.y, g.r, 0, 6.283); cx.fill();
        if (g.r > 1.3) {
          cx.globalAlpha = a * .5;
          cx.fillRect(g.x - g.r * 3.5, g.y - .35, g.r * 7, .7);
          cx.fillRect(g.x - .35, g.y - g.r * 3.5, .7, g.r * 7);
        }
      }
      for (var j = 0; j < petals.length; j++) {
        var p = petals[j];
        p.y += p.vy * dt;
        p.ph += p.fs * dt;
        p.x += Math.sin(p.ph) * p.sway * dt;
        p.rot += p.vr * dt;
        p.flip += p.vf * dt;
        if (p.y > H + 30 || p.x < -40 || p.x > W + 40) petals[j] = makePetal(true);
        drawPetal(p);
      }
      cx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (raf || reduced() || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      cx.clearRect(0, 0, W, H);
    }
    // hold the petals still for a moment (used while a page turns)
    function pause() { if (raf) cancelAnimationFrame(raf); raf = null; }
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    if (motionQuery.addEventListener) motionQuery.addEventListener("change", function () { if (reduced()) stop(); else start(); });
    return { start: start, stop: stop, pause: pause };
  })();

  /* ---------- Start ------------------------------------------------------- */
  var initial = indexFromHash();
  setHistory("replaceState", { i: initial, depth: 0 }, urlFor(initial));
  setActive(initial);

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var fontsReady = document.fonts && document.fonts.load
    ? Promise.all([
        document.fonts.load('60px "Pinyon Script"'),
        document.fonts.load('19px "Cormorant Garamond"'),
        document.fonts.load('15px "Marcellus"')
      ]).catch(function () {})
    : wait(200);

  Promise.race([fontsReady, wait(2000)]).then(function () {
    document.documentElement.classList.add("ready");
    show(initial, 1, { instant: true, initial: true });
    Petals.start();
  });
})();
