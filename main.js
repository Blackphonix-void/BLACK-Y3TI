
document.addEventListener("DOMContentLoaded", () => {

    const languageSwitcher =
        document.getElementById("languageSwitcher");

    const savedLanguage =
        localStorage.getItem("buildlab-language") || "en";

    function changeLanguage(language) {

        const selectedTranslations =
            translations[language] || translations.en;

        document.documentElement.lang = language;

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.getAttribute("data-i18n");

            if (selectedTranslations[key] !== undefined) {
                element.textContent = selectedTranslations[key];
            }

        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

            const key = element.getAttribute("data-i18n-placeholder");

            if (selectedTranslations[key] !== undefined) {
                element.placeholder = selectedTranslations[key];
            }

        });

        if (languageSwitcher) {
            languageSwitcher.value = language;
        }

        localStorage.setItem("buildlab-language", language);

    }

    if (languageSwitcher) {

        languageSwitcher.addEventListener("change", event => {
            changeLanguage(event.target.value);
        });

    }

    changeLanguage(savedLanguage);

    /* FOOTER YEAR */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /* CONTACT FORM */

    const contactForm =
        document.getElementById("contactForm");

    const formNotice =
        document.getElementById("formNotice");

    if (contactForm && formNotice) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const subject =
                document.getElementById("subject").value;

            const message =
                document.getElementById("message").value.trim();

            const validEmail =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            const language =
                localStorage.getItem("buildlab-language") || "en";

            if (
                !name ||
                !validEmail ||
                !subject ||
                !message
            ) {

                formNotice.textContent =
                    translations[language].formError;

                return;

            }

            formNotice.textContent =
                translations[language].formSuccess;

            contactForm.reset();

        });

    }

});
