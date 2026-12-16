// 🚪 (2026-12-16) الرابط القديم mshqlaih.github.io/IUG: الكود نفسه يُرفع إلى
// الأصلين، فالصفحة تظهر هناك وحده. تملأ الشاشة عند كل فتح، و«أكمل هنا هذه
// المرّة» يبقيها جلسةً لمن عنده ما لم يُرفع (localStorage هذا الأصل وحده).
(function () {
  if (location.hostname !== 'mshqlaih.github.io') return;
  var NEW_URL = 'https://safwa-staff.github.io/web/';

  function show() {
    if (document.getElementById('old-gate')) return;
    var st = document.createElement('style');
    st.textContent =
      '#old-gate{position:fixed;inset:0;z-index:2147483647;overflow:auto;display:flex;padding:20px;' +
      'background:#0f3d3e;font:400 16px/1.7 system-ui,"Segoe UI",Tahoma,sans-serif;direction:rtl}' +
      '#old-gate .card{margin:auto;width:100%;max-width:440px;background:#fff;color:#1f2937;' +
      'border-radius:18px;padding:24px 22px;box-shadow:0 10px 30px rgba(0,0,0,.3)}' +
      '#old-gate img{width:64px;height:64px;display:block;margin:0 auto 8px;border-radius:14px}' +
      '#old-gate h1{font-size:20px;margin:0 0 10px;text-align:center;color:#0f3d3e}' +
      '#old-gate p{margin:0 0 10px}' +
      '#old-gate ol{margin:0 0 12px;padding-inline-start:22px}#old-gate li{margin-bottom:6px}' +
      '#old-gate .url{direction:ltr;unicode-bidi:isolate;font-weight:700;color:#0f766e;word-break:break-all}' +
      '#old-gate .note{font-size:14px;color:#64748b}' +
      '#old-gate .go{display:block;text-align:center;background:#0f766e;color:#fff;text-decoration:none;' +
      'font-weight:700;padding:13px;border-radius:12px;font-size:17px}' +
      '#old-gate .stay{display:block;width:100%;margin-top:10px;background:transparent;border:1px solid #cbd5e1;' +
      'color:#475569;padding:11px;border-radius:12px;font:inherit;font-size:14px;cursor:pointer}';
    document.head.appendChild(st);

    var g = document.createElement('div');
    g.id = 'old-gate';
    g.setAttribute('role', 'dialog');
    g.setAttribute('aria-modal', 'true');
    g.innerHTML =
      '<div class="card">' +
      '<img src="app-icon-192.png" alt="">' +
      '<h1>هذا الرابط قديم ولا تصله التحديثات</h1>' +
      '<p>هذه نسخةٌ قديمة متوقّفة: <b>لا تُضاف إليها أيّ تحديثات</b>، فلا تصلها الإصلاحات ولا الشاشات الجديدة. ' +
      'و<b>ابتداءً من السبت 19 ديسمبر لن يعمل هذا الرابط</b>.</p>' +
      '<p>البرنامج نفسه وبياناتك نفسها على الرابط الجديد:</p>' +
      '<p class="url">safwa-staff.github.io/web</p>' +
      '<p><b>الانتقال بسيط، دقيقةٌ واحدة:</b></p>' +
      '<ol>' +
      '<li>اضغط «افتح الرابط الجديد» وادخل بحسابك نفسه وكلمة مرورك نفسها.</li>' +
      '<li>على الآيفون: من Safari اضغط زرّ المشاركة ثم «إضافة إلى الشاشة الرئيسية»، واحذف الأيقونة القديمة.</li>' +
      '</ol>' +
      '<p class="note">سجّلتَ شيئًا وأنت دون إنترنت ولم يُرفع بعد؟ اضغط «أكمل هنا هذه المرّة» وزامِنه، ثم انتقل.</p>' +
      '<a class="go" href="' + NEW_URL + '" rel="noopener">افتح الرابط الجديد</a>' +
      '<button type="button" class="stay">أكمل هنا هذه المرّة (لأزامن ما لم يُرفع)</button>' +
      '</div>';
    g.querySelector('.stay').addEventListener('click', function () {
      g.style.display = 'none';
    });
    document.body.appendChild(g);
  }

  if (document.body) show();
  else document.addEventListener('DOMContentLoaded', show);
})();
