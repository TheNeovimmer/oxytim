(function() {
    'use strict';

    const form = document.getElementById('recruitment-form');
    const successMessage = document.getElementById('form-success');
    const errorMessage = document.getElementById('form-error');
    const refNumber = document.getElementById('ref-number');
    const villeSelect = document.getElementById('ville');
    const villeAutreContainer = document.getElementById('ville-autre-container');
    const villeAutreInput = document.getElementById('ville-autre');
    const etatCivilSelect = document.getElementById('etat-civil');
    const enfantsContainer = document.getElementById('enfants-container');
    const nbEnfantsSelect = document.getElementById('nb-enfants');

    function init() {
        setupEventListeners();
        setupFileUpload();
    }

    function setupEventListeners() {
        form.addEventListener('submit', handleSubmit);

        form.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearError(input));
        });

        if (villeSelect) {
            villeSelect.addEventListener('change', toggleVilleAutre);
        }

        if (etatCivilSelect) {
            etatCivilSelect.addEventListener('change', toggleEnfants);
        }
    }

    function toggleVilleAutre() {
        if (villeSelect.value === 'autre') {
            villeAutreContainer.hidden = false;
            villeAutreInput.required = true;
            villeAutreInput.setAttribute('aria-required', 'true');
        } else {
            villeAutreContainer.hidden = true;
            villeAutreInput.required = false;
            villeAutreInput.removeAttribute('aria-required');
            villeAutreInput.value = '';
            clearError(villeAutreInput);
        }
    }

    function toggleEnfants() {
        const isMarried = etatCivilSelect.value === 'marie';
        if (isMarried) {
            enfantsContainer.hidden = false;
            nbEnfantsSelect.required = true;
            nbEnfantsSelect.setAttribute('aria-required', 'true');
        } else {
            enfantsContainer.hidden = true;
            nbEnfantsSelect.required = false;
            nbEnfantsSelect.removeAttribute('aria-required');
            nbEnfantsSelect.value = '';
            clearError(nbEnfantsSelect);
        }
    }

    function setupFileUpload() {
        const upload = document.querySelector('.file-upload');
        const input = upload?.querySelector('input[type="file"]');
        const fileName = upload?.querySelector('.file-name');

        if (!upload || !input) return;

        upload.addEventListener('click', (e) => {
            if (e.target === upload || e.target.classList.contains('upload-link') || e.target.classList.contains('upload-text')) {
                input.click();
            }
        });

        upload.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                input.click();
            }
        });

        upload.addEventListener('dragover', (e) => {
            e.preventDefault();
            upload.classList.add('drag-over');
        });

        upload.addEventListener('dragleave', () => {
            upload.classList.remove('drag-over');
        });

        upload.addEventListener('drop', (e) => {
            e.preventDefault();
            upload.classList.remove('drag-over');
            if (e.dataTransfer.files.length) {
                input.files = e.dataTransfer.files;
                updateFileName(input, fileName);
            }
        });

        input.addEventListener('change', () => updateFileName(input, fileName));
    }

    function updateFileName(input, fileNameEl) {
        if (input.files.length) {
            const file = input.files[0];
            const size = (file.size / 1024 / 1024).toFixed(2);
            fileNameEl.textContent = `${file.name} (${size} Mo)`;
            fileNameEl.style.color = file.size > 5 * 1024 * 1024 ? 'var(--color-error)' : 'var(--color-primary)';
            if (file.size > 5 * 1024 * 1024) {
                showError(input, 'Le fichier ne doit pas dépasser 5 Mo');
            } else {
                clearError(input);
            }
        } else {
            fileNameEl.textContent = '';
        }
    }

    function validateField(field) {
        if (field.type === 'file') {
            return validateFile(field);
        }

        if (field.hasAttribute('required') && !field.value.trim()) {
            showError(field, 'Ce champ est obligatoire');
            return false;
        }

        if (field.type === 'email' && field.value && !isValidEmail(field.value)) {
            showError(field, 'Format d\'email invalide');
            return false;
        }

        if (field.type === 'tel' && field.value && !isValidPhoneTunisia(field.value)) {
            showError(field, 'Format tunisien : +216 XX XXX XXX');
            return false;
        }

        clearError(field);
        return true;
    }

    function validateFile(field) {
        if (field.hasAttribute('required') && field.files.length === 0) {
            showError(field, 'Le CV est obligatoire');
            return false;
        }
        if (field.files.length > 0) {
            const file = field.files[0];
            if (file.size > 5 * 1024 * 1024) {
                showError(field, 'Le fichier ne doit pas dépasser 5 Mo');
                return false;
            }
            const allowedTypes = ['.pdf', '.doc', '.docx'];
            const ext = '.' + file.name.split('.').pop().toLowerCase();
            if (!allowedTypes.includes(ext)) {
                showError(field, 'Format non autorisé (PDF, DOC, DOCX uniquement)');
                return false;
            }
        }
        clearError(field);
        return true;
    }

    function showError(field, message) {
        field.setAttribute('aria-invalid', 'true');
        const container = field.closest('.form-group') || field.parentElement;
        const errorEl = container?.querySelector('.error-message');
        if (errorEl) {
            errorEl.textContent = message;
        }
    }

    function clearError(field) {
        field.removeAttribute('aria-invalid');
        const container = field.closest('.form-group') || field.parentElement;
        const errorEl = container?.querySelector('.error-message');
        if (errorEl) {
            errorEl.textContent = '';
        }
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isValidPhoneTunisia(phone) {
        const cleaned = phone.replace(/[\s\-\(\)]/g, '');
        return /^(\+?216|0)?[2-9][0-9]{7}$/.test(cleaned);
    }

    function validateForm() {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        let firstInvalid = null;

        requiredFields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
                if (!firstInvalid) firstInvalid = field;
            }
        });

        if (!isValid && firstInvalid) {
            firstInvalid.focus({ preventScroll: true });
            firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        return isValid;
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!validateForm()) return;

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Envoi en cours...';

        const formData = new FormData(form);

        try {
            // Formspree endpoint configuré pour recrutement@oxytim.com
            const response = await fetch('https://formspree.io/f/xzervykg', {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                showSuccess();
            } else {
                throw new Error('Erreur serveur');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showErrorMessage();
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }

    function showSuccess() {
        form.hidden = true;
        errorMessage.hidden = true;
        successMessage.hidden = false;

        const ref = 'OXY-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
        refNumber.textContent = ref;

        successMessage.focus();
        successMessage.scrollIntoView({ behavior: 'smooth' });
    }

    function showErrorMessage() {
        errorMessage.hidden = false;
        errorMessage.focus();
        errorMessage.scrollIntoView({ behavior: 'smooth' });
    }

    window.resetForm = function() {
        form.reset();
        form.hidden = false;
        successMessage.hidden = true;
        errorMessage.hidden = true;

        document.querySelectorAll('.file-name').forEach(el => el.textContent = '');
        document.querySelectorAll('[aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        villeAutreContainer.hidden = true;
        villeAutreInput.required = false;
        villeAutreInput.removeAttribute('aria-required');
        enfantsContainer.hidden = true;
        nbEnfantsSelect.required = false;
        nbEnfantsSelect.removeAttribute('aria-required');

        form.scrollIntoView({ behavior: 'smooth' });
        form.querySelector('input, select').focus();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();