(function () {
    const match = window.location.pathname.match(/slide(\d+)\.html$/i);
    if (!match) {
        return;
    }

    const currentSlide = Number(match[1]);
    const totalSlides = 8;
    const previousSlide = currentSlide > 1 ? `slide${currentSlide - 1}.html` : null;
    const nextSlide = currentSlide < totalSlides ? `slide${currentSlide + 1}.html` : null;

    const style = document.createElement("style");
    style.textContent = `
        .presentation-nav {
            position: fixed;
            inset: auto 0 0.75rem 0;
            display: flex;
            justify-content: center;
            pointer-events: none;
            z-index: 1000;
            padding: 0 1rem;
        }

        .presentation-nav__inner {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.35rem 0.5rem;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.06);
            color: white;
            backdrop-filter: blur(14px);
            box-shadow: 0 8px 24px rgba(15, 23, 42, 0.16);
            pointer-events: auto;
        }

        .presentation-nav__button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 2.5rem;
            height: 2.5rem;
            border: 1px solid rgba(255, 255, 255, 0.14);
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.05);
            color: inherit;
            text-decoration: none;
            font-size: 1.25rem;
            font-weight: 700;
            transition: transform 0.2s ease, background 0.2s ease, opacity 0.2s ease;
        }

        .presentation-nav__button:hover {
            background: rgba(255, 255, 255, 0.12);
            transform: translateY(-1px);
        }

        .presentation-nav__button[aria-disabled="true"] {
            opacity: 0.35;
            pointer-events: none;
        }

        @media (max-width: 640px) {
            .presentation-nav {
                bottom: 0.5rem;
            }

            .presentation-nav__inner {
                border-radius: 1rem;
            }
        }
    `;
    document.head.appendChild(style);

    const nav = document.createElement("div");
    nav.className = "presentation-nav";
    nav.innerHTML = `
        <div class="presentation-nav__inner" aria-label="Slide navigation">
            <a
                class="presentation-nav__button"
                href="${previousSlide || "#"}"
                aria-label="Previous slide"
                aria-disabled="${previousSlide ? "false" : "true"}"
            >&#8249;</a>
            <a
                class="presentation-nav__button"
                href="${nextSlide || "#"}"
                aria-label="Next slide"
                aria-disabled="${nextSlide ? "false" : "true"}"
            >&#8250;</a>
        </div>
    `;
    document.body.appendChild(nav);

    function goToSlide(target) {
        if (target < 1 || target > totalSlides || target === currentSlide) {
            return;
        }
        window.location.href = `slide${target}.html`;
    }

    document.addEventListener("keydown", function (event) {
        const blockedTarget = event.target instanceof HTMLElement &&
            (event.target.isContentEditable ||
                event.target.tagName === "INPUT" ||
                event.target.tagName === "TEXTAREA" ||
                event.target.tagName === "SELECT");

        if (blockedTarget) {
            return;
        }

        if (["ArrowRight", "PageDown", " ", "Spacebar"].includes(event.key)) {
            event.preventDefault();
            goToSlide(currentSlide + 1);
        } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
            event.preventDefault();
            goToSlide(currentSlide - 1);
        } else if (event.key === "Home") {
            event.preventDefault();
            goToSlide(1);
        } else if (event.key === "End") {
            event.preventDefault();
            goToSlide(totalSlides);
        }
    });
})();
