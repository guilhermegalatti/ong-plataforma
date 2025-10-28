// A11y live region for form messages
const live = document.getElementById('live') || (()=>{
  const el = document.createElement('div');
  el.id='live'; el.className='sr-only'; el.setAttribute('aria-live','polite');
  document.body.appendChild(el); return el;
})();

// Basic helper to announce things to screen readers
export function say(msg){ live.textContent=''; setTimeout(()=>live.textContent=msg, 0); }