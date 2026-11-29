(function() {
    'use strict';

    const form = document.getElementById('recruitment-form');
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-steps .step');
    const progressFill = document.querySelector('.progress-fill');
    const successMessage = document.getElementById('form-success');
    const errorMessage = document.getElementById('form-error');
    const refNumber = document.getElementById('ref-number');

    let currentStep = 1;
    const totalSteps = steps.length;

    function init() {
        setupEventListeners();
        updateProgress();
        setupFileUploads();
        setupRadioToggle();
    }

    function setupEventListeners() {
        form.addEventListener('submit', handleSubmit);

        form.querySelectorAll('.btn-next').forEach(btn => {
            btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.next, 10)));
        });

        form.querySelectorAll('.btn-prev').forEach(btn => {
            btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.prev, 10)));
        });

        form.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearError(input));
        });

        document.querySelectorAll('input[name="poste"]').forEach(radio => {
            radio.addEventListener('change', toggleAutrePoste);
        });
    }

    function setupFileUploads() {
        document.querySelectorAll('.file-upload').forEach(upload => {
            const input = upload.querySelector('input[type="file"]');
            const fileName = upload.querySelector('.file-name');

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
        });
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

    function setupRadioToggle() {
        toggleAutrePoste();
    }

    function toggleAutrePoste() {
        const autreRadio = document.querySelector('input[name="poste"][value="autre"]');
        const container = document.getElementById('poste-autre-container');
        const input = document.getElementById('poste-autre');

        if (autreRadio.checked) {
            container.hidden = false;
            input.required = true;
            input.setAttribute('aria-required', 'true');
        } else {
            container.hidden = true;
            input.required = false;
            input.removeAttribute('aria-required');
            input.value = '';
            clearError(input);
        }
    }

    function goToStep(step) {
        if (step > currentStep && !validateStep(currentStep)) {
            return;
        }

        steps[currentStep - 1].classList.remove('active');
        steps[step - 1].classList.add('active');

        progressSteps[currentStep - 1].classList.remove('active');
        if (step > currentStep) {
            progressSteps[currentStep - 1].classList.add('completed');
        } else {
            progressSteps[step - 1].classList.remove('completed');
        }
        progressSteps[step - 1].classList.add('active');

        if (step < currentStep) {
            for (let i = step; i < currentStep; i++) {
                progressSteps[i].classList.remove('completed');
            }
        }

        currentStep = step;
        updateProgress();

        const firstInput = steps[step - 1].querySelector('input, select, textarea');
        if (firstInput) {
            firstInput.focus({ preventScroll: true });
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateProgress() {
        const percent = (currentStep / totalSteps) * 100;
        progressFill.style.width = `${percent}%`;
        form.querySelector('.form-progress').setAttribute('aria-valuenow', currentStep);
    }

    function validateStep(step) {
        const stepEl = steps[step - 1];
        const requiredFields = stepEl.querySelectorAll('[required]');
        let isValid = true;
        let firstInvalid = null;

        requiredFields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
                if (!firstInvalid) firstInvalid = field;
            }
        });

        const competences = stepEl.querySelectorAll('input[name="competences[]"]:checked');
        if (step === 3 && competences.length === 0) {
            const container = stepEl.querySelector('.checkbox-grid');
            showError(container, 'Sélectionnez au moins une compétence');
            isValid = false;
            if (!firstInvalid) firstInvalid = container;
        }

        if (!isValid && firstInvalid) {
            firstInvalid.focus({ preventScroll: true });
            firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        return isValid;
    }

    function validateField(field) {
        if (field.type === 'radio' || field.type === 'checkbox') {
            return validateRadioGroup(field);
        }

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

        if (field.type === 'tel' && field.value && !isValidPhone(field.value)) {
            showError(field, 'Format de téléphone invalide (ex: 06 00 00 00 00)');
            return false;
        }

        if (field.tagName === 'SELECT' && field.multiple && field.selectedOptions.length === 0 && field.hasAttribute('required')) {
            showError(field, 'Sélectionnez au moins une option');
            return false;
        }

        clearError(field);
        return true;
    }

    function validateRadioGroup(field) {
        const name = field.name;
        const group = form.querySelectorAll(`input[name="${name}"]`);
        const checked = form.querySelector(`input[name="${name}"]:checked`);

        if (!checked && group[0].hasAttribute('required')) {
            const container = group[0].closest('fieldset') || group[0].closest('.form-group');
            showError(container, 'Veuillez faire un choix');
            return false;
        }

        clearError(group[0]);
        return true;
    }

    function validateFile(field) {
        if (field.hasAttribute('required') && field.files.length === 0) {
            showError(field, 'Ce document est obligatoire');
            return false;
        }

        if (field.files.length > 0) {
            const file = field.files[0];
            if (file.size > 5 * 1024 * 1024) {
                showError(field, 'Le fichier ne doit pas dépasser 5 Mo');
                return false;
            }
            const allowedTypes = ['.pdf', '.doc', '.docx', '.txt'];
            const ext = '.' + file.name.split('.').pop().toLowerCase();
            if (!allowedTypes.includes(ext)) {
                showError(field, 'Format non autorisé (PDF, DOC, DOCX, TXT)');
                return false;
            }
        }

        clearError(field);
        return true;
    }

    function showError(field, message) {
        field.setAttribute('aria-invalid', 'true');
        const errorEl = field.closest('.form-group')?.querySelector('.error-message') ||
                        field.parentElement.querySelector('.error-message');
        if (errorEl) {
            errorEl.textContent = message;
        }
    }

    function clearError(field) {
        field.removeAttribute('aria-invalid');
        const errorEl = field.closest('.form-group')?.querySelector('.error-message') ||
                        field.parentElement.querySelector('.error-message');
        if (errorEl) {
            errorEl.textContent = '';
        }
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isValidPhone(phone) {
        const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
        return /^[\d]{10,}$/.test(cleaned);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!validateStep(currentStep)) {
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';

        const formData = new FormData(form);

        try {
            const response = await fetch('https://formspree.io/f/your-form-id', {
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
            submitBtn.textContent = 'Envoyer ma candidature';
        }
    }

    function showSuccess() {
        form.hidden = true;
        errorMessage.hidden = true;
        successMessage.hidden = false;

        const ref = 'CAND-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
        refNumber.textContent = ref;

        successMessage.focus();
    }

    function showErrorMessage() {
        errorMessage.hidden = false;
        errorMessage.focus();
    }

    window.resetForm = function() {
        form.reset();
        form.hidden = false;
        successMessage.hidden = true;
        errorMessage.hidden = true;

        steps.forEach((step, i) => {
            step.classList.toggle('active', i === 0);
        });

        progressSteps.forEach((step, i) => {
            step.classList.toggle('active', i === 0);
            step.classList.remove('completed');
        });

        currentStep = 1;
        updateProgress();
        toggleAutrePoste();

        document.querySelectorAll('.file-name').forEach(el => el.textContent = '');
        document.querySelectorAll('[aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

        form.scrollIntoView({ behavior: 'smooth' });
        form.querySelector('input').focus();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();