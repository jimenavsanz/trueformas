(() => {
  const form = document.getElementById('support-interest-form');
  if (!form || !window.fetch || !window.AbortController) return;

  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('contact-form-status');
  const emailLink = document.getElementById('contact-email-fallback');
  const endpoint = new URL(form.action);
  const recipient = endpoint.pathname.slice(1);
  endpoint.pathname = `/ajax/${recipient}`;
  let sending = false;

  function updateEmailLink() {
    const data = new FormData(form);
    const interests = [...data.entries()]
      .filter(([key]) => key.startsWith('interest_'))
      .map(([, value]) => `- ${value}`);
    const body = [
      `Name: ${data.get('name') || ''}`,
      `Email: ${data.get('email') || ''}`,
      `Contact info: ${data.get('contact_info') || ''}`,
      '',
      'Interests:',
      ...interests,
    ].join('\n');
    emailLink.href = `mailto:${recipient}?subject=${encodeURIComponent('Trueformas contact and research interest')}&body=${encodeURIComponent(body)}`;
  }

  form.addEventListener('input', updateEmailLink);
  emailLink.addEventListener('click', updateEmailLink);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    updateEmailLink();
    const payload = Object.fromEntries(new FormData(form));
    if (payload._honey) {
      status.textContent = 'Unable to submit. Please use the email link above.';
      return;
    }

    sending = true;
    button.disabled = true;
    button.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your details. You can also use the email link above to open a draft in your email app.';
    const controller = new AbortController();
    const slowNotice = window.setTimeout(() => {
      status.textContent = 'The form service is responding slowly. We are still waiting for confirmation. You can use the email link above to send your details from your email app instead.';
    }, 8000);
    const timeout = window.setTimeout(() => controller.abort(), 120000);

    try {
      const response = await fetch(endpoint.href, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Submission service unavailable');
      const result = await response.json();
      if (result.success === true || result.success === 'true') {
        status.textContent = 'Your request was accepted for delivery. Trueformas will respond as soon as possible.';
      } else {
        status.textContent = 'The form service did not confirm your submission. Your details are still here. Please use the email link above to send them from your email app.';
      }
    } catch (error) {
      status.textContent = error.name === 'AbortError'
        ? 'The form service is taking too long. We could not confirm whether your request went through. Your details are still here; use the email link above to send them from your email app.'
        : 'We could not confirm your submission. Your details are still here; use the email link above to send them from your email app.';
    } finally {
      window.clearTimeout(slowNotice);
      window.clearTimeout(timeout);
      sending = false;
      button.disabled = false;
      button.textContent = 'Send';
      form.removeAttribute('aria-busy');
    }
  });
})();
