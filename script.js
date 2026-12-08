/* =========================================================
   AGRITECH — COMPLETE SCRIPT.JS
   DASHBOARD / WEATHER / CROPS / SMART IRRIGATION
   COMPLETE NAVIGATION + ALL INTERACTIONS
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       GLOBAL ELEMENTS
       ===================================================== */

    const loginPage =
        document.getElementById("loginPage");

    const dashboardPage =
        document.getElementById("dashboardPage");

    const loginForm =
        document.getElementById("loginForm");

    const signupForm =
        document.getElementById("signupForm");

    const loadingSpinner =
        document.getElementById("loadingSpinner");

    const userNameDisplay =
        document.getElementById("userNameDisplay");

    const userAvatar =
        document.getElementById("userAvatar");

    const cropsPage =
        document.getElementById("cropsPage");

    const weatherPage =
        document.getElementById("weatherPage");

    /* =====================================================
       IMPORTANT:
       SMART IRRIGATION PAGE
       ===================================================== */

    const irrigationPage =
        document.getElementById("irrigationPage");

    const aiMonitoringPage =
        document.getElementById("aiMonitoringPage");

    const diseasePredictionPage =
        document.getElementById("diseasePredictionPage");

    const cropRecommendationPage =
        document.getElementById("cropRecommendationPage");


    const mainWrapper =
        dashboardPage
            ? dashboardPage.querySelector(".main-wrapper")
            : null;

    const sidebar =
        dashboardPage
            ? dashboardPage.querySelector(".sidebar")
            : null;

    const navbar =
        dashboardPage
            ? dashboardPage.querySelector(".navbar")
            : null;


    /* =====================================================
       USER STATE
       ===================================================== */

    let currentUser = {
        name: "Bangaram",
        email: "user@example.com"
    };


    /* =====================================================
       GET DASHBOARD SECTIONS
       
       IMPORTANT:
       Dashboard sections must NOT include:
       - navbar
       - weatherPage
       - cropsPage
       - irrigationPage
       ===================================================== */

    function getDashboardSections() {

        if (!mainWrapper) {
            return [];
        }

        return Array.from(mainWrapper.children)
            .filter(function (element) {

                return (
                    element !== navbar &&
                    element !== weatherPage &&
                    element !== cropsPage &&
                    element !== irrigationPage &&
                    element !== aiMonitoringPage &&
                    element !== diseasePredictionPage &&
                    element !== cropRecommendationPage
                );

            });

    }


    /* =====================================================
       HIDE PAGE
       ===================================================== */

    function hidePage(page) {

        if (!page) {
            return;
        }

        page.style.display = "none";
        page.style.visibility = "hidden";
        page.setAttribute("aria-hidden", "true");

    }


    /* =====================================================
       SHOW PAGE
       ===================================================== */

    function showPage(page, displayType = "block") {

        if (!page) {
            return;
        }

        page.style.display = displayType;
        page.style.visibility = "visible";
        page.setAttribute("aria-hidden", "false");

    }


    /* =====================================================
       INITIAL PAGE STATE
       ===================================================== */

    function initializePages() {

        hidePage(cropsPage);
        hidePage(weatherPage);
        hidePage(irrigationPage);
        hidePage(aiMonitoringPage);
        hidePage(diseasePredictionPage);
        hidePage(cropRecommendationPage);

        getDashboardSections()
            .forEach(function (section) {

                section.style.display = "";
                section.style.visibility = "";

            });

        if (sidebar) {
            sidebar.style.display = "";
        }

        if (navbar) {
            navbar.style.display = "";
        }

        if (dashboardPage) {

            dashboardPage.classList.remove(
                "weather-mode",
                "crops-mode",
                "irrigation-mode"
            );

        }

    }


    initializePages();


    /* =====================================================
       NAVIGATION ITEMS
       ===================================================== */

    const navItems =
        document.querySelectorAll(
            ".sidebar .nav-item"
        );


    /* =====================================================
       ACTIVE NAVIGATION
       ===================================================== */

    function setActiveNav(pageName) {

        navItems.forEach(function (item) {

            const labelElement =
                item.querySelector("span");

            const label =
                labelElement
                    ? labelElement.textContent
                        .trim()
                        .toLowerCase()
                    : "";

            item.classList.remove("active");

            /*
             * Smart Irrigation can be written as:
             * Smart Irrigation
             * Irrigation
             */

            if (
                pageName.toLowerCase() === "irrigation" &&
                (
                    label === "irrigation" ||
                    label === "smart irrigation"
                )
            ) {

                item.classList.add("active");

            } else if (
                label === pageName.toLowerCase()
            ) {

                item.classList.add("active");

            }

        });

    }


    /* =====================================================
       SHOW DASHBOARD
       ===================================================== */

    function showDashboard() {

        if (!dashboardPage || !mainWrapper) {
            return;
        }

        dashboardPage.classList.remove(
            "weather-mode",
            "crops-mode",
            "irrigation-mode"
        );

        /* Show sidebar */
        if (sidebar) {
            sidebar.style.display = "";
        }

        /* Show navbar */
        if (navbar) {
            navbar.style.display = "";
        }

        /* Hide Weather */
        hidePage(weatherPage);

        /* Hide Crops */
        hidePage(cropsPage);

        /* Hide Smart Irrigation */
        hidePage(irrigationPage);

        /* Hide full-page feature views */
        hidePage(aiMonitoringPage);
        hidePage(diseasePredictionPage);
        hidePage(cropRecommendationPage);

        /* Show Dashboard sections */
        getDashboardSections()
            .forEach(function (section) {

                section.style.display = "";
                section.style.visibility = "";

            });

        setActiveNav("dashboard");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =====================================================
       SHOW WEATHER
       ===================================================== */

    function showWeather() {

        if (
            !dashboardPage ||
            !mainWrapper ||
            !weatherPage
        ) {
            return;
        }

        dashboardPage.classList.add(
            "weather-mode"
        );

        dashboardPage.classList.remove(
            "crops-mode",
            "irrigation-mode"
        );

        /* Sidebar remains visible */
        if (sidebar) {
            sidebar.style.display = "";
        }

        /* Navbar */
        if (navbar) {
            navbar.style.display = "";
        }

        /* Hide Dashboard sections */
        getDashboardSections()
            .forEach(function (section) {

                section.style.display = "none";
                section.style.visibility = "hidden";

            });

        /* Hide Crops */
        hidePage(cropsPage);

        /* Hide Irrigation */
        hidePage(irrigationPage);

        /* Show Weather */
        showPage(
            weatherPage,
            "block"
        );

        setActiveNav("weather");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =====================================================
       SHOW CROPS
       ===================================================== */

    function showCrops() {

        if (
            !dashboardPage ||
            !mainWrapper ||
            !cropsPage
        ) {
            return;
        }

        dashboardPage.classList.add(
            "crops-mode"
        );

        dashboardPage.classList.remove(
            "weather-mode",
            "irrigation-mode"
        );

        /*
         * Crops page does not use dashboard navbar.
         */
        if (navbar) {
            navbar.style.display = "none";
        }

        /* Keep sidebar */
        if (sidebar) {
            sidebar.style.display = "";
        }

        /* Hide Dashboard */
        getDashboardSections()
            .forEach(function (section) {

                section.style.display = "none";
                section.style.visibility = "hidden";

            });

        /* Hide Weather */
        hidePage(weatherPage);

        /* Hide Irrigation */
        hidePage(irrigationPage);

        /* Show Crops */
        showPage(
            cropsPage,
            "block"
        );

        setActiveNav("crops");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =====================================================
       SHOW SMART IRRIGATION
       ===================================================== */

    function showIrrigation() {

        if (
            !dashboardPage ||
            !mainWrapper ||
            !irrigationPage
        ) {
            return;
        }

        /*
         * Add irrigation mode.
         */
        dashboardPage.classList.add(
            "irrigation-mode"
        );

        dashboardPage.classList.remove(
            "weather-mode",
            "crops-mode"
        );

        /*
         * Keep sidebar visible.
         */
        if (sidebar) {
            sidebar.style.display = "";
        }

        /*
         * Hide dashboard navbar if your
         * irrigation CSS is designed full-page.
         *
         * If you want the navbar visible,
         * change "none" to "".
         */
        if (navbar) {
            navbar.style.display = "none";
        }

        /* Hide ALL dashboard sections */
        getDashboardSections()
            .forEach(function (section) {

                section.style.display = "none";
                section.style.visibility = "hidden";

            });

        /* Hide Weather */
        hidePage(weatherPage);

        /* Hide Crops */
        hidePage(cropsPage);

        /*
         * SHOW SMART IRRIGATION
         */
        showPage(
            irrigationPage,
            "block"
        );

        setActiveNav("irrigation");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =====================================================
       LOGIN / SIGNUP TABS
       ===================================================== */

    const tabButtons =
        document.querySelectorAll(
            ".tab-button"
        );

    tabButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                const targetTab =
                    button.getAttribute(
                        "data-tab"
                    );

                tabButtons.forEach(
                    function (btn) {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );

                button.classList.add(
                    "active"
                );


                if (
                    targetTab === "login"
                ) {

                    if (signupForm) {

                        signupForm.classList.remove(
                            "active"
                        );

                    }

                    if (loginForm) {

                        loginForm.classList.add(
                            "active"
                        );

                    }

                }


                if (
                    targetTab === "signup"
                ) {

                    if (loginForm) {

                        loginForm.classList.remove(
                            "active"
                        );

                    }

                    if (signupForm) {

                        signupForm.classList.add(
                            "active"
                        );

                    }

                }

            }
        );

    });


    /* =====================================================
       PASSWORD TOGGLE
       ===================================================== */

    function setupPasswordToggle(
        toggleButtonId,
        passwordFieldId
    ) {

        const toggleButton =
            document.getElementById(
                toggleButtonId
            );

        const passwordField =
            document.getElementById(
                passwordFieldId
            );

        if (
            !toggleButton ||
            !passwordField
        ) {
            return;
        }

        toggleButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                const newType =
                    passwordField.getAttribute(
                        "type"
                    ) === "password"
                        ? "text"
                        : "password";

                passwordField.setAttribute(
                    "type",
                    newType
                );

                const icon =
                    toggleButton.querySelector(
                        "i"
                    );

                if (icon) {

                    icon.className =
                        newType === "password"
                            ? "far fa-eye-slash"
                            : "far fa-eye";

                }

            }
        );

    }


    setupPasswordToggle(
        "loginPasswordToggle",
        "loginPassword"
    );

    setupPasswordToggle(
        "signupPasswordToggle",
        "signupPassword"
    );

    setupPasswordToggle(
        "confirmPasswordToggle",
        "confirmPassword"
    );


    /* =====================================================
       VALIDATION
       ===================================================== */

    function validateEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            .test(email);

    }


    function validatePassword(password) {

        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
            .test(password);

    }


    /* =====================================================
       TRANSITION TO DASHBOARD
       ===================================================== */

    function transitionToDashboard(
        name,
        email
    ) {

        if (loadingSpinner) {

            loadingSpinner.classList.add(
                "active"
            );

        }

        setTimeout(function () {

            if (loadingSpinner) {

                loadingSpinner.classList.remove(
                    "active"
                );

            }

            if (loginPage) {

                loginPage.style.display =
                    "none";

            }

            if (dashboardPage) {

                dashboardPage.style.display =
                    "flex";

            }

            currentUser = {
                name: name,
                email: email
            };


            if (userNameDisplay) {

                userNameDisplay.textContent =
                    `Welcome, ${currentUser.name}`;

            }


            if (userAvatar) {

                userAvatar.textContent =
                    currentUser.name
                        .charAt(0)
                        .toUpperCase();

            }


            /*
             * ALWAYS START ON DASHBOARD
             */
            showDashboard();

        }, 1200);

    }


    /* =====================================================
       LOGIN
       ===================================================== */

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const email =
                    document.getElementById(
                        "loginEmail"
                    )?.value.trim();

                const password =
                    document.getElementById(
                        "loginPassword"
                    )?.value.trim();


                if (
                    !email ||
                    !password
                ) {

                    alert(
                        "Please fill in all fields"
                    );

                    return;

                }


                if (
                    !validateEmail(email)
                ) {

                    alert(
                        "Please enter a valid email address"
                    );

                    return;

                }


                const nameFromEmail =
                    email.split("@")[0];

                const formattedName =
                    nameFromEmail
                        .charAt(0)
                        .toUpperCase() +
                    nameFromEmail.slice(1);


                transitionToDashboard(
                    formattedName,
                    email
                );

            }
        );

    }


    /* =====================================================
       SIGNUP
       ===================================================== */

    if (signupForm) {

        signupForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const name =
                    document.getElementById(
                        "signupName"
                    )?.value.trim();

                const email =
                    document.getElementById(
                        "signupEmail"
                    )?.value.trim();

                const password =
                    document.getElementById(
                        "signupPassword"
                    )?.value;

                const confirmPassword =
                    document.getElementById(
                        "confirmPassword"
                    )?.value;

                const agreeTerms =
                    document.getElementById(
                        "agreeTerms"
                    )?.checked;


                if (
                    !name ||
                    !email ||
                    !password ||
                    !confirmPassword
                ) {

                    alert(
                        "Please fill in all required fields"
                    );

                    return;

                }


                if (
                    !validateEmail(email)
                ) {

                    alert(
                        "Please enter a valid email address"
                    );

                    return;

                }


                if (
                    !validatePassword(password)
                ) {

                    alert(
                        "Password must be at least 8 characters with uppercase, lowercase, and number"
                    );

                    return;

                }


                if (
                    password !==
                    confirmPassword
                ) {

                    alert(
                        "Passwords do not match"
                    );

                    return;

                }


                if (!agreeTerms) {

                    alert(
                        "Please agree to the Terms of Service and Privacy Policy"
                    );

                    return;

                }


                transitionToDashboard(
                    name,
                    email
                );

            }
        );

    }


    /* =====================================================
       SOCIAL LOGIN
       ===================================================== */

    document
        .querySelector(
            ".social-btn.google"
        )
        ?.addEventListener(
            "click",
            function () {

                transitionToDashboard(
                    "Google User",
                    "google.user@gmail.com"
                );

            }
        );


    document
        .querySelector(
            ".social-btn.facebook"
        )
        ?.addEventListener(
            "click",
            function () {

                transitionToDashboard(
                    "Facebook User",
                    "fb.user@facebook.com"
                );

            }
        );


    /* =====================================================
       DASHBOARD SEGMENTED CONTROL
       ===================================================== */

    const segments =
        document.querySelectorAll(
            ".segmented-control .segment"
        );

    segments.forEach(function (segment) {

        segment.addEventListener(
            "click",
            function () {

                segments.forEach(
                    function (s) {

                        s.classList.remove(
                            "active"
                        );

                    }
                );

                segment.classList.add(
                    "active"
                );

            }
        );

    });


    /* =====================================================
       DARK MODE
       ===================================================== */

    const themeMode =
        document.querySelector(
            ".theme-mode"
        );

    if (themeMode) {

        themeMode.addEventListener(
            "click",
            function () {

                document.body.classList.toggle(
                    "dark-theme"
                );

            }
        );

    }


    /* =====================================================
       FORGOT PASSWORD
       ===================================================== */

    const overlay =
        document.getElementById(
            "forgotPasswordOverlay"
        );

    const fpClose =
        document.getElementById(
            "fpClose"
        );

    const fpLink =
        document.getElementById(
            "forgotPasswordLink"
        );

    const panels = [

        document.getElementById(
            "fpPanel1"
        ),

        document.getElementById(
            "fpPanel2"
        ),

        document.getElementById(
            "fpPanel3"
        ),

        document.getElementById(
            "fpPanelSuccess"
        )

    ];

    const stepDots = [

        document.getElementById(
            "fpStep1Dot"
        ),

        document.getElementById(
            "fpStep2Dot"
        ),

        document.getElementById(
            "fpStep3Dot"
        )

    ];

    const stepLines =
        document.querySelectorAll(
            ".fp-step-line"
        );

    const fpEmail =
        document.getElementById(
            "fpEmail"
        );

    const fpEmailError =
        document.getElementById(
            "fpEmailError"
        );

    const fpSendOtpBtn =
        document.getElementById(
            "fpSendOtpBtn"
        );

    const fpBackToLogin =
        document.getElementById(
            "fpBackToLogin"
        );

    const fpEmailDisplay =
        document.getElementById(
            "fpEmailDisplay"
        );

    const fpDemoOtpDisplay =
        document.getElementById(
            "fpDemoOtpDisplay"
        );

    const otpInputs =
        Array.from(
            document.querySelectorAll(
                ".fp-otp-input"
            )
        );

    const fpOtpError =
        document.getElementById(
            "fpOtpError"
        );

    const fpCountdown =
        document.getElementById(
            "fpCountdown"
        );

    const fpResendLink =
        document.getElementById(
            "fpResendLink"
        );

    const fpVerifyOtpBtn =
        document.getElementById(
            "fpVerifyOtpBtn"
        );

    const fpBackStep1 =
        document.getElementById(
            "fpBackStep1"
        );

    const fpNewPassword =
        document.getElementById(
            "fpNewPassword"
        );

    const fpConfirmPass =
        document.getElementById(
            "fpConfirmPassword"
        );

    const fpPassError =
        document.getElementById(
            "fpPassError"
        );

    const fpResetBtn =
        document.getElementById(
            "fpResetBtn"
        );

    const fpGoLoginBtn =
        document.getElementById(
            "fpGoLoginBtn"
        );


    let generatedOtp = "";
    let countdownTimer = null;


    /* =====================================================
       OPEN MODAL
       ===================================================== */

    function openModal() {

        resetAll();

        if (overlay) {

            overlay.classList.add(
                "open"
            );

        }

    }


    /* =====================================================
       CLOSE MODAL
       ===================================================== */

    function closeModal() {

        if (overlay) {

            overlay.classList.remove(
                "open"
            );

        }

        clearInterval(
            countdownTimer
        );

    }


    /* =====================================================
       SHOW FORGOT PASSWORD PANEL
       ===================================================== */

    function showPanel(stepNumber) {

        panels.forEach(
            function (panel, index) {

                if (panel) {

                    panel.classList.toggle(
                        "active",
                        index ===
                        stepNumber - 1
                    );

                }

            }
        );


        stepDots.forEach(
            function (dot, index) {

                if (!dot) {
                    return;
                }

                dot.classList.remove(
                    "active",
                    "done"
                );


                if (
                    index + 1 <
                    stepNumber
                ) {

                    dot.classList.add(
                        "done"
                    );

                }

                else if (
                    index + 1 ===
                    stepNumber
                ) {

                    dot.classList.add(
                        "active"
                    );

                }

            }
        );


        stepLines.forEach(
            function (line, index) {

                line.classList.toggle(
                    "active",
                    stepNumber >
                    index + 1
                );

            }
        );

    }


    /* =====================================================
       RESET FORGOT PASSWORD
       ===================================================== */

    function resetAll() {

        clearInterval(
            countdownTimer
        );

        generatedOtp = "";


        if (fpEmail) {
            fpEmail.value = "";
        }

        if (fpNewPassword) {
            fpNewPassword.value = "";
        }

        if (fpConfirmPass) {
            fpConfirmPass.value = "";
        }


        otpInputs.forEach(
            function (input) {

                input.value = "";

                input.classList.remove(
                    "filled"
                );

            }
        );


        if (fpEmailError) {
            fpEmailError.textContent = "";
        }

        if (fpOtpError) {
            fpOtpError.textContent = "";
        }

        if (fpPassError) {
            fpPassError.textContent = "";
        }


        showPanel(1);

    }


    /* =====================================================
       OTP COUNTDOWN
       ===================================================== */

    function startCountdown(seconds) {

        clearInterval(
            countdownTimer
        );

        if (fpResendLink) {

            fpResendLink.style.display =
                "none";

        }

        if (!fpCountdown) {
            return;
        }

        fpCountdown.style.display =
            "inline";

        let remaining = seconds;

        fpCountdown.innerHTML =
            `Resend in <strong>${remaining}s</strong>`;


        countdownTimer =
            setInterval(
                function () {

                    remaining--;


                    if (
                        remaining <= 0
                    ) {

                        clearInterval(
                            countdownTimer
                        );

                        fpCountdown.style.display =
                            "none";


                        if (fpResendLink) {

                            fpResendLink.style.display =
                                "inline";

                        }

                    }

                    else {

                        fpCountdown.innerHTML =
                            `Resend in <strong>${remaining}s</strong>`;

                    }

                },
                1000
            );

    }


    /* =====================================================
       GENERATE OTP
       ===================================================== */

    function generateOtp() {

        generatedOtp =
            String(
                Math.floor(
                    100000 +
                    Math.random() *
                    900000
                )
            );


        if (fpDemoOtpDisplay) {

            fpDemoOtpDisplay.textContent =
                generatedOtp;

        }

    }


    /* =====================================================
       OTP INPUTS
       ===================================================== */

    otpInputs.forEach(
        function (input, index) {

            input.addEventListener(
                "input",
                function () {

                    input.value =
                        input.value
                            .replace(/\D/g, "")
                            .slice(-1);


                    input.classList.toggle(
                        "filled",
                        input.value !== ""
                    );


                    if (
                        input.value &&
                        index <
                        otpInputs.length - 1
                    ) {

                        otpInputs[
                            index + 1
                        ].focus();

                    }

                }
            );


            input.addEventListener(
                "keydown",
                function (event) {

                    if (
                        event.key ===
                            "Backspace" &&
                        !input.value &&
                        index > 0
                    ) {

                        otpInputs[
                            index - 1
                        ].focus();

                    }

                }
            );

        }
    );


    setupPasswordToggle(
        "fpNewPassToggle",
        "fpNewPassword"
    );

    setupPasswordToggle(
        "fpConfPassToggle",
        "fpConfirmPassword"
    );


    /* =====================================================
       SEND OTP
       ===================================================== */

    if (fpSendOtpBtn) {

        fpSendOtpBtn.addEventListener(
            "click",
            function () {

                const email =
                    fpEmail
                        ? fpEmail.value.trim()
                        : "";


                if (
                    !email ||
                    !validateEmail(email)
                ) {

                    if (fpEmailError) {

                        fpEmailError.textContent =
                            "Please enter a valid email address.";

                    }

                    return;

                }


                generateOtp();


                if (fpEmailDisplay) {

                    fpEmailDisplay.textContent =
                        email;

                }


                showPanel(2);

                startCountdown(60);

            }
        );

    }


    /* =====================================================
       VERIFY OTP
       ===================================================== */

    if (fpVerifyOtpBtn) {

        fpVerifyOtpBtn.addEventListener(
            "click",
            function () {

                const entered =
                    otpInputs
                        .map(
                            function (input) {

                                return input.value;

                            }
                        )
                        .join("");


                if (
                    entered !==
                    generatedOtp
                ) {

                    if (fpOtpError) {

                        fpOtpError.textContent =
                            "Invalid OTP. Please try again.";

                    }

                    return;

                }


                clearInterval(
                    countdownTimer
                );

                showPanel(3);

            }
        );

    }


    /* =====================================================
       RESET PASSWORD
       ===================================================== */

    if (fpResetBtn) {

        fpResetBtn.addEventListener(
            "click",
            function () {

                const newPwd =
                    fpNewPassword
                        ? fpNewPassword.value
                        : "";

                const confPwd =
                    fpConfirmPass
                        ? fpConfirmPass.value
                        : "";


                if (
                    !newPwd ||
                    newPwd.length < 8
                ) {

                    if (fpPassError) {

                        fpPassError.textContent =
                            "Password must be at least 8 characters.";

                    }

                    return;

                }


                if (
                    newPwd !==
                    confPwd
                ) {

                    if (fpPassError) {

                        fpPassError.textContent =
                            "Passwords do not match.";

                    }

                    return;

                }


                showPanel(4);

            }
        );

    }


    /* =====================================================
       FORGOT PASSWORD EVENTS
       ===================================================== */

    if (fpGoLoginBtn) {

        fpGoLoginBtn.addEventListener(
            "click",
            closeModal
        );

    }


    if (fpLink) {

        fpLink.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                openModal();

            }
        );

    }


    if (fpClose) {

        fpClose.addEventListener(
            "click",
            closeModal
        );

    }


    if (fpBackToLogin) {

        fpBackToLogin.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                closeModal();

            }
        );

    }


    if (fpBackStep1) {

        fpBackStep1.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                showPanel(1);

            }
        );

    }


    /* =====================================================
       CROPS PAGE INTERACTION
       ===================================================== */

    if (cropsPage) {

        /* ================================================
           CLOSE CROP ALERT
           ================================================ */

        const cropAlert =
            cropsPage.querySelector(
                ".crop-alert"
            );

        const cropAlertClose =
            cropsPage.querySelector(
                ".crop-alert-close"
            );


        if (
            cropAlert &&
            cropAlertClose
        ) {

            cropAlertClose.addEventListener(
                "click",
                function () {

                    cropAlert.style.transition =
                        "opacity .25s ease, transform .25s ease, max-height .3s ease";

                    cropAlert.style.opacity =
                        "0";

                    cropAlert.style.transform =
                        "translateY(-5px)";

                    cropAlert.style.maxHeight =
                        "0";

                    cropAlert.style.overflow =
                        "hidden";


                    setTimeout(
                        function () {

                            cropAlert.style.display =
                                "none";

                        },
                        300
                    );

                }
            );

        }


        /* ================================================
           ADD NEW CROP
           ================================================ */

        const addCropBtn =
            cropsPage.querySelector(
                ".add-crop-btn"
            );


        if (addCropBtn) {

            addCropBtn.addEventListener(
                "click",
                function () {

                    const cropName =
                        prompt(
                            "Enter the name of the new crop:"
                        );


                    if (
                        !cropName ||
                        !cropName.trim()
                    ) {

                        return;

                    }


                    alert(
                        cropName.trim() +
                        " has been selected to add as a new crop."
                    );

                }
            );

        }


        /* ================================================
           CROP ACTION BUTTONS
           ================================================ */

        const cropActionButtons =
            cropsPage.querySelectorAll(
                ".crop-actions button"
            );


        cropActionButtons.forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const cropRow =
                            this.closest(
                                ".crop-row"
                            );

                        if (!cropRow) {
                            return;
                        }


                        const cropHeading =
                            cropRow.querySelector(
                                ".crop-main h2"
                            );


                        let cropName =
                            "Crop";


                        if (cropHeading) {

                            cropName =
                                cropHeading.textContent
                                    .replace(
                                        /[🌾🌽🫘🌿🌱]/gu,
                                        ""
                                    )
                                    .trim();

                        }


                        const buttonText =
                            this.textContent.trim();


                        if (
                            buttonText.includes(
                                "View Details"
                            )
                        ) {

                            alert(
                                "Opening details for " +
                                cropName
                            );

                        }


                        else if (
                            buttonText.includes(
                                "AI Recommendations"
                            )
                        ) {

                            alert(
                                "AI Recommendations for " +
                                cropName +
                                " will be displayed here."
                            );

                        }


                        else if (
                            buttonText.includes(
                                "Irrigation Schedule"
                            )
                        ) {

                            alert(
                                "Opening irrigation schedule for " +
                                cropName
                            );

                        }


                        else if (
                            buttonText.includes(
                                "View Reports"
                            )
                        ) {

                            alert(
                                "Opening reports for " +
                                cropName
                            );

                        }

                    }
                );

            }
        );


        /* ================================================
           CROP PROGRESS RINGS
           ================================================ */

        const progressRings =
            cropsPage.querySelectorAll(
                ".progress-ring"
            );


        progressRings.forEach(
            function (ring) {

                const progress =
                    getComputedStyle(ring)
                        .getPropertyValue(
                            "--progress"
                        )
                        .trim();


                if (progress) {

                    ring.style.setProperty(
                        "--progress",
                        progress
                    );

                }

            }
        );


        /* ================================================
           CROP ROW HOVER
           ================================================ */

        const cropRows =
            cropsPage.querySelectorAll(
                ".crop-row"
            );


        cropRows.forEach(
            function (row) {

                row.addEventListener(
                    "mouseenter",
                    function () {

                        this.style.background =
                            "rgba(246,252,249,.75)";

                    }
                );


                row.addEventListener(
                    "mouseleave",
                    function () {

                        this.style.background =
                            "transparent";

                    }
                );

            }
        );


        /* ================================================
           CROP KPI HOVER
           ================================================ */

        const cropKpiCards =
            cropsPage.querySelectorAll(
                ".crop-kpi-card"
            );


        cropKpiCards.forEach(
            function (card) {

                card.addEventListener(
                    "mouseenter",
                    function () {

                        this.style.transform =
                            "translateY(-2px)";

                        this.style.boxShadow =
                            "0 7px 20px rgba(24,68,74,.09)";

                    }
                );


                card.addEventListener(
                    "mouseleave",
                    function () {

                        this.style.transform =
                            "translateY(0)";

                        this.style.boxShadow =
                            "0 4px 14px rgba(24,68,74,.055), inset 0 1px 0 rgba(255,255,255,.8)";

                    }
                );

            }
        );

    }


    /* =====================================================
       SMART IRRIGATION PAGE
       ===================================================== */

    if (false && irrigationPage) {

        /* ================================================
           LOW SOIL MOISTURE ALERT
           ================================================ */

        const alertBox =
            irrigationPage.querySelector(
                ".irrigation-alert"
            );

        const alertClose =
            irrigationPage.querySelector(
                ".irrigation-alert-close"
            );


        if (
            alertClose &&
            alertBox
        ) {

            alertClose.addEventListener(
                "click",
                function () {

                    alertBox.style.display =
                        "none";

                }
            );

        }


        /* ================================================
           PUMP CONTROL
           ON / OFF / AUTO
           ================================================ */

        const pumpButtons =
            irrigationPage.querySelectorAll(
                ".pump-btn"
            );

        const pumpStatus =
            irrigationPage.querySelector(
                ".pump-status"
            );


        pumpButtons.forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        pumpButtons.forEach(
                            function (btn) {

                                btn.classList.remove(
                                    "active"
                                );

                            }
                        );


                        button.classList.add(
                            "active"
                        );


                        const mode =
                            button.querySelector(
                                "strong"
                            );


                        if (!mode) {
                            return;
                        }


                        const selectedMode =
                            mode.textContent
                                .trim()
                                .toUpperCase();


                        if (!pumpStatus) {
                            return;
                        }


                        if (
                            selectedMode ===
                            "ON"
                        ) {

                            pumpStatus.innerHTML =
                                '<i class="fa-solid fa-circle"></i>' +
                                '<span>Current Status: ON &nbsp; | &nbsp; Water flowing to Field A (Wheat)</span>';

                            pumpStatus.style.background =
                                "#eaf9ef";

                            pumpStatus.style.color =
                                "#087c3e";

                        }


                        else if (
                            selectedMode ===
                            "OFF"
                        ) {

                            pumpStatus.innerHTML =
                                '<i class="fa-solid fa-circle"></i>' +
                                '<span>Current Status: OFF &nbsp; | &nbsp; Irrigation stopped</span>';

                            pumpStatus.style.background =
                                "#f1f3f4";

                            pumpStatus.style.color =
                                "#64748b";

                        }


                        else if (
                            selectedMode ===
                            "AUTO"
                        ) {

                            pumpStatus.innerHTML =
                                '<i class="fa-solid fa-circle"></i>' +
                                '<span>Current Status: AUTO &nbsp; | &nbsp; Running on schedule</span>';

                            pumpStatus.style.background =
                                "#eef4ff";

                            pumpStatus.style.color =
                                "#2563eb";

                        }

                    }
                );

            }
        );


        /* ================================================
           IRRIGATION TABS
           ================================================ */

        const irrigationTabs =
            irrigationPage.querySelectorAll(
                ".irrigation-tabs button"
            );


        irrigationTabs.forEach(
            function (tab) {

                tab.addEventListener(
                    "click",
                    function () {

                        irrigationTabs.forEach(
                            function (item) {

                                item.classList.remove(
                                    "active"
                                );

                            }
                        );


                        tab.classList.add(
                            "active"
                        );


                        const tabName =
                            tab.textContent.trim();


                        if (
                            tabName.includes(
                                "Manual"
                            )
                        ) {

                            showIrrigationMessage(
                                "Manual Control selected"
                            );

                        }

                        else if (
                            tabName.includes(
                                "AI"
                            )
                        ) {

                            showIrrigationMessage(
                                "AI Auto Schedule selected"
                            );

                        }

                        else if (
                            tabName.includes(
                                "Weather"
                            )
                        ) {

                            showIrrigationMessage(
                                "Weather Sync selected"
                            );

                        }

                    }
                );

            }
        );


        /* ================================================
           FIELD SELECTION
           ================================================ */

        const fieldChoices =
            irrigationPage.querySelectorAll(
                ".field-choice"
            );


        fieldChoices.forEach(
            function (field) {

                field.addEventListener(
                    "click",
                    function () {

                        fieldChoices.forEach(
                            function (item) {

                                item.classList.remove(
                                    "active"
                                );


                                const status =
                                    item.querySelector(
                                        "em"
                                    );


                                if (status) {

                                    status.textContent =
                                        "Inactive";

                                }

                            }
                        );


                        field.classList.add(
                            "active"
                        );


                        const status =
                            field.querySelector(
                                "em"
                            );


                        if (status) {

                            status.textContent =
                                "Active";

                        }


                        const fieldName =
                            field.querySelector(
                                "strong"
                            );


                        if (fieldName) {

                            showIrrigationMessage(
                                fieldName.textContent +
                                " selected"
                            );

                        }

                    }
                );

            }
        );


        /* ================================================
           QUICK PRESETS
           ================================================ */

        const presetButtons =
            irrigationPage.querySelectorAll(
                ".preset-grid button"
            );


        const durationInput =
            irrigationPage.querySelector(
                ".schedule-field input"
            );


        presetButtons.forEach(
            function (preset) {

                preset.addEventListener(
                    "click",
                    function () {

                        presetButtons.forEach(
                            function (item) {

                                item.classList.remove(
                                    "active"
                                );

                            }
                        );


                        preset.classList.add(
                            "active"
                        );


                        const durationText =
                            preset.querySelector(
                                "strong"
                            );


                        if (
                            durationText &&
                            durationInput
                        ) {

                            let value =
                                durationText.textContent
                                    .trim()
                                    .toLowerCase();


                            if (
                                value.includes(
                                    "15"
                                )
                            ) {

                                durationInput.value =
                                    "15";

                            }


                            if (
                                value.includes(
                                    "30"
                                )
                            ) {

                                durationInput.value =
                                    "30";

                            }


                            if (
                                value.includes(
                                    "45"
                                )
                            ) {

                                durationInput.value =
                                    "45";

                            }


                            if (
                                value.includes(
                                    "1 hour"
                                )
                            ) {

                                durationInput.value =
                                    "60";

                            }

                        }

                    }
                );

            }
        );


        /* ================================================
           DAY SELECTOR
           ================================================ */

        const dayButtons =
            irrigationPage.querySelectorAll(
                ".day-btn"
            );


        dayButtons.forEach(
            function (day) {

                day.addEventListener(
                    "click",
                    function () {

                        day.classList.toggle(
                            "active"
                        );

                    }
                );

            }
        );


        /* ================================================
           SMART IRRIGATION TOGGLES
           ================================================ */

        const featureItems =
            irrigationPage.querySelectorAll(
                ".feature-toggle-item"
            );


        featureItems.forEach(
            function (item) {

                const checkbox =
                    item.querySelector(
                        'input[type="checkbox"]'
                    );


                if (!checkbox) {
                    return;
                }


                checkbox.addEventListener(
                    "change",
                    function () {

                        const featureName =
                            item.querySelector(
                                "strong"
                            );


                        if (featureName) {

                            if (
                                checkbox.checked
                            ) {

                                showIrrigationMessage(
                                    featureName.textContent +
                                    " enabled"
                                );

                            }

                            else {

                                showIrrigationMessage(
                                    featureName.textContent +
                                    " disabled"
                                );

                            }

                        }

                    }
                );

            }
        );


        /* ================================================
           AI SUGGESTION
           ================================================ */

        const aiSuggestionButton =
            irrigationPage.querySelector(
                ".ai-suggestion-box button"
            );


        if (aiSuggestionButton) {

            aiSuggestionButton.addEventListener(
                "click",
                function () {

                    const irrigationDuration =
                        irrigationPage.querySelector(
                            ".schedule-field input"
                        );


                    if (
                        irrigationDuration
                    ) {

                        irrigationDuration.value =
                            "30";

                    }


                    presetButtons.forEach(
                        function (button) {

                            const text =
                                button.textContent
                                    .trim()
                                    .toLowerCase();


                            if (
                                text.includes(
                                    "30 mins"
                                )
                            ) {

                                button.classList.add(
                                    "active"
                                );

                            }

                            else {

                                button.classList.remove(
                                    "active"
                                );

                            }

                        }
                    );


                    showIrrigationMessage(
                        "AI suggestion applied — 30 minutes selected"
                    );

                }
            );

        }


        /* ================================================
           SAVE SCHEDULE
           ================================================ */

        const saveScheduleButton =
            irrigationPage.querySelector(
                ".save-schedule-btn"
            );


        if (saveScheduleButton) {

            saveScheduleButton.addEventListener(
                "click",
                function () {

                    const startTime =
                        irrigationPage.querySelector(
                            '.schedule-field input[type="time"]'
                        );


                    const duration =
                        irrigationPage.querySelector(
                            '.schedule-field input[type="number"]'
                        );


                    let message =
                        "Schedule saved successfully";


                    if (
                        duration &&
                        duration.value
                    ) {

                        message =
                            "Schedule saved — " +
                            duration.value +
                            " minutes";

                    }


                    showIrrigationMessage(
                        message
                    );

                }
            );

        }


        /* ================================================
           EMERGENCY STOP
           ================================================ */

        const emergencyButton =
            irrigationPage.querySelector(
                ".emergency-stop-btn"
            );


        if (emergencyButton) {

            emergencyButton.addEventListener(
                "click",
                function () {

                    pumpButtons.forEach(
                        function (button) {

                            button.classList.remove(
                                "active"
                            );


                            const buttonText =
                                button.querySelector(
                                    "strong"
                                );


                            if (
                                buttonText &&
                                buttonText.textContent
                                    .trim()
                                    .toUpperCase() ===
                                    "OFF"
                            ) {

                                button.classList.add(
                                    "active"
                                );

                            }

                        }
                    );


                    if (pumpStatus) {

                        pumpStatus.innerHTML =
                            '<i class="fa-solid fa-circle"></i>' +
                            '<span>Emergency Stop Active &nbsp; | &nbsp; Irrigation stopped</span>';

                        pumpStatus.style.background =
                            "#fff0f0";

                        pumpStatus.style.color =
                            "#dc2626";

                    }


                    showIrrigationMessage(
                        "Emergency Stop activated — irrigation stopped"
                    );

                }
            );

        }


        /* ================================================
           IRRIGATION MESSAGE
           ================================================ */

        function showIrrigationMessage(
            message
        ) {

            let messageBox =
                irrigationPage.querySelector(
                    ".irrigation-js-message"
                );


            if (!messageBox) {

                messageBox =
                    document.createElement(
                        "div"
                    );


                messageBox.className =
                    "irrigation-js-message";


                messageBox.style.position =
                    "fixed";

                messageBox.style.right =
                    "22px";

                messageBox.style.bottom =
                    "22px";

                messageBox.style.zIndex =
                    "99999";

                messageBox.style.padding =
                    "10px 16px";

                messageBox.style.borderRadius =
                    "8px";

                messageBox.style.background =
                    "#079447";

                messageBox.style.color =
                    "#ffffff";

                messageBox.style.fontSize =
                    "12px";

                messageBox.style.fontWeight =
                    "700";

                messageBox.style.boxShadow =
                    "0 6px 18px rgba(0,0,0,.15)";

                messageBox.style.transition =
                    "opacity .25s ease";


                document.body.appendChild(
                    messageBox
                );

            }


            messageBox.textContent =
                message;

            messageBox.style.opacity =
                "1";


            clearTimeout(
                messageBox._timer
            );


            messageBox._timer =
                setTimeout(
                    function () {

                        messageBox.style.opacity =
                            "0";

                    },
                    2200
                );

        }


        /* ================================================
           INITIAL PUMP STATE
           ================================================ */

        const initialPump =
            irrigationPage.querySelector(
                ".pump-btn.active"
            );


        if (
            !initialPump &&
            pumpButtons.length
        ) {

            pumpButtons[0].classList.add(
                "active"
            );

        }


        /* ================================================
           PREVENT EMPTY LINK JUMP
           ================================================ */

        const irrigationLinks =
            irrigationPage.querySelectorAll(
                "a[href='#']"
            );


        irrigationLinks.forEach(
            function (link) {

                link.addEventListener(
                    "click",
                    function (event) {

                        event.preventDefault();

                    }
                );

            }
        );

    }


    /* =====================================================
       INITIAL ACTIVE PAGE
       ===================================================== */

    if (dashboardPage) {

        if (
            dashboardPage.style.display !==
            "none"
        ) {

            showDashboard();

        }

    }


    /* =====================================================
       EXPOSE NAVIGATION FUNCTIONS
       ===================================================== */

    window.showDashboard =
        showDashboard;

    window.showWeather =
        showWeather;

    window.showCrops =
        showCrops;

    window.showIrrigation =
        showIrrigation;


});
/* =========================================================
   SMART IRRIGATION - COMPLETE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       1. IRRIGATION ALERT - CLOSE
       ===================================================== */

    const alertClose = document.querySelector(".irrigation-alert-close");
    const irrigationAlert = document.querySelector(".irrigation-alert");

    if (alertClose && irrigationAlert) {
        alertClose.addEventListener("click", function () {
            irrigationAlert.style.display = "none";
        });
    }


    /* =====================================================
       2. NEW SCHEDULE BUTTON
       ===================================================== */

    const newScheduleBtn = document.querySelector(".new-schedule-btn");

    if (newScheduleBtn) {
        newScheduleBtn.addEventListener("click", function () {

            const scheduleForm = document.querySelector(".schedule-form");

            if (scheduleForm) {
                scheduleForm.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                scheduleForm.classList.add("schedule-highlight");

                setTimeout(() => {
                    scheduleForm.classList.remove("schedule-highlight");
                }, 1500);
            }

            showIrrigationToast(
                "New schedule",
                "Configure your irrigation schedule below."
            );
        });
    }


    /* =====================================================
       3. IRRIGATION MODE TABS
       ===================================================== */

    const modeTabs = document.querySelectorAll(
        ".irrigation-mode-tabs button"
    );

    modeTabs.forEach(function (button, index) {

        button.addEventListener("click", function () {

            if (button.getAttribute("aria-label") === "Irrigation settings") {
                showIrrigationToast(
                    "Irrigation Settings",
                    "Settings panel opened."
                );
                return;
            }

            modeTabs.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const modeName = button.textContent.trim();

            showIrrigationToast(
                "Mode Changed",
                modeName + " selected."
            );
        });

    });


    /* =====================================================
       4. PUMP CONTROL
       ===================================================== */

    const pumpButtons = document.querySelectorAll(".pump-option");
    const currentStatusBanner = document.querySelector(
        ".current-status-banner"
    );

    pumpButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            pumpButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const strongText = button.querySelector("strong");
            const pumpMode = strongText
                ? strongText.textContent.trim()
                : "";

            if (!currentStatusBanner) return;

            if (pumpMode === "ON") {

                currentStatusBanner.innerHTML =
                    '<i class="fa-solid fa-circle"></i> ' +
                    'Current Status: ON <span>|</span> Water flowing to Field A (Wheat)';

                showIrrigationToast(
                    "Pump Started",
                    "Irrigation is now running."
                );

            } else if (pumpMode === "OFF") {

                currentStatusBanner.innerHTML =
                    '<i class="fa-solid fa-circle"></i> ' +
                    'Current Status: OFF <span>|</span> Irrigation stopped';

                showIrrigationToast(
                    "Pump Stopped",
                    "Irrigation has been stopped."
                );

            } else if (pumpMode === "AUTO") {

                currentStatusBanner.innerHTML =
                    '<i class="fa-solid fa-circle"></i> ' +
                    'Current Status: AUTO <span>|</span> Running according to schedule';

                showIrrigationToast(
                    "Auto Mode",
                    "Irrigation will run according to schedule."
                );
            }

        });

    });


    /* =====================================================
       5. DAY SELECTOR
       ===================================================== */

    const dayButtons = document.querySelectorAll(
        ".day-selector button"
    );

    dayButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            button.classList.toggle("selected");

        });

    });


    /* =====================================================
       6. QUICK PRESETS
       ===================================================== */

    const presetButtons = document.querySelectorAll(
        ".preset-grid button"
    );

    const durationSelect = document.querySelector(
        '.schedule-form label:nth-of-type(2) select'
    );

    presetButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            presetButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const presetText = button
                .querySelector("strong")
                ?.textContent
                .trim();

            if (durationSelect && presetText) {

                if (presetText.includes("15")) {
                    durationSelect.value = "15";
                }

                if (presetText.includes("30")) {
                    durationSelect.value = "30";
                }

                if (presetText.includes("45")) {
                    durationSelect.value = "45";
                }

                if (
                    presetText.includes("1 hour") ||
                    presetText.includes("1 Hour")
                ) {
                    durationSelect.value = "60";
                }
            }

            showIrrigationToast(
                "Preset Applied",
                presetText + " irrigation selected."
            );

        });

    });


    /* =====================================================
       7. AI SUGGESTION
       ===================================================== */

    const aiSuggestionButton = document.querySelector(
        ".ai-suggestion-box button"
    );

    if (aiSuggestionButton) {

        aiSuggestionButton.addEventListener("click", function () {

            if (durationSelect) {
                durationSelect.value = "30";
            }

            presetButtons.forEach(function (btn) {
                btn.classList.remove("active");

                const text = btn
                    .querySelector("strong")
                    ?.textContent
                    .trim();

                if (text === "30 mins") {
                    btn.classList.add("active");
                }
            });

            showIrrigationToast(
                "AI Suggestion Applied",
                "30 minutes of irrigation has been selected."
            );

        });

    }


    /* =====================================================
       8. SAVE SCHEDULE
       ===================================================== */

    const saveScheduleBtn = document.querySelector(
        ".save-schedule-btn"
    );

    if (saveScheduleBtn) {

        saveScheduleBtn.addEventListener("click", function () {

            const timeSelect = document.querySelector(
                ".schedule-form label:nth-of-type(1) select"
            );

            const fieldSelect = document.querySelector(
                ".schedule-form label:nth-of-type(3) select"
            );

            const selectedDays = [];

            dayButtons.forEach(function (day, index) {
                if (day.classList.contains("selected")) {
                    selectedDays.push(day.textContent.trim());
                }
            });

            if (
                !timeSelect ||
                !durationSelect ||
                !fieldSelect
            ) {
                return;
            }

            if (selectedDays.length === 0) {

                showIrrigationToast(
                    "Select Days",
                    "Please select at least one irrigation day."
                );

                return;
            }

            const scheduleData = {
                time: timeSelect.value,
                duration: durationSelect.value,
                field: fieldSelect.value,
                days: selectedDays
            };

            localStorage.setItem(
                "irrigationSchedule",
                JSON.stringify(scheduleData)
            );

            showIrrigationToast(
                "Schedule Saved",
                scheduleData.time +
                " • " +
                scheduleData.duration +
                " mins • " +
                scheduleData.field
            );

            saveScheduleBtn.innerHTML =
                '<i class="fa-solid fa-check"></i> Schedule Saved';

            setTimeout(function () {

                saveScheduleBtn.innerHTML =
                    '<i class="fa-regular fa-calendar-check"></i> Save Schedule';

            }, 2000);

        });

    }


    /* =====================================================
       9. LOAD SAVED SCHEDULE
       ===================================================== */

    const savedSchedule =
        localStorage.getItem("irrigationSchedule");

    if (savedSchedule) {

        try {

            const schedule =
                JSON.parse(savedSchedule);

            const timeSelect = document.querySelector(
                ".schedule-form label:nth-of-type(1) select"
            );

            const fieldSelect = document.querySelector(
                ".schedule-form label:nth-of-type(3) select"
            );

            if (timeSelect) {
                timeSelect.value = schedule.time;
            }

            if (durationSelect) {
                durationSelect.value = schedule.duration;
            }

            if (fieldSelect) {
                fieldSelect.value = schedule.field;
            }

        } catch (error) {

            console.error(
                "Unable to load irrigation schedule:",
                error
            );

        }

    }


    /* =====================================================
       10. FIELD SELECTION
       ===================================================== */

    const fieldChoices = document.querySelectorAll(
        ".field-choice"
    );

    fieldChoices.forEach(function (field) {

        field.addEventListener("click", function () {

            fieldChoices.forEach(function (item) {
                item.classList.remove("active");
            });

            field.classList.add("active");

            const fieldName =
                field.querySelector("strong")
                ?.textContent
                .trim();

            const cropName =
                field.querySelector("span")
                ?.textContent
                .trim();

            if (currentStatusBanner) {

                const pumpIsOn =
                    document.querySelector(
                        ".pump-option.active strong"
                    )?.textContent.trim() === "ON";

                if (pumpIsOn) {

                    currentStatusBanner.innerHTML =
                        '<i class="fa-solid fa-circle"></i> ' +
                        'Current Status: ON <span>|</span> Water flowing to ' +
                        fieldName +
                        " (" +
                        cropName +
                        ")";

                }

            }

            showIrrigationToast(
                "Field Selected",
                fieldName + " selected."
            );

        });

    });


    /* =====================================================
       11. SMART FEATURE TOGGLES
       ===================================================== */

    const featureToggles = document.querySelectorAll(
        ".feature-toggle-item input[type='checkbox']"
    );

    featureToggles.forEach(function (checkbox) {

        checkbox.addEventListener("change", function () {

            const featureItem =
                checkbox.closest(".feature-toggle-item");

            const featureName =
                featureItem?.querySelector("strong")
                ?.textContent
                .trim();

            if (checkbox.checked) {

                showIrrigationToast(
                    "Feature Enabled",
                    featureName + " is now enabled."
                );

            } else {

                showIrrigationToast(
                    "Feature Disabled",
                    featureName + " is now disabled."
                );

            }

        });

    });


    /* =====================================================
       12. EMERGENCY STOP
       ===================================================== */

    const emergencyStop =
        document.querySelector(".emergency-stop-btn");

    if (emergencyStop) {

        emergencyStop.addEventListener("click", function () {

            const confirmStop =
                window.confirm(
                    "Are you sure you want to stop irrigation immediately?"
                );

            if (!confirmStop) return;

            pumpButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            const offButton =
                Array.from(pumpButtons).find(function (btn) {
                    return btn
                        .querySelector("strong")
                        ?.textContent
                        .trim() === "OFF";
                });

            if (offButton) {
                offButton.classList.add("active");
            }

            if (currentStatusBanner) {

                currentStatusBanner.innerHTML =
                    '<i class="fa-solid fa-circle"></i> ' +
                    'Current Status: OFF <span>|</span> Emergency stop activated';

            }

            showIrrigationToast(
                "Emergency Stop",
                "Irrigation has been stopped immediately."
            );

        });

    }


    /* =====================================================
       13. VIEW FORECAST LINKS
       ===================================================== */

    const smallKpiLink =
        document.querySelector(".small-kpi-link");

    if (smallKpiLink) {

        smallKpiLink.addEventListener("click", function (event) {

            event.preventDefault();

            const weatherCard =
                document.querySelector(
                    ".weather-forecast-mini-card"
                );

            if (weatherCard) {

                weatherCard.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }

        });

    }


    /* =====================================================
       14. VIEW ALL / VIEW DETAILS LINKS
       ===================================================== */

    const irrigationLinks =
        document.querySelectorAll(
            ".irrigation-page a[href='#']"
        );

    irrigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const text =
                link.textContent.trim();

            showIrrigationToast(
                "Irrigation",
                text.replace("→", "").trim() +
                " selected."
            );

        });

    });


    /* =====================================================
       15. ANALYTICS DROPDOWNS
       ===================================================== */

    const analyticsSpans =
        document.querySelectorAll(
            ".analytics-header > span"
        );

    analyticsSpans.forEach(function (span) {

        span.style.cursor = "pointer";

        span.addEventListener("click", function () {

            showIrrigationToast(
                "Analytics",
                span.textContent.trim()
            );

        });

    });


    /* =====================================================
       16. DYNAMIC WATER USAGE UPDATE
       ===================================================== */

    function updateWaterUsage() {

        const usageValue =
            document.querySelector(
                ".irrigation-kpi-card:nth-child(2) .irrigation-kpi-copy strong"
            );

        if (!usageValue) return;

        // Keep existing value but allow future updates
        const currentUsage =
            parseInt(
                usageValue.textContent.replace(/[^\d]/g, "")
            );

        if (!isNaN(currentUsage)) {

            usageValue.dataset.usage =
                currentUsage;

        }

    }

    updateWaterUsage();


    /* =====================================================
       17. TOAST NOTIFICATION
       ===================================================== */

    function showIrrigationToast(title, message) {

        let toast =
            document.querySelector(".irrigation-toast");

        if (!toast) {

            toast =
                document.createElement("div");

            toast.className =
                "irrigation-toast";

            toast.innerHTML = `
                <div class="irrigation-toast-icon">
                    <i class="fa-solid fa-circle-check"></i>
                </div>

                <div class="irrigation-toast-content">
                    <strong></strong>
                    <span></span>
                </div>

                <button type="button" class="irrigation-toast-close">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            `;

            document.body.appendChild(toast);

            const closeBtn =
                toast.querySelector(
                    ".irrigation-toast-close"
                );

            closeBtn.addEventListener(
                "click",
                function () {

                    toast.classList.remove("show");

                }
            );

        }

        toast.querySelector(
            ".irrigation-toast-content strong"
        ).textContent = title;

        toast.querySelector(
            ".irrigation-toast-content span"
        ).textContent = message;

        toast.classList.add("show");

        clearTimeout(
            toast.hideTimer
        );

        toast.hideTimer =
            setTimeout(function () {

                toast.classList.remove("show");

            }, 3000);

    }


    /* =====================================================
       18. TOAST CSS
       Automatically added by JavaScript
       ===================================================== */

    if (!document.getElementById("irrigation-toast-style")) {

        const style =
            document.createElement("style");

        style.id =
            "irrigation-toast-style";

        style.textContent = `
            .irrigation-toast {
                position: fixed;
                right: 24px;
                bottom: 14px;
                z-index: 99999;
                display: flex;
                align-items: center;
                gap: 12px;
                min-width: 300px;
                max-width: 420px;
                padding: 14px 16px;
                background: #ffffff;
                border: 1px solid #e5e7eb;
                border-radius: 14px;
                box-shadow: 0 12px 35px rgba(0,0,0,.15);
                transform: translateY(25px);
                opacity: 0;
                pointer-events: none;
                transition: all .25s ease;
            }

            .irrigation-toast.show {
                transform: translateY(0);
                opacity: 1;
                pointer-events: auto;
            }

            .irrigation-toast-icon {
                width: 38px;
                height: 38px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: #e9f8ef;
                color: #16a34a;
                flex-shrink: 0;
            }

            .irrigation-toast-content {
                display: flex;
                flex-direction: column;
                gap: 3px;
                flex: 1;
            }

            .irrigation-toast-content strong {
                font-size: 14px;
                color: #172033;
            }

            .irrigation-toast-content span {
                font-size: 12px;
                color: #667085;
            }

            .irrigation-toast-close {
                border: 0;
                background: transparent;
                cursor: pointer;
                color: #98a2b3;
                font-size: 15px;
            }

            .schedule-highlight {
                animation: irrigationHighlight 1.5s ease;
            }

            @keyframes irrigationHighlight {
                0% {
                    transform: scale(1);
                }

                50% {
                    transform: scale(1.01);
                }

                100% {
                    transform: scale(1);
                }
            }
        `;

        document.head.appendChild(style);

    }


    /* =====================================================
       19. PREVENT EMPTY HASH NAVIGATION
       ===================================================== */

    document
        .querySelectorAll(".irrigation-page a[href='#']")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function (event) {
                    event.preventDefault();
                }
            );

        });


    /* =====================================================
       20. INITIALIZATION COMPLETE
       ===================================================== */

    console.log(
        "Smart Irrigation JavaScript initialized successfully."
    );

});
/* =========================================================
   AGRITECH - FIXED PAGE NAVIGATION
   DASHBOARD / WEATHER / CROPS / SMART IRRIGATION /
   AI CROP MONITORING
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       GLOBAL PAGE REFERENCES
       ===================================================== */

    const dashboardPage =
        document.getElementById("dashboardPage");

    const weatherPage =
        document.getElementById("weatherPage");

    const cropsPage =
        document.getElementById("cropsPage");

    const irrigationPage =
        document.getElementById("irrigationPage");

    const aiMonitoringPage =
        document.getElementById("aiMonitoringPage");

    const diseasePredictionPage =
        document.getElementById("diseasePredictionPage");

    const cropRecommendationPage =
        document.getElementById("cropRecommendationPage");


    /* =====================================================
       MAIN WRAPPER / SIDEBAR / NAVBAR
       ===================================================== */

    const mainWrapper =
        dashboardPage
            ? dashboardPage.querySelector(".main-wrapper")
            : null;

    const sidebar =
        dashboardPage
            ? dashboardPage.querySelector(".sidebar")
            : null;

    const navbar =
        dashboardPage
            ? dashboardPage.querySelector(".navbar")
            : null;


    /* =====================================================
       SIDEBAR NAVIGATION ITEMS
       ===================================================== */

    const navItems =
        document.querySelectorAll(
            ".sidebar .nav-item"
        );


    /* =====================================================
       HIDE PAGE
       ===================================================== */

    function hidePage(page) {

        if (!page) {
            return;
        }

        page.style.display = "none";
        page.style.visibility = "hidden";

        page.setAttribute(
            "aria-hidden",
            "true"
        );
    }


    /* =====================================================
       SHOW PAGE
       ===================================================== */

    function showPage(
        page,
        displayType = "block"
    ) {

        if (!page) {
            return;
        }

        page.style.display =
            displayType;

        page.style.visibility =
            "visible";

        page.setAttribute(
            "aria-hidden",
            "false"
        );
    }


    /* =====================================================
       GET ONLY DASHBOARD SECTIONS
       IMPORTANT:
       AI MONITORING MUST NOT BE PART OF DASHBOARD
       ===================================================== */

    function getDashboardSections() {

        if (!mainWrapper) {
            return [];
        }

        return Array.from(
            mainWrapper.children
        ).filter(function (element) {

            return (
                element !== navbar &&
                element !== weatherPage &&
                element !== cropsPage &&
                element !== irrigationPage &&
                element !== aiMonitoringPage &&
                element !== diseasePredictionPage &&
                element !== cropRecommendationPage
            );

        });

    }


    /* =====================================================
       REMOVE ALL PAGE MODES
       ===================================================== */

    function removePageModes() {

        if (!dashboardPage) {
            return;
        }

        dashboardPage.classList.remove(
            "weather-mode",
            "crops-mode",
            "irrigation-mode",
            "ai-monitoring-mode",
            "disease-mode"
        );

    }


    /* =====================================================
       HIDE ALL CONTENT PAGES
       ===================================================== */

    function hideAllPages() {

        /* Dashboard sections */
        getDashboardSections()
            .forEach(function (section) {

                section.style.display =
                    "none";

                section.style.visibility =
                    "hidden";

            });


        /* Other pages */
        hidePage(weatherPage);
        hidePage(cropsPage);
        hidePage(irrigationPage);
        hidePage(aiMonitoringPage);
        hidePage(diseasePredictionPage);
        hidePage(cropRecommendationPage);

    }


    /* =====================================================
       ACTIVE SIDEBAR ITEM
       ===================================================== */

    function setActiveNav(
        pageName
    ) {

        const target =
            pageName
                .trim()
                .toLowerCase();


        navItems.forEach(function (item) {

            item.classList.remove(
                "active"
            );

            const span =
                item.querySelector("span");

            if (!span) {
                return;
            }

            const label =
                span.textContent
                    .trim()
                    .toLowerCase();


            let isActive = false;


            /* Dashboard */
            if (
                target === "dashboard" &&
                label === "dashboard"
            ) {

                isActive = true;

            }


            /* Weather */
            else if (
                target === "weather" &&
                label === "weather"
            ) {

                isActive = true;

            }


            /* Crops */
            else if (
                target === "crops" &&
                label === "crops"
            ) {

                isActive = true;

            }


            /* Smart Irrigation */
            else if (
                target === "irrigation" &&
                (
                    label === "irrigation" ||
                    label === "smart irrigation"
                )
            ) {

                isActive = true;

            }


            /* AI Crop Monitoring */
            else if (
                target === "ai monitoring" &&
                (
                    label === "ai crop monitoring" ||
                    label === "ai monitoring" ||
                    label.includes(
                        "ai crop monitoring"
                    )
                )
            ) {

                isActive = true;

            }


            /* Disease Detection */
            else if (
                target === "disease detection" &&
                (
                    label === "disease detection" ||
                    label === "disease" ||
                    label.includes("disease")
                )
            ) {

                isActive = true;

            }


            if (isActive) {

                item.classList.add(
                    "active"
                );

            }

        });

    }


    /* =========================================================
       SHOW DASHBOARD
       ========================================================= */

    function showDashboard() {

        if (!dashboardPage) {
            return;
        }

        removePageModes();

        hidePage(weatherPage);
        hidePage(cropsPage);
        hidePage(irrigationPage);
        hidePage(aiMonitoringPage);
        hidePage(diseasePredictionPage);
        hidePage(cropRecommendationPage);


        /* Show dashboard sections */
        getDashboardSections()
            .forEach(function (section) {

                section.style.display = "";
                section.style.visibility = "";

            });


        /* Sidebar */
        if (sidebar) {
            sidebar.style.display = "";
        }


        /* Navbar */
        if (navbar) {
            navbar.style.display = "";
        }


        setActiveNav(
            "dashboard"
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =========================================================
       SHOW WEATHER
       ========================================================= */

    function showWeather() {

        if (
            !dashboardPage ||
            !weatherPage
        ) {
            return;
        }

        removePageModes();

        dashboardPage.classList.add(
            "weather-mode"
        );


        hideAllPages();


        /* Sidebar */
        if (sidebar) {
            sidebar.style.display = "";
        }


        /* Navbar */
        if (navbar) {
            navbar.style.display = "";
        }


        showPage(
            weatherPage,
            "block"
        );


        setActiveNav(
            "weather"
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =========================================================
       SHOW CROPS
       ========================================================= */

    function showCrops() {

        if (
            !dashboardPage ||
            !cropsPage
        ) {
            return;
        }

        removePageModes();

        dashboardPage.classList.add(
            "crops-mode"
        );


        hideAllPages();


        /* Sidebar */
        if (sidebar) {
            sidebar.style.display = "";
        }


        /*
         * Crops page uses its own layout.
         */
        if (navbar) {
            navbar.style.display = "none";
        }


        showPage(
            cropsPage,
            "block"
        );


        setActiveNav(
            "crops"
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =========================================================
       SHOW SMART IRRIGATION
       ========================================================= */

    function showIrrigation() {

        if (
            !dashboardPage ||
            !irrigationPage
        ) {
            return;
        }

        removePageModes();

        dashboardPage.classList.add(
            "irrigation-mode"
        );


        hideAllPages();


        /* Sidebar */
        if (sidebar) {
            sidebar.style.display = "";
        }


        /*
         * Smart Irrigation uses full page layout.
         */
        if (navbar) {
            navbar.style.display = "none";
        }


        showPage(
            irrigationPage,
            "block"
        );


        setActiveNav(
            "irrigation"
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =========================================================
       SHOW AI CROP MONITORING
       ========================================================= */

    function showAIMonitoring() {

        if (
            !dashboardPage ||
            !aiMonitoringPage
        ) {

            console.error(
                "ERROR: #aiMonitoringPage was not found in HTML."
            );

            return;

        }


        console.log(
            "Opening AI Crop Monitoring..."
        );


        removePageModes();

        dashboardPage.classList.add(
            "ai-monitoring-mode"
        );


        /* Hide everything else */
        hideAllPages();


        /* Sidebar stays visible */
        if (sidebar) {
            sidebar.style.display = "";
        }


        /*
         * AI Monitoring page is a full-page view.
         */
        if (navbar) {
            navbar.style.display = "none";
        }


        /* IMPORTANT */
        showPage(
            aiMonitoringPage,
            "block"
        );


        /* Active sidebar */
        setActiveNav(
            "ai monitoring"
        );


        /* Go to top */
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });


        console.log(
            "AI Crop Monitoring opened successfully."
        );

    }


    /* =========================================================
       SHOW DISEASE DETECTION
       ========================================================= */

    function showDiseaseDetection() {

        if (
            !dashboardPage ||
            !diseasePredictionPage
        ) {

            console.error(
                "ERROR: #diseasePredictionPage was not found in HTML."
            );

            return;

        }


        console.log(
            "Opening Disease Detection..."
        );


        removePageModes();

        dashboardPage.classList.add(
            "disease-mode"
        );


        /* Hide everything else */
        hideAllPages();


        /* Sidebar stays visible */
        if (sidebar) {
            sidebar.style.display = "";
        }


        /* Disease page is full-page layout */
        if (navbar) {
            navbar.style.display = "none";
        }


        /* IMPORTANT: Show the disease page */
        showPage(
            diseasePredictionPage,
            "block"
        );


        /* Active sidebar highlight */
        setActiveNav(
            "disease detection"
        );


        /* Scroll to top */
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });


        console.log(
            "Disease Detection page opened successfully."
        );

    }


    /* =========================================================
       SIDEBAR CLICK HANDLER
       ========================================================= */

    navItems.forEach(function (item) {

        item.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();


                const span =
                    item.querySelector(
                        "span"
                    );


                if (!span) {
                    return;
                }


                const label =
                    span.textContent
                        .trim()
                        .toLowerCase();


                console.log(
                    "Navigation:",
                    label
                );


                /* ================================
                   DASHBOARD
                   ================================ */

                if (
                    label === "dashboard"
                ) {

                    showDashboard();
                    return;

                }


                /* ================================
                   WEATHER
                   ================================ */

                if (
                    label === "weather"
                ) {

                    showWeather();
                    return;

                }


                /* ================================
                   CROPS
                   ================================ */

                if (
                    label === "crops"
                ) {

                    showCrops();
                    return;

                }


                /* ================================
                   SMART IRRIGATION
                   ================================ */

                if (
                    label === "irrigation" ||
                    label === "smart irrigation"
                ) {

                    showIrrigation();
                    return;

                }


                /* ================================
                   AI CROP MONITORING
                   ================================ */

                if (
                    label === "ai crop monitoring" ||
                    label === "ai monitoring" ||
                    label.includes(
                        "ai crop monitoring"
                    )
                ) {

                    showAIMonitoring();
                    return;

                }


                /* ================================
                   DISEASE DETECTION
                   ================================ */

                if (
                    label === "disease detection" ||
                    label === "disease" ||
                    label.includes("disease")
                ) {

                    showDiseaseDetection();
                    return;

                }

            }
        );

    });


    /* =========================================================
       INITIAL PAGE STATE
       ========================================================= */

    hidePage(weatherPage);
    hidePage(cropsPage);
    hidePage(irrigationPage);
    hidePage(aiMonitoringPage);
    hidePage(diseasePredictionPage);


    getDashboardSections()
        .forEach(function (section) {

            section.style.display = "";
            section.style.visibility = "";

        });


    removePageModes();


    /* =========================================================
       EXPOSE FUNCTIONS
       ========================================================= */

    window.showDashboard =
        showDashboard;

    window.showWeather =
        showWeather;

    window.showCrops =
        showCrops;

    window.showIrrigation =
        showIrrigation;

    window.showAIMonitoring =
        showAIMonitoring;

    window.showDiseaseDetection =
        showDiseaseDetection;

    /* =========================================================
       DEBUG CHECK
       ========================================================= */

    console.log(
        "========================================"
    );

    console.log(
        "AGRITECH NAVIGATION INITIALIZED"
    );

    console.log(
        "AI Monitoring Page:",
        aiMonitoringPage
            ? "FOUND"
            : "NOT FOUND"
    );

    console.log(
        "========================================"
    );

});


/* =========================================================
   DISEASE DETECTION / PREDICTION PAGE — COMPLETE JAVASCRIPT
   Handles all interactions for the Disease Detection page.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       REFERENCE: DISEASE PREDICTION PAGE
       ===================================================== */

    const diseasePredictionPage =
        document.getElementById("diseasePredictionPage");


    /*
     * All disease page logic is scoped inside this guard.
     * If the page element does not exist, nothing runs.
     */
    if (!diseasePredictionPage) {
        return;
    }


    /* =====================================================
       1. DISEASE TABS NAVIGATION
       Switch between Overview, Image Analysis, etc.
       ===================================================== */

    const diseaseTabs =
        diseasePredictionPage.querySelectorAll(
            ".disease-tab"
        );

    diseaseTabs.forEach(function (tab) {

        tab.addEventListener("click", function (event) {

            event.preventDefault();

            /* Deactivate all tabs */
            diseaseTabs.forEach(function (t) {
                t.classList.remove("active");
            });

            /* Activate clicked tab */
            tab.classList.add("active");

            const tabName = tab.textContent
                .replace(/\s+/g, " ")
                .trim()
                .replace(/NEW/i, "")
                .trim();

            showDiseaseToast(
                "Tab Selected",
                tabName + " view opened."
            );

        });

    });


    /* =====================================================
       2. SCAN NEW IMAGE BUTTON
       ===================================================== */

    const scanBtn =
        diseasePredictionPage.querySelector(
            ".disease-scan-btn"
        );

    if (scanBtn) {

        scanBtn.addEventListener("click", function () {

            /* Trigger hidden file input if it exists */
            const fileInput =
                diseasePredictionPage.querySelector(
                    ".disease-file-input"
                );

            if (fileInput) {
                fileInput.click();
            } else {
                /* Open the upload zone visually */
                const uploadZone =
                    diseasePredictionPage.querySelector(
                        ".disease-upload-zone"
                    );

                if (uploadZone) {
                    uploadZone.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                    uploadZone.classList.add("highlighted");

                    setTimeout(function () {
                        uploadZone.classList.remove("highlighted");
                    }, 1800);
                }

                showDiseaseToast(
                    "Upload Image",
                    "Drag & drop or click the upload zone to scan a leaf."
                );
            }

        });

    }


    /* =====================================================
       3. IMAGE UPLOAD / DRAG-AND-DROP ZONE
       ===================================================== */

    const uploadZone =
        diseasePredictionPage.querySelector(
            ".disease-upload-zone"
        );

    const fileInput =
        diseasePredictionPage.querySelector(
            ".disease-file-input"
        );

    const uploadPreview =
        diseasePredictionPage.querySelector(
            ".disease-upload-preview"
        );

    const analyzeBtn =
        diseasePredictionPage.querySelector(
            ".disease-analyze-btn"
        );

    const uploadPlaceholder =
        diseasePredictionPage.querySelector(
            ".disease-upload-placeholder"
        );

    let selectedFile = null;


    /* Click on upload zone triggers file picker */
    if (uploadZone) {

        uploadZone.addEventListener("click", function () {

            if (fileInput) {
                fileInput.click();
            }

        });


        /* Drag-over styling */
        uploadZone.addEventListener("dragover", function (event) {

            event.preventDefault();
            uploadZone.classList.add("drag-over");

        });

        uploadZone.addEventListener("dragleave", function () {

            uploadZone.classList.remove("drag-over");

        });

        /* Drop handling */
        uploadZone.addEventListener("drop", function (event) {

            event.preventDefault();
            uploadZone.classList.remove("drag-over");

            const files = event.dataTransfer.files;

            if (files && files.length > 0) {
                handleImageFile(files[0]);
            }

        });

    }


    /* File input change */
    if (fileInput) {

        fileInput.addEventListener("change", function () {

            if (fileInput.files && fileInput.files.length > 0) {
                handleImageFile(fileInput.files[0]);
            }

        });

    }


    /* Handle selected image file */
    function handleImageFile(file) {

        if (!file) {
            return;
        }


        /* Validate image type */
        if (!file.type.startsWith("image/")) {

            showDiseaseToast(
                "Invalid File",
                "Please upload a valid image file (JPG, PNG, WebP)."
            );

            return;

        }


        selectedFile = file;


        /* Show preview if preview element exists */
        if (uploadPreview) {

            const reader = new FileReader();

            reader.onload = function (event) {

                uploadPreview.src = event.target.result;
                uploadPreview.style.display = "block";

                if (uploadPlaceholder) {
                    uploadPlaceholder.style.display = "none";
                }

            };

            reader.readAsDataURL(file);

        }


        /* Enable analyze button */
        if (analyzeBtn) {

            analyzeBtn.disabled = false;
            analyzeBtn.classList.add("ready");

        }


        showDiseaseToast(
            "Image Loaded",
            file.name + " ready for AI analysis."
        );

    }


    /* =====================================================
       4. ANALYZE / RUN AI SCAN BUTTON
       ===================================================== */

    if (analyzeBtn) {

        analyzeBtn.addEventListener("click", function () {

            if (!selectedFile) {

                showDiseaseToast(
                    "No Image",
                    "Please upload a leaf image before running analysis."
                );

                return;

            }


            /* Show loading state */
            const originalText = analyzeBtn.innerHTML;

            analyzeBtn.innerHTML =
                '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing...';

            analyzeBtn.disabled = true;


            /* Simulate AI analysis delay */
            setTimeout(function () {

                /* Restore button */
                analyzeBtn.innerHTML = originalText;
                analyzeBtn.disabled = false;


                /* Show mock result */
                showMockAnalysisResult();


                showDiseaseToast(
                    "Analysis Complete",
                    "Disease prediction results are ready."
                );

            }, 2500);

        });

    }


    /* Show a mock analysis result panel */
    function showMockAnalysisResult() {

        const resultPanel =
            diseasePredictionPage.querySelector(
                ".disease-result-panel"
            );

        if (!resultPanel) {
            return;
        }


        const resultTitle =
            resultPanel.querySelector(
                ".disease-result-name"
            );

        const resultConf =
            resultPanel.querySelector(
                ".disease-result-confidence"
            );

        const resultDesc =
            resultPanel.querySelector(
                ".disease-result-desc"
            );


        const mockDiseases = [
            {
                name: "Leaf Blight",
                confidence: "94.7%",
                desc: "Caused by Alternaria solani. Affects tomatoes and potatoes. Apply copper-based fungicide and remove infected leaves."
            },
            {
                name: "Powdery Mildew",
                confidence: "88.2%",
                desc: "Fungal infection visible as white powdery patches on leaves. Treat with neem oil or sulfur-based fungicide."
            },
            {
                name: "Mosaic Virus",
                confidence: "79.4%",
                desc: "Viral infection spread by aphids. Remove infected plants and control aphid populations to prevent spread."
            },
            {
                name: "Healthy Plant",
                confidence: "98.1%",
                desc: "No disease detected. Plant appears healthy. Continue regular monitoring and preventive care."
            }
        ];


        const mock =
            mockDiseases[
                Math.floor(Math.random() * mockDiseases.length)
            ];


        if (resultTitle) {
            resultTitle.textContent = mock.name;
        }

        if (resultConf) {
            resultConf.textContent = "Confidence: " + mock.confidence;
        }

        if (resultDesc) {
            resultDesc.textContent = mock.desc;
        }


        /* Show the panel */
        resultPanel.style.display = "block";
        resultPanel.style.opacity = "0";

        setTimeout(function () {
            resultPanel.style.transition = "opacity 0.4s ease";
            resultPanel.style.opacity = "1";
        }, 50);


        resultPanel.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    }


    /* =====================================================
       5. DISEASE ALERT CLOSE BUTTON
       ===================================================== */

    const diseaseAlertClose =
        diseasePredictionPage.querySelector(
            ".disease-alert-close"
        );

    const diseaseAlert =
        diseasePredictionPage.querySelector(
            ".disease-alert"
        );

    if (diseaseAlertClose && diseaseAlert) {

        diseaseAlertClose.addEventListener("click", function () {

            diseaseAlert.style.transition =
                "opacity 0.3s ease, max-height 0.35s ease";

            diseaseAlert.style.opacity = "0";
            diseaseAlert.style.maxHeight = "0";
            diseaseAlert.style.overflow = "hidden";


            setTimeout(function () {
                diseaseAlert.style.display = "none";
            }, 350);

        });

    }


    /* =====================================================
       6. DISEASE LIBRARY CARDS — CLICK TO EXPAND
       ===================================================== */

    const diseaseCards =
        diseasePredictionPage.querySelectorAll(
            ".disease-library-card"
        );

    diseaseCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const diseaseName =
                card.querySelector("h4, strong, .disease-card-name");

            const name =
                diseaseName
                    ? diseaseName.textContent.trim()
                    : "Disease";

            showDiseaseToast(
                "Disease Library",
                "Viewing details for " + name + "."
            );

        });

    });


    /* =====================================================
       7. TREATMENT GUIDE BUTTONS
       ===================================================== */

    const treatmentButtons =
        diseasePredictionPage.querySelectorAll(
            ".disease-treatment-btn, .treatment-apply-btn"
        );

    treatmentButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const treatmentName =
                button.closest(".treatment-item, .disease-treatment-card")
                    ?.querySelector("h4, strong")
                    ?.textContent
                    .trim()
                || "Treatment";

            showDiseaseToast(
                "Treatment Applied",
                treatmentName + " treatment plan saved."
            );

        });

    });


    /* =====================================================
       8. FIELD SCAN BUTTONS
       ===================================================== */

    const fieldScanButtons =
        diseasePredictionPage.querySelectorAll(
            ".disease-field-scan-btn, .field-scan-start"
        );

    fieldScanButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const originalText = button.innerHTML;

            button.innerHTML =
                '<i class="fa-solid fa-spinner fa-spin"></i> Scanning...';

            button.disabled = true;


            setTimeout(function () {

                button.innerHTML = originalText;
                button.disabled = false;

                showDiseaseToast(
                    "Field Scan Complete",
                    "Scan finished. No critical issues found in selected zone."
                );

            }, 3000);

        });

    });


    /* =====================================================
       9. DRONE SCAN BUTTON
       ===================================================== */

    const droneScanBtn =
        diseasePredictionPage.querySelector(
            ".drone-scan-btn, .disease-drone-btn"
        );

    if (droneScanBtn) {

        droneScanBtn.addEventListener("click", function () {

            const originalText = droneScanBtn.innerHTML;

            droneScanBtn.innerHTML =
                '<i class="fa-solid fa-spinner fa-spin"></i> Launching Drone...';

            droneScanBtn.disabled = true;


            setTimeout(function () {

                droneScanBtn.innerHTML = originalText;
                droneScanBtn.disabled = false;

                showDiseaseToast(
                    "Drone Scan",
                    "Drone scan initiated. Results will appear in 2-3 minutes."
                );

            }, 2000);

        });

    }


    /* =====================================================
       10. REPORT DOWNLOAD BUTTON
       ===================================================== */

    const reportDownloadBtn =
        diseasePredictionPage.querySelector(
            ".disease-download-report, .disease-report-btn"
        );

    if (reportDownloadBtn) {

        reportDownloadBtn.addEventListener("click", function () {

            showDiseaseToast(
                "Report Downloaded",
                "Disease detection report saved as PDF."
            );

        });

    }


    /* =====================================================
       11. BACK TO DASHBOARD BUTTON
       ===================================================== */

    const backToDashboardBtn =
        diseasePredictionPage.querySelector(
            ".disease-back-btn, .back-to-dashboard"
        );

    if (backToDashboardBtn) {

        backToDashboardBtn.addEventListener("click", function (event) {

            event.preventDefault();

            /* Use global navigation function if available */
            if (typeof window.showDashboard === "function") {
                window.showDashboard();
            }

        });

    }


    /* =====================================================
       12. PREVENT EMPTY HASH NAVIGATION
       ===================================================== */

    const diseaseLinks =
        diseasePredictionPage.querySelectorAll(
            "a[href='#']"
        );

    diseaseLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {
            event.preventDefault();
        });

    });


    /* =====================================================
       13. DISEASE KPI CARDS — HOVER EFFECTS
       ===================================================== */

    const diseaseKpiCards =
        diseasePredictionPage.querySelectorAll(
            ".disease-kpi-card"
        );

    diseaseKpiCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.style.transform = "translateY(-3px)";
            card.style.transition = "transform 0.22s ease, box-shadow 0.22s ease";
            card.style.boxShadow = "0 8px 24px rgba(0,0,0,0.10)";

        });

        card.addEventListener("mouseleave", function () {

            card.style.transform = "translateY(0)";
            card.style.boxShadow = "";

        });

    });


    /* =====================================================
       14. DISEASE DETECTION ALERTS LIST — ACTION BUTTONS
       ===================================================== */

    const diseaseAlertItems =
        diseasePredictionPage.querySelectorAll(
            ".disease-alert-item"
        );

    diseaseAlertItems.forEach(function (item) {

        const treatBtn =
            item.querySelector(
                ".alert-treat-btn, button"
            );

        if (treatBtn) {

            treatBtn.addEventListener("click", function (event) {

                event.stopPropagation();

                const alertTitle =
                    item.querySelector("strong")
                        ?.textContent
                        .trim()
                    || "Disease";

                showDiseaseToast(
                    "Treatment Started",
                    "Opening treatment plan for " + alertTitle + "."
                );

            });

        }

    });


    /* =====================================================
       15. DISEASE TOAST NOTIFICATION SYSTEM
       ===================================================== */

    function showDiseaseToast(title, message) {

        let toast =
            document.querySelector(".disease-toast");

        if (!toast) {

            toast = document.createElement("div");
            toast.className = "disease-toast";

            toast.innerHTML = `
                <div class="disease-toast-icon">
                    <i class="fa-solid fa-bug"></i>
                </div>
                <div class="disease-toast-content">
                    <strong></strong>
                    <span></span>
                </div>
                <button type="button" class="disease-toast-close">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            `;

            document.body.appendChild(toast);

            const closeBtn =
                toast.querySelector(".disease-toast-close");

            closeBtn.addEventListener("click", function () {
                toast.classList.remove("show");
            });

        }


        toast.querySelector(
            ".disease-toast-content strong"
        ).textContent = title;

        toast.querySelector(
            ".disease-toast-content span"
        ).textContent = message;


        toast.classList.add("show");

        clearTimeout(toast._hideTimer);

        toast._hideTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 3500);

    }


    /* =====================================================
       16. INJECT DISEASE TOAST CSS (auto-injected)
       ===================================================== */

    if (!document.getElementById("disease-toast-style")) {

        const style = document.createElement("style");
        style.id = "disease-toast-style";

        style.textContent = `
            .disease-toast {
                position: fixed;
                right: 24px;
                bottom: 24px;
                z-index: 99998;
                display: flex;
                align-items: center;
                gap: 12px;
                min-width: 300px;
                max-width: 420px;
                padding: 14px 16px;
                background: #ffffff;
                border: 1px solid #e5e7eb;
                border-radius: 14px;
                box-shadow: 0 12px 35px rgba(0,0,0,.14);
                transform: translateY(25px);
                opacity: 0;
                pointer-events: none;
                transition: all .28s ease;
            }

            .disease-toast.show {
                transform: translateY(0);
                opacity: 1;
                pointer-events: auto;
            }

            .disease-toast-icon {
                width: 38px;
                height: 38px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: #fff1e8;
                color: #ea580c;
                flex-shrink: 0;
                font-size: 16px;
            }

            .disease-toast-content {
                display: flex;
                flex-direction: column;
                gap: 3px;
                flex: 1;
            }

            .disease-toast-content strong {
                font-size: 13px;
                font-weight: 700;
                color: #172033;
            }

            .disease-toast-content span {
                font-size: 12px;
                color: #667085;
            }

            .disease-toast-close {
                border: 0;
                background: transparent;
                cursor: pointer;
                color: #98a2b3;
                font-size: 15px;
                line-height: 1;
            }

            .disease-upload-zone.drag-over {
                border-color: #16a34a !important;
                background: #f0fdf4 !important;
                transform: scale(1.01);
                transition: all 0.2s ease;
            }

            .disease-upload-zone.highlighted {
                box-shadow: 0 0 0 3px rgba(22,163,74,0.35);
                animation: diseaseHighlightPulse 1.8s ease;
            }

            @keyframes diseaseHighlightPulse {
                0%   { box-shadow: 0 0 0 0 rgba(22,163,74,0.4); }
                50%  { box-shadow: 0 0 0 8px rgba(22,163,74,0.1); }
                100% { box-shadow: 0 0 0 0 rgba(22,163,74,0); }
            }
        `;

        document.head.appendChild(style);

    }


    /* =====================================================
       17. INITIALIZATION LOG
       ===================================================== */

    console.log(
        "Disease Detection JavaScript initialized successfully."
    );

});
/* =========================================================
   AGRITECH - CROP RECOMMENDATION
   COMPLETE JAVASCRIPT INTEGRATION
   Add this entire block at the END of final script.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       PAGE REFERENCES
       ===================================================== */

    const dashboardPage =
        document.getElementById("dashboardPage");

    const cropRecommendationPage =
        document.getElementById(
            "cropRecommendationPage"
        );

    const weatherPage =
        document.getElementById("weatherPage");

    const cropsPage =
        document.getElementById("cropsPage");

    const irrigationPage =
        document.getElementById("irrigationPage");

    const aiMonitoringPage =
        document.getElementById("aiMonitoringPage");

    const diseasePredictionPage =
        document.getElementById(
            "diseasePredictionPage"
        );


    /* =====================================================
       BASIC VALIDATION
       ===================================================== */

    if (!dashboardPage) {
        console.error(
            "Crop Recommendation: #dashboardPage not found."
        );
        return;
    }

    if (!cropRecommendationPage) {
        console.error(
            "Crop Recommendation: #cropRecommendationPage not found."
        );
        return;
    }


    /* =====================================================
       MAIN WRAPPER
       ===================================================== */

    const mainWrapper =
        dashboardPage.querySelector(
            ".main-wrapper"
        );


    /* =====================================================
       SIDEBAR
       ===================================================== */

    const sidebar =
        dashboardPage.querySelector(
            ".sidebar"
        );


    /* =====================================================
       NAVBAR
       ===================================================== */

    const navbar =
        dashboardPage.querySelector(
            ".navbar"
        );


    /* =====================================================
       SIDEBAR ITEMS
       ===================================================== */

    const navItems =
        document.querySelectorAll(
            ".sidebar .nav-item"
        );


    /* =====================================================
       HIDE PAGE
       ===================================================== */

    function hideCropPage(page) {

        if (!page) {
            return;
        }

        page.style.display = "none";
        page.style.visibility = "hidden";

        page.setAttribute(
            "aria-hidden",
            "true"
        );

    }


    /* =====================================================
       SHOW PAGE
       ===================================================== */

    function showCropPage(page) {

        if (!page) {
            return;
        }

        page.style.display = "block";
        page.style.visibility = "visible";

        page.setAttribute(
            "aria-hidden",
            "false"
        );

    }


    /* =====================================================
       GET DASHBOARD SECTIONS
       ===================================================== */

    function getCropDashboardSections() {

        if (!mainWrapper) {
            return [];
        }

        return Array.from(
            mainWrapper.children
        ).filter(function (element) {

            return (
                element !== navbar &&
                element !== weatherPage &&
                element !== cropsPage &&
                element !== irrigationPage &&
                element !== aiMonitoringPage &&
                element !== diseasePredictionPage &&
                element !== cropRecommendationPage
            );

        });

    }


    /* =====================================================
       HIDE ALL PAGES
       ===================================================== */

    function hideAllCropPages() {

        /* Hide dashboard sections */

        getCropDashboardSections()
            .forEach(function (section) {

                section.style.display = "none";
                section.style.visibility = "hidden";

            });


        /* Hide other pages */

        hideCropPage(weatherPage);
        hideCropPage(cropsPage);
        hideCropPage(irrigationPage);
        hideCropPage(aiMonitoringPage);
        hideCropPage(diseasePredictionPage);
        hideCropPage(cropRecommendationPage);

    }


    /* =====================================================
       SET ACTIVE SIDEBAR
       ===================================================== */

    function setCropRecommendationActive() {

        navItems.forEach(function (item) {

            item.classList.remove(
                "active"
            );

            const span =
                item.querySelector(
                    "span"
                );

            if (!span) {
                return;
            }

            const label =
                span.textContent
                    .trim()
                    .toLowerCase();


            /* Recommendation labels */

            if (
                label === "recommendations" ||
                label === "recommendation" ||
                label === "crop recommendation" ||
                label === "crop recommendations"
            ) {

                item.classList.add(
                    "active"
                );

            }

        });

    }


    /* =====================================================
       SHOW CROP RECOMMENDATION
       ===================================================== */

    function showCropRecommendation() {

        console.log(
            "Opening Crop Recommendation..."
        );


        /* Remove previous modes */

        dashboardPage.classList.remove(
            "weather-mode",
            "crops-mode",
            "irrigation-mode",
            "ai-monitoring-mode",
            "disease-mode",
            "crop-recommendation-mode"
        );


        /* Add recommendation mode */

        dashboardPage.classList.add(
            "crop-recommendation-mode"
        );


        /* Hide everything */

        hideAllCropPages();


        /* Sidebar remains visible */

        if (sidebar) {

            sidebar.style.display = "";

        }


        /* Recommendation page uses full layout */

        if (navbar) {

            navbar.style.display = "none";

        }


        /* Show recommendation page */

        showCropPage(
            cropRecommendationPage
        );


        /* Active sidebar */

        setCropRecommendationActive();


        /* Scroll to top */

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });


        console.log(
            "Crop Recommendation opened successfully."
        );

    }


    /* =====================================================
       SIDEBAR CLICK HANDLER
       ===================================================== */

    navItems.forEach(function (item) {

        item.addEventListener(
            "click",
            function (event) {

                const span =
                    item.querySelector(
                        "span"
                    );

                if (!span) {
                    return;
                }

                const label =
                    span.textContent
                        .trim()
                        .toLowerCase();


                /* =================================================
                   CROP RECOMMENDATION
                   ================================================= */

                if (
                    label === "recommendations" ||
                    label === "recommendation" ||
                    label === "crop recommendation" ||
                    label === "crop recommendations" ||
                    label.includes(
                        "crop recommendation"
                    )
                ) {

                    event.preventDefault();
                    event.stopPropagation();

                    showCropRecommendation();

                    return;

                }

            },
            true
        );

    });


    /* =====================================================
       DASHBOARD CARD / BUTTON SUPPORT
       ===================================================== */

    document.addEventListener(
        "click",
        function (event) {

            const target =
                event.target.closest(
                    "[data-page='recommendations'], " +
                    "[data-page='crop-recommendation'], " +
                    ".crop-recommendation-btn, " +
                    ".recommendation-btn"
                );

            if (!target) {
                return;
            }


            event.preventDefault();

            showCropRecommendation();

        }
    );


    /* =====================================================
       GLOBAL FUNCTION
       ===================================================== */

    window.showCropRecommendation =
        showCropRecommendation;


    /* =====================================================
       INITIAL STATE
       ===================================================== */

    hideCropPage(
        cropRecommendationPage
    );


    /* =====================================================
       DEBUG
       ===================================================== */

    console.log(
        "========================================"
    );

    console.log(
        "CROP RECOMMENDATION INITIALIZED"
    );

    console.log(
        "Crop Recommendation Page:",
        cropRecommendationPage
            ? "FOUND"
            : "NOT FOUND"
    );

    console.log(
        "========================================"
    );

});