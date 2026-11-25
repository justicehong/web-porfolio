/* main.js — 포트폴리오 동작 (라이브러리 없이 작성)
   1) 연락하기 창 열기·닫기  2) 복사 버튼  3) 모바일 메뉴  4) 현재 섹션 표시 */
(function () {
  'use strict';

  /* 1) 연락하기 창 */
  var dialog = document.getElementById('contact-dialog');

  function openDialog() {
    closeMenu();
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');   // dialog 미지원 브라우저
    }
  }

  function closeDialog() {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  document.querySelectorAll('[data-open-contact]').forEach(function (btn) {
    btn.addEventListener('click', openDialog);
  });
  document.querySelectorAll('[data-close-contact]').forEach(function (btn) {
    btn.addEventListener('click', closeDialog);
  });
  // 창 바깥(어두운 배경)을 누르면 닫기
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) { closeDialog(); }
  });

  /* 2) 복사 버튼: 클립보드에 복사하고 잠깐 완료 표시 */
  function markDone(btn) {
    var original = btn.textContent;
    btn.textContent = '복사됨';
    btn.classList.add('is-done');
    setTimeout(function () {
      btn.textContent = original;
      btn.classList.remove('is-done');
    }, 1600);
  }

  function fallbackCopy(text, btn) {
    var field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.top = '-1000px';
    dialog.appendChild(field);
    field.select();
    try {
      if (document.execCommand('copy')) { markDone(btn); }
    } catch (e) { /* 복사 미지원: 값은 화면에 그대로 보이므로 넘어간다 */ }
    dialog.removeChild(field);
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
          .then(function () { markDone(btn); })
          .catch(function () { fallbackCopy(text, btn); });
      } else {
        fallbackCopy(text, btn);
      }
    });
  });

  /* 3) 모바일 메뉴 */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('site-menu');

  function closeMenu() {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '메뉴';
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '닫기' : '메뉴';
    document.body.style.overflow = open ? 'hidden' : '';
  });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) { closeMenu(); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') { closeMenu(); }
  });

  /* 4) 스크롤 위치에 맞춰 상단 메뉴의 현재 섹션 표시 */
  var links = Array.prototype.slice.call(menu.querySelectorAll('.nav-link'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  function setCurrent(id) {
    links.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { setCurrent(entry.target.id); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (section) { observer.observe(section); });
  }
})();
