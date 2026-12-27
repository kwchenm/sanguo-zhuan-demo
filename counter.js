// 來訪計數：今日（台灣時間）與累計。用免費的 Abacus 計數服務；同一個瀏覽器一天只算一次。
(function () {
  "use strict";
  var API = "https://abacus.jasoncameron.dev";
  var NS = /\.github\.io$/.test(location.hostname) ? "sanguo-zhuan-demo" : "sanguo-zhuan-demo-dev"; // 本機測試不算進正式數字
  var day = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
  var seen = null;
  try { seen = localStorage.getItem("visit-day"); } catch (e) {}
  var verb = seen === day ? "get" : "hit";
  function ask(key) {
    return fetch(API + "/" + verb + "/" + NS + "/" + key, { cache: "no-store" }).then(function (r) {
      if (r.status === 404 && verb === "get") return 0;
      if (!r.ok) throw new Error(r.status);
      return r.json().then(function (j) { return j.value; });
    });
  }
  Promise.all([ask("day-" + day), ask("total")]).then(function (n) {
    try { localStorage.setItem("visit-day", day); } catch (e) {}
    var boxes = document.querySelectorAll("[data-visits]");
    for (var i = 0; i < boxes.length; i++) {
      boxes[i].querySelector("[data-today]").textContent = n[0].toLocaleString("zh-TW");
      boxes[i].querySelector("[data-total]").textContent = n[1].toLocaleString("zh-TW");
      boxes[i].hidden = false;
    }
  }).catch(function () {}); // 服務連不上時不顯示，不影響遊戲
})();
