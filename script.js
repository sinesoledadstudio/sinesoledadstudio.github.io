(function buildLogo() {
    const svgNS = "http://www.w3.org/2000/svg";
    const flamesContainer = document.getElementById("flames-container");
    const raysContainer = document.getElementById("rays-container");
    const wheelHoles = document.getElementById("wheel-holes");
    const sprocketDots = document.getElementById("sprocket-dots");

    // 1. Wavy sun flames (16 around the reel)
    const numFlames = 16;
    for (let i = 0; i < numFlames; i++) {
        const angle = (i * 360) / numFlames;
        const flameGroup = document.createElementNS(svgNS, "g");
        flameGroup.setAttribute("transform", `rotate(${angle} 200 200)`);

        const mainFlame = document.createElementNS(svgNS, "path");
        mainFlame.setAttribute(
            "d",
            "M 189,132 C 183,108 193,92 197,74 C 200,58 195,46 198,36 C 206,50 208,66 204,84 C 201,99 209,114 211,132 Z"
        );
        mainFlame.setAttribute("fill", "url(#sunYellowGrad)");
        mainFlame.setAttribute("stroke", "#2c2a24");
        mainFlame.setAttribute("stroke-width", "1.6");
        mainFlame.setAttribute("stroke-linejoin", "round");

        const innerStreak = document.createElementNS(svgNS, "path");
        innerStreak.setAttribute(
            "d",
            "M 197,125 C 194,104 199,88 199,66"
        );
        innerStreak.setAttribute("fill", "none");
        innerStreak.setAttribute("stroke", "url(#flameHighlightGrad)");
        innerStreak.setAttribute("stroke-width", "3.2");
        innerStreak.setAttribute("stroke-linecap", "round");

        flameGroup.appendChild(mainFlame);
        flameGroup.appendChild(innerStreak);
        flamesContainer.appendChild(flameGroup);
    }

    // 2. Thin radiating lines around the flames
    const rayAngles = [
        -86, -77, -68, -59, -51, -42, -33, -24, -15, -6, 3, 12, 21, 30, 39, 48,
        57, 66, 75, 84, 93, 102, 111, 120, 129, 138, 147, 156, 165, 174, 183, 192,
        201, 210, 219, 228, 237, 246, 255, 264
    ];

    rayAngles.forEach((deg, idx) => {
        const innerR = idx % 2 === 0 ? 146 : 154;
        const outerR = idx % 3 === 0 ? 186 : 172;
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", "200");
        line.setAttribute("y1", 200 - innerR);
        line.setAttribute("x2", "200");
        line.setAttribute("y2", 200 - outerR);
        line.setAttribute("transform", `rotate(${deg} 200 200)`);
        raysContainer.appendChild(line);
    });

    // 3. 6 Circular reel openings
    const numHoles = 6;
    const orbitRadius = 42;
    const holeRadius = 15;

    for (let i = 0; i < numHoles; i++) {
        const deg = i * 60 - 90;
        const rad = (deg * Math.PI) / 180;
        const cx = 200 + orbitRadius * Math.cos(rad);
        const cy = 200 + orbitRadius * Math.sin(rad);

        const holeGroup = document.createElementNS(svgNS, "g");

        const yellowBase = document.createElementNS(svgNS, "circle");
        yellowBase.setAttribute("cx", cx);
        yellowBase.setAttribute("cy", cy);
        yellowBase.setAttribute("r", holeRadius);
        yellowBase.setAttribute("fill", "#f2d449");
        holeGroup.appendChild(yellowBase);

        const clipId = `reel-hole-clip-${i}`;
        const clipPath = document.createElementNS(svgNS, "clipPath");
        clipPath.setAttribute("id", clipId);
        const clipCircle = document.createElementNS(svgNS, "circle");
        clipCircle.setAttribute("cx", cx);
        clipCircle.setAttribute("cy", cy);
        clipCircle.setAttribute("r", holeRadius);
        clipPath.appendChild(clipCircle);
        holeGroup.appendChild(clipPath);

        const isTopOrBottom = (i === 0 || i === 3);
        const shadowRadius = holeRadius * 1.45;
        const inwardShift = isTopOrBottom ? 13.5 : 16.5;

        const blackCircle = document.createElementNS(svgNS, "circle");
        blackCircle.setAttribute("cx", cx - Math.cos(rad) * inwardShift);
        blackCircle.setAttribute("cy", cy - Math.sin(rad) * inwardShift);
        blackCircle.setAttribute("r", shadowRadius);
        blackCircle.setAttribute("fill", "#232323");
        blackCircle.setAttribute("clip-path", `url(#${clipId})`);
        holeGroup.appendChild(blackCircle);

        const borderCircle = document.createElementNS(svgNS, "circle");
        borderCircle.setAttribute("cx", cx);
        borderCircle.setAttribute("cy", cy);
        borderCircle.setAttribute("r", holeRadius);
        borderCircle.setAttribute("fill", "none");
        borderCircle.setAttribute("stroke", "#2c2a24");
        borderCircle.setAttribute("stroke-width", "1.5");
        holeGroup.appendChild(borderCircle);

        wheelHoles.appendChild(holeGroup);

        const dotDeg = i * 60 - 60;
        const dotRad = (dotDeg * Math.PI) / 180;
        const dot = document.createElementNS(svgNS, "circle");
        dot.setAttribute("cx", 200 + 22 * Math.cos(dotRad));
        dot.setAttribute("cy", 200 + 22 * Math.sin(dotRad));
        dot.setAttribute("r", "2.1");
        sprocketDots.appendChild(dot);
    }
})();

window.addEventListener("DOMContentLoaded", () => {
    const wheelGroup = document.getElementById("wheel-group");
    const sunGroup = document.getElementById("sun-group");
    const logoWrapper = document.getElementById("logo-wrapper");
    const heroLogoSlot = document.getElementById("hero-logo-slot");
    const introBackdrop = document.getElementById("intro-backdrop");
    const mainContent = document.getElementById("main-content");
    const mainHeader = document.getElementById("main-header");
    const siteFooter = document.getElementById("site-footer");

    let introFinished = false;

    function updateLogoPosition(instant = false) {
        if (!introFinished) return;

        if (instant) {
            logoWrapper.style.transition = "none";
        }

        const shouldDockToHeader = window.scrollY > 110;

        if (shouldDockToHeader) {
            logoWrapper.classList.remove("hero-docked");
            logoWrapper.classList.add("header-docked");
            logoWrapper.style.top = "";
            logoWrapper.style.left = "";
            logoWrapper.style.width = "";
            logoWrapper.style.height = "";
        } else {
            const rect = heroLogoSlot.getBoundingClientRect();
            logoWrapper.classList.remove("header-docked");
            logoWrapper.classList.add("hero-docked");
            logoWrapper.style.top = `${rect.top}px`;
            logoWrapper.style.left = `${rect.left}px`;
            logoWrapper.style.width = `${rect.width}px`;
            logoWrapper.style.height = `${rect.height}px`;
        }

        if (instant) {
            logoWrapper.offsetHeight; // Force reflow
            logoWrapper.style.transition = "";
        }
    }

    // 1. Spin the grey wheel in the center for 3 seconds on the grey screen
    wheelGroup.classList.add("spin-intro");

    // 2. Stop spinning and pop out the yellow sun & rays behind the wheel after 3 seconds
    setTimeout(() => {
        wheelGroup.classList.remove("spin-intro");
        sunGroup.classList.add("popped");
    }, 3000);

    // 3. Move logo to the left of the hero text at the exact same size (5 seconds total)
    setTimeout(() => {
        introFinished = true;
        introBackdrop.classList.add("hidden");
        mainContent.classList.add("visible");
        mainHeader.classList.add("visible");
        siteFooter.classList.add("visible");
        updateLogoPosition(false);

        // 4. Wait 1.5 seconds after the logo lands on the left, then start spinning slowly
        setTimeout(() => {
            wheelGroup.classList.add("spin-slow");
        }, 1500);
    }, 5000);

    // 5. Move logo between hero-left and header top-left on scroll / resize
    window.addEventListener("scroll", () => updateLogoPosition(false), { passive: true });
    window.addEventListener("resize", () => updateLogoPosition(true));

    // Clicking docked header logo scrolls smoothly back to top
    logoWrapper.addEventListener("click", () => {
        if (logoWrapper.classList.contains("header-docked")) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });

    // 6. Sun Works Category Tabs Filtering (Films, Motion, Stills, Words, Masterclass, Strategic Partners)
    const workTabs = document.querySelectorAll(".work-tab");
    const categoryBlocks = document.querySelectorAll(".works-category-block");

    function filterWorksByCategory(filter) {
        workTabs.forEach((t) => {
            t.classList.toggle("active", t.dataset.filter === filter);
        });

        categoryBlocks.forEach((block) => {
            if (filter === "all" || block.dataset.categoryBlock === filter) {
                block.classList.remove("hidden-block");
            } else {
                block.classList.add("hidden-block");
            }
        });
    }

    workTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            filterWorksByCategory(tab.dataset.filter);
        });
    });

    // 7. Service Boxes Click -> Navigate to Sun Works & filter to matching category
    document.querySelectorAll(".service-link-box").forEach((box) => {
        box.addEventListener("click", (e) => {
            e.preventDefault();
            const targetFilter = box.dataset.targetFilter || "all";
            filterWorksByCategory(targetFilter);
            const worksSection = document.getElementById("works");
            if (worksSection) {
                worksSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // 8. Stills Carousel Controls
    const stillsCarousel = document.getElementById("stills-carousel");
    const stillsPrevBtn = document.getElementById("stills-prev-btn");
    const stillsNextBtn = document.getElementById("stills-next-btn");

    if (stillsCarousel && stillsPrevBtn && stillsNextBtn) {
        stillsPrevBtn.addEventListener("click", () => {
            stillsCarousel.scrollBy({ left: -340, behavior: "smooth" });
        });
        stillsNextBtn.addEventListener("click", () => {
            stillsCarousel.scrollBy({ left: 340, behavior: "smooth" });
        });
    }

    // 9. Smooth scroll when clicking navigation links
    document.querySelectorAll('a[href^="#"]:not(.service-link-box)').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const targetId = anchor.getAttribute("href");
            if (targetId && targetId.length > 1) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    e.preventDefault();
                    targetSection.scrollIntoView({ behavior: "smooth" });
                }
            }
        });
    });

    // 10. Cursor-Tracking Faded Yellow Gradient Tint inside interactive boxes & header links
    document.querySelectorAll(".yellow-cursor-box").forEach((box) => {
        box.addEventListener("mousemove", (e) => {
            const rect = box.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            box.style.setProperty("--cursor-x", `${x}px`);
            box.style.setProperty("--cursor-y", `${y}px`);
            box.style.setProperty("--glow-opacity", "1");
        });

        box.addEventListener("mouseleave", () => {
            box.style.setProperty("--glow-opacity", "0");
        });
    });

    // 11. Netflix-Style Work Box Zoom & Live Countdowns (with automatic Google Drive /preview conversion)
    const filmModal = document.getElementById("film-modal");
    const filmModalBackdrop = document.getElementById("film-modal-backdrop");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const previewPoster = document.getElementById("preview-poster");
    const previewVideo = document.getElementById("preview-video");
    const previewIframe = document.getElementById("preview-iframe");
    const previewTitle = document.getElementById("preview-title");
    const previewMeta = document.getElementById("preview-meta");
    const previewDesc = document.getElementById("preview-desc");
    const previewBadge = document.getElementById("preview-badge");
    const previewProgressBar = document.getElementById("preview-progress-bar");

    let posterCountdownInterval = null;
    let videoCountdownInterval = null;

    function formatGoogleDriveUrl(url) {
        const fileMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
        if (fileMatch && fileMatch[1]) {
            return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
        }
        const idMatch = url.match(/drive\.google\.com\/open\?id=([^&]+)/);
        if (idMatch && idMatch[1]) {
            return `https://drive.google.com/file/d/${idMatch[1]}/preview`;
        }
        return url;
    }

    function resetPreviewTimers() {
        clearInterval(posterCountdownInterval);
        clearInterval(videoCountdownInterval);
        posterCountdownInterval = null;
        videoCountdownInterval = null;

        previewVideo.pause();
        previewVideo.removeAttribute("src");
        previewVideo.load();
        previewVideo.classList.remove("playing");

        previewIframe.removeAttribute("src");
        previewIframe.classList.remove("playing");

        previewPoster.classList.remove("fade-out");
        previewProgressBar.style.transition = "none";
        previewProgressBar.style.width = "0%";
    }

    function closeFilmModal() {
        filmModal.classList.remove("open");
        filmModal.setAttribute("aria-hidden", "true");
        resetPreviewTimers();
    }

    function startVideoPreview(videoUrl) {
        const isGoogleDrive = videoUrl.includes("drive.google.com");
        previewPoster.classList.add("fade-out");

        if (isGoogleDrive) {
            const embedUrl = formatGoogleDriveUrl(videoUrl);
            previewIframe.src = `${embedUrl}?autoplay=1`;
            previewIframe.classList.add("playing");
        } else {
            previewVideo.src = videoUrl;
            previewVideo.currentTime = 0;
            previewVideo.classList.add("playing");
            previewVideo.play().catch(() => {});
        }

        let videoSecondsLeft = 15;
        previewBadge.textContent = `Preview ${videoSecondsLeft}s`;

        requestAnimationFrame(() => {
            previewProgressBar.style.transition = "width 15s linear";
            previewProgressBar.style.width = "100%";
        });

        videoCountdownInterval = setInterval(() => {
            videoSecondsLeft -= 1;

            if (videoSecondsLeft > 0) {
                previewBadge.textContent = `Preview ${videoSecondsLeft}s`;
            } else {
                previewBadge.textContent = "Preview 0s";
                clearInterval(videoCountdownInterval);
                videoCountdownInterval = null;

                setTimeout(() => {
                    previewVideo.pause();
                    previewVideo.classList.remove("playing");
                    previewIframe.removeAttribute("src");
                    previewIframe.classList.remove("playing");
                    previewPoster.classList.remove("fade-out");
                    previewBadge.textContent = "Preview Ended";
                }, 400);
            }
        }, 1000);
    }

    document.querySelectorAll(".film-card:not(.film-card-link)").forEach((card) => {
        card.addEventListener("click", () => {
            resetPreviewTimers();

            const mediaType = card.dataset.mediaType;
            const videoUrl = card.dataset.video;

            previewTitle.textContent = card.dataset.title;
            previewMeta.textContent = card.dataset.year;
            previewDesc.textContent = card.dataset.desc;
            previewPoster.src = card.dataset.poster;

            filmModal.classList.add("open");
            filmModal.setAttribute("aria-hidden", "false");

            if (mediaType === "photo" || !videoUrl) {
                previewBadge.textContent = "Photo Still";
                return;
            }

            let posterSecondsLeft = 3;
            previewBadge.textContent = `Preview in ${posterSecondsLeft}...`;

            posterCountdownInterval = setInterval(() => {
                posterSecondsLeft -= 1;

                if (posterSecondsLeft > 0) {
                    previewBadge.textContent = `Preview in ${posterSecondsLeft}...`;
                } else {
                    clearInterval(posterCountdownInterval);
                    posterCountdownInterval = null;
                    startVideoPreview(videoUrl);
                }
            }, 1000);
        });
    });

    closeModalBtn.addEventListener("click", closeFilmModal);
    filmModalBackdrop.addEventListener("click", closeFilmModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && filmModal.classList.contains("open")) {
            closeFilmModal();
        }
    });

    // 12. Contact Form Submission Feedback
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        formStatus.textContent = "Thank you for messaging Sine Soledad (hello@sinesoledad.com). We will reply shortly.";
        contactForm.reset();
    });
});