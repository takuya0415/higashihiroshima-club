(function () {
  var D = SITE_DATA;
  var pages = [
    { href: "index.html", label: "ホーム" },
    { href: "about.html", label: "チーム紹介" },
    { href: "recruit.html", label: "メンバー募集" },
    { href: "news.html", label: "試合結果・お知らせ" },
    { href: "schedule.html", label: "練習日程・アクセス" },
  ];
  var here = location.pathname.split("/").pop() || "index.html";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(iso) {
    var d = new Date(iso + "T00:00:00");
    var w = "日月火水木金土"[d.getDay()];
    return (d.getMonth() + 1) + "/" + d.getDate() + "（" + w + "）";
  }
  function fmtYmd(iso) {
    return iso.replace(/-/g, ".");
  }

  // ---- header / footer ----
  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<header class="hd"><div class="wrap hd-in">' +
      '<a class="logo" href="index.html"><span class="logo-mark">東</span><span class="logo-txt">' +
      esc(D.team.name) + "<small>" + esc(D.team.nameEn) + "</small></span></a>" +
      '<button class="menu-btn" aria-label="メニュー" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '<nav class="nav">' +
      pages.map(function (p) {
        return '<a href="' + p.href + '"' + (p.href === here ? ' class="on" aria-current="page"' : "") + ">" + p.label + "</a>";
      }).join("") +
      '<a class="btn btn-apply" href="' + esc(D.applyUrl) + '" target="_blank" rel="noopener">入団申込</a>' +
      "</nav></div></header>";
    var btn = header.querySelector(".menu-btn");
    btn.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML =
      '<section class="cta"><div class="wrap">' +
      "<h2>まずは体験練習へ。</h2><p>見学・体験はいつでも歓迎です。保護者の方もお気軽にどうぞ。</p>" +
      '<div class="cta-btns"><a class="btn btn-apply btn-lg" href="' + esc(D.applyUrl) +
      '" target="_blank" rel="noopener">会費ペイで入団申込</a>' +
      '<a class="btn btn-ghost btn-lg" href="schedule.html">練習日程を見る</a></div></div></section>' +
      '<footer class="ft"><div class="wrap ft-in"><div><strong>' + esc(D.team.name) + "</strong><br>" +
      esc(D.team.area) + "　" + esc(D.team.category) + "<br>連絡先：" + esc(D.team.contact) + "</div>" +
      '<nav class="ft-nav">' + pages.map(function (p) { return '<a href="' + p.href + '">' + p.label + "</a>"; }).join("") +
      "</nav></div><p class=\"copy\">© " + new Date().getFullYear() + " " + esc(D.team.name) + "</p></footer>";
  }

  // ---- data blocks ----
  function fill(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }
  function newsList(n) {
    return D.news.slice(0, n).map(function (x) {
      return '<li><time>' + fmtYmd(x.date) + '</time><span class="tag">' + esc(x.tag) + "</span><span>" + esc(x.title) + "</span></li>";
    }).join("");
  }
  function resultCards(n) {
    return D.results.slice(0, n).map(function (r) {
      var lbl = { win: "WIN", lose: "LOSE", draw: "DRAW" }[r.result] || "";
      return '<article class="result ' + esc(r.result) + '"><div class="result-top"><time>' + fmtYmd(r.date) +
        "</time><span class=\"badge\">" + lbl + "</span></div><p class=\"game\">" + esc(r.game) + "</p>" +
        '<p class="score"><span>東広島クラブ</span><b>' + esc(r.score) + "</b><span>" + esc(r.opponent) + "</span></p>" +
        "<p class=\"comment\">" + esc(r.comment) + "</p></article>";
    }).join("");
  }
  function scheduleRows(n) {
    return D.schedule.slice(0, n).map(function (s) {
      return "<tr><th>" + fmtDate(s.date) + "</th><td>" + esc(s.time) + "</td><td>" + esc(s.place) + "</td><td>" + esc(s.note) + "</td></tr>";
    }).join("");
  }

  fill("news-top", newsList(3));
  fill("news-all", newsList(999));
  fill("results-top", resultCards(2));
  fill("results-all", resultCards(999));
  fill("schedule-top", scheduleRows(3));
  fill("schedule-all", scheduleRows(999));
  fill("regular", D.regular.map(function (r) { return "<tr><th>" + esc(r.day) + "</th><td>" + esc(r.time) + "</td></tr>"; }).join(""));
  fill("fees", D.fees.map(function (f) { return "<tr><th>" + esc(f.item) + "</th><td>" + esc(f.amount) + "</td></tr>"; }).join(""));
  fill("ground",
    "<dl><dt>グラウンド</dt><dd>" + esc(D.ground.name) + "</dd><dt>住所</dt><dd>" + esc(D.ground.address) +
    "</dd><dt>アクセス</dt><dd>" + esc(D.ground.access) + "</dd></dl>");
  fill("contact", esc(D.team.contact));

  document.querySelectorAll("[data-apply]").forEach(function (a) { a.href = D.applyUrl; });
})();
