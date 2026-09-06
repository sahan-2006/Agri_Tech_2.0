document.addEventListener('DOMContentLoaded', function () {

    // ── Global Elements ───────────────────────────────────────
    const loginPage = document.getElementById('loginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    const tabButtons = document.querySelectorAll('.tab-button');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loadingSpinner = document.getElementById('loadingSpinner');

    // Profile updates in dashboard
    const userNameDisplay = document.getElementById('userNameDisplay');
    const userAvatar = document.getElementById('userAvatar');

    // Current user state
    let currentUser = {
        name: 'Bangaram',
        email: 'user@example.com'
    };

    // ── Tab Switching Fix ──────────────────────────────────────
    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const targetTab = button.getAttribute('data-tab');

            // Update tab button active states
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Toggle form visibility correctly
            if (targetTab === 'login') {
                if (signupForm) signupForm.classList.remove('active');
                if (loginForm) loginForm.classList.add('active');
            } else if (targetTab === 'signup') {
                if (loginForm) loginForm.classList.remove('active');
                if (signupForm) signupForm.classList.add('active');
            }
        });
    });

    // ── Password Toggles Fix ──────────────────────────────────
    function setupPasswordToggle(toggleButtonId, passwordFieldId) {
        const toggleButton = document.getElementById(toggleButtonId);
        const passwordField = document.getElementById(passwordFieldId);

        if (!toggleButton || !passwordField) return;

        toggleButton.addEventListener('click', (e) => {
            e.preventDefault();
            const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordField.setAttribute('type', type);
            
            const icon = toggleButton.querySelector('i');
            if (icon) {
                icon.className = type === 'password' ? 'far fa-eye-slash' : 'far fa-eye';
            }
        });
    }

    setupPasswordToggle('loginPasswordToggle', 'loginPassword');
    setupPasswordToggle('signupPasswordToggle', 'signupPassword');
    setupPasswordToggle('confirmPasswordToggle', 'confirmPassword');

    // ── Validation Helpers ─────────────────────────────────────
    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validatePassword(password) {
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
    }

    // ── Transition to Dashboard Function ───────────────────────
    function transitionToDashboard(name, email) {
        if (loadingSpinner) loadingSpinner.classList.add('active');

        setTimeout(() => {
            if (loadingSpinner) loadingSpinner.classList.remove('active');
            if (loginPage) loginPage.style.display = 'none';
            if (dashboardPage) dashboardPage.style.display = 'flex';

            currentUser = { name, email };
            if (userNameDisplay) userNameDisplay.textContent = `Welcome, ${currentUser.name}`;
            if (userAvatar) userAvatar.textContent = currentUser.name.charAt(0).toUpperCase();

            window.scrollTo(0, 0);
        }, 1200);
    }

    // ── Login Submission ───────────────────────────────────────
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();

            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }

            if (!validateEmail(email)) {
                alert('Please enter a valid email address');
                return;
            }

            const nameFromEmail = email.split('@')[0];
            const formattedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
            transitionToDashboard(formattedName, email);
        });
    }

    // ── Signup Submission ──────────────────────────────────────
    if (signupForm) {
        signupForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('signupName').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const agreeTerms = document.getElementById('agreeTerms').checked;

            if (!name || !email || !password || !confirmPassword) {
                alert('Please fill in all required fields');
                return;
            }

            if (!validateEmail(email)) {
                alert('Please enter a valid email address');
                return;
            }

            if (!validatePassword(password)) {
                alert('Password must be at least 8 characters with uppercase, lowercase, and number');
                return;
            }

            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }

            if (!agreeTerms) {
                alert('Please agree to the Terms of Service and Privacy Policy');
                return;
            }

            transitionToDashboard(name, email);
        });
    }

    // ── Social Logins ──────────────────────────────────────────
    document.querySelector('.social-btn.google')?.addEventListener('click', () => {
        transitionToDashboard('Google User', 'google.user@gmail.com');
    });

    document.querySelector('.social-btn.facebook')?.addEventListener('click', () => {
        transitionToDashboard('Facebook User', 'fb.user@facebook.com');
    });

    // ── Dashboard Interactivity ────────────────────────────────
    const segments = document.querySelectorAll(".segmented-control .segment");
    segments.forEach((segment) => {
        segment.addEventListener("click", () => {
            segments.forEach((s) => s.classList.remove("active"));
            segment.classList.add("active");
        });
    });

    const themeToggleBtn = document.querySelector(".theme-mode");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");
        });
    }

    // ── Forgot Password Modal Flow ─────────────────────────────
    const overlay = document.getElementById('forgotPasswordOverlay');
    const fpClose = document.getElementById('fpClose');
    const fpLink = document.getElementById('forgotPasswordLink');

    const panels = [
        document.getElementById('fpPanel1'),
        document.getElementById('fpPanel2'),
        document.getElementById('fpPanel3'),
        document.getElementById('fpPanelSuccess')
    ];

    const stepDots = [
        document.getElementById('fpStep1Dot'),
        document.getElementById('fpStep2Dot'),
        document.getElementById('fpStep3Dot')
    ];
    const stepLines = document.querySelectorAll('.fp-step-line');

    const fpEmail = document.getElementById('fpEmail');
    const fpEmailError = document.getElementById('fpEmailError');
    const fpSendOtpBtn = document.getElementById('fpSendOtpBtn');
    const fpBackToLogin = document.getElementById('fpBackToLogin');

    const fpEmailDisplay = document.getElementById('fpEmailDisplay');
    const fpDemoOtpDisplay = document.getElementById('fpDemoOtpDisplay');
    const otpInputs = Array.from(document.querySelectorAll('.fp-otp-input'));
    const fpOtpError = document.getElementById('fpOtpError');
    const fpCountdown = document.getElementById('fpCountdown');
    const fpResendLink = document.getElementById('fpResendLink');
    const fpVerifyOtpBtn = document.getElementById('fpVerifyOtpBtn');
    const fpBackStep1 = document.getElementById('fpBackStep1');

    const fpNewPassword = document.getElementById('fpNewPassword');
    const fpConfirmPass = document.getElementById('fpConfirmPassword');
    const fpPassError = document.getElementById('fpPassError');
    const fpResetBtn = document.getElementById('fpResetBtn');
    const fpGoLoginBtn = document.getElementById('fpGoLoginBtn');

    let generatedOtp = '';
    let countdownTimer = null;

    function openModal() {
        resetAll();
        if (overlay) overlay.classList.add('open');
    }

    function closeModal() {
        if (overlay) overlay.classList.remove('open');
        clearInterval(countdownTimer);
    }

    function showPanel(stepNumber) {
        panels.forEach((p, i) => {
            if (p) p.classList.toggle('active', i === stepNumber - 1);
        });
        stepDots.forEach((dot, i) => {
            if (dot) {
                dot.classList.remove('active', 'done');
                if (i + 1 < stepNumber) dot.classList.add('done');
                else if (i + 1 === stepNumber) dot.classList.add('active');
            }
        });
        stepLines.forEach((line, i) => {
            if (line) line.classList.toggle('active', stepNumber > i + 1);
        });
    }

    function resetAll() {
        clearInterval(countdownTimer);
        generatedOtp = '';
        if (fpEmail) fpEmail.value = '';
        if (fpNewPassword) fpNewPassword.value = '';
        if (fpConfirmPass) fpConfirmPass.value = '';
        otpInputs.forEach(inp => inp.value = '');
        if (fpEmailError) fpEmailError.textContent = '';
        if (fpOtpError) fpOtpError.textContent = '';
        if (fpPassError) fpPassError.textContent = '';
        showPanel(1);
    }

    function startCountdown(seconds) {
        clearInterval(countdownTimer);
        if (fpResendLink) fpResendLink.style.display = 'none';
        if (fpCountdown) {
            fpCountdown.style.display = 'inline';
            let remaining = seconds;
            fpCountdown.innerHTML = `Resend in <strong>${remaining}s</strong>`;

            countdownTimer = setInterval(() => {
                remaining--;
                if (remaining <= 0) {
                    clearInterval(countdownTimer);
                    fpCountdown.style.display = 'none';
                    if (fpResendLink) fpResendLink.style.display = 'inline';
                } else {
                    fpCountdown.innerHTML = `Resend in <strong>${remaining}s</strong>`;
                }
            }, 1000);
        }
    }

    function generateOtp() {
        generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
        if (fpDemoOtpDisplay) fpDemoOtpDisplay.textContent = generatedOtp;
    }

    otpInputs.forEach((inp, idx) => {
        inp.addEventListener('input', () => {
            inp.value = inp.value.replace(/\D/g, '').slice(-1);
            inp.classList.toggle('filled', inp.value !== '');
            if (inp.value && idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
        });
        inp.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !inp.value && idx > 0) otpInputs[idx - 1].focus();
        });
    });

    setupPasswordToggle('fpNewPassToggle', 'fpNewPassword');
    setupPasswordToggle('fpConfPassToggle', 'fpConfirmPassword');

    if (fpSendOtpBtn) {
        fpSendOtpBtn.addEventListener('click', () => {
            const email = fpEmail ? fpEmail.value.trim() : '';
            if (!email || !validateEmail(email)) {
                if (fpEmailError) fpEmailError.textContent = 'Please enter a valid email address.';
                return;
            }
            generateOtp();
            if (fpEmailDisplay) fpEmailDisplay.textContent = email;
            showPanel(2);
            startCountdown(60);
        });
    }

    if (fpVerifyOtpBtn) {
        fpVerifyOtpBtn.addEventListener('click', () => {
            const entered = otpInputs.map(i => i.value).join('');
            if (entered !== generatedOtp) {
                if (fpOtpError) fpOtpError.textContent = 'Invalid OTP. Please try again.';
                return;
            }
            clearInterval(countdownTimer);
            showPanel(3);
        });
    }

    if (fpResetBtn) {
        fpResetBtn.addEventListener('click', () => {
            const newPwd = fpNewPassword ? fpNewPassword.value : '';
            const confPwd = fpConfirmPass ? fpConfirmPass.value : '';
            if (!newPwd || newPwd.length < 8) {
                if (fpPassError) fpPassError.textContent = 'Password must be at least 8 characters.';
                return;
            }
            if (newPwd !== confPwd) {
                if (fpPassError) fpPassError.textContent = 'Passwords do not match.';
                return;
            }
            showPanel(4);
        });
    }

    if (fpGoLoginBtn) fpGoLoginBtn.addEventListener('click', closeModal);
    if (fpLink) fpLink.addEventListener('click', (e) => { e.preventDefault(); openModal(); });
    if (fpClose) fpClose.addEventListener('click', closeModal);
    if (fpBackToLogin) fpBackToLogin.addEventListener('click', (e) => { e.preventDefault(); closeModal(); });
    if (fpBackStep1) fpBackStep1.addEventListener('click', (e) => { e.preventDefault(); showPanel(1); });
});
const tabButtons = document.querySelectorAll('.tab-button');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

tabButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const targetTab = button.getAttribute('data-tab');

        // Active class update
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Form Visibility Switch
        if (targetTab === 'login') {
            signupForm.classList.remove('active');
            loginForm.classList.add('active');
        } else if (targetTab === 'signup') {
            loginForm.classList.remove('active');
            signupForm.classList.add('active');
        }
    });
});