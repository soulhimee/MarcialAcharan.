document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || form.id !== 'contact-form') return;

    event.preventDefault();
    const errorMessage = document.getElementById('contact-form-error');
    if (!form.reportValidity()) {
        errorMessage.hidden = false;
        [...form.elements]
            .filter((control) => control.willValidate && !control.validity.valid)
            .forEach((control) => {
                control.setAttribute('aria-invalid', 'true');
                control.setAttribute('aria-describedby', 'contact-form-description contact-form-error');
            });
        return;
    }
    errorMessage.hidden = true;
    [...form.elements].forEach((control) => {
        control.removeAttribute('aria-invalid');
        control.setAttribute('aria-describedby', 'contact-form-description');
    });

    const formData = new FormData(form);
    const name = String(formData.get('contact-name') || '').trim();
    const email = String(formData.get('contact-email') || '').trim();
    const subject = String(formData.get('contact-subject') || '').trim();
    const message = String(formData.get('contact-message') || '').trim();
    const body = `Nombre: ${name}\nCorreo electrónico: ${email}\n\n${message}`;
    const mailto = `mailto:acharanysmith@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
});

document.addEventListener('input', (event) => {
    const control = event.target;
    if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) return;
    const form = control.form;
    if (form?.id !== 'contact-form') return;

    if (control.validity.valid) {
        control.removeAttribute('aria-invalid');
        control.setAttribute('aria-describedby', 'contact-form-description');
    }
    if (form.checkValidity()) document.getElementById('contact-form-error').hidden = true;
});
