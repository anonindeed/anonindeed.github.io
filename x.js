export default function () {
  if (window.__p) return;
  window.__p = document.domain;
  alert('XSS on ' + document.domain);
}
