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
    let scrollRafId = null;

    function updateLogoPosition(instant = false) {
        if (!introFinished || !logoWrapper || !heroLogoSlot) return;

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
            logoWrapper.offsetHeight;
            logoWrapper.style.transition = "";
        }
    }

    // 1. Spin the grey wheel in the center for 3 seconds on the grey screen
    wheelGroup?.classList.add("spin-intro");

    // 2. Pop out the yellow sun & rays after 3 seconds
    setTimeout(() => {
        wheelGroup?.classList.remove("spin-intro");
        sunGroup?.classList.add("popped");
    }, 3000);

    // 3. Dock logo to hero slot (5 seconds total)
    setTimeout(() => {
        introFinished = true;
        introBackdrop?.classList.add("hidden");
        mainContent?.classList.add("visible");
        mainHeader?.classList.add("visible");
        siteFooter?.classList.add("visible");
        updateLogoPosition(false);
        syncTabGlideIndicator(true);

        setTimeout(() => {
            wheelGroup?.classList.add("spin-slow");
        }, 1500);
    }, 5000);

    // Throttled scroll docking to prevent lag
    window.addEventListener("scroll", () => {
        if (!introFinished || scrollRafId !== null) return;
        scrollRafId = requestAnimationFrame(() => {
            updateLogoPosition(false);
            scrollRafId = null;
        });
    }, { passive: true });

    window.addEventListener("resize", () => {
        updateLogoPosition(true);
        syncTabGlideIndicator(true);
    });

    logoWrapper?.addEventListener("click", () => {
        if (logoWrapper.classList.contains("header-docked")) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });

    // 4. Tap Pill Glide + 1-Second Skeleton Handoff for Sun Works
    const worksTabsContainer = document.querySelector(".works-tabs");
    const workTabs = Array.from(document.querySelectorAll(".work-tab"));
    const tabGlideIndicator = document.getElementById("tab-glide-indicator");
    const categoryBlocks = Array.from(document.querySelectorAll(".works-category-block"));
    const worksSkeleton = document.getElementById("works-skeleton-handoff");
    const worksContentStage = document.getElementById("works-content-stage");

    let activeFilter = "all";
    let skeletonTimeoutId = null;
    let handoffRafId = null;

    function syncTabGlideIndicator(instant = false) {
        if (!worksTabsContainer || !tabGlideIndicator) return;
        const activeTab = worksTabsContainer.querySelector(".work-tab.active") || workTabs[0];
        if (!activeTab) return;

        const containerRect = worksTabsContainer.getBoundingClientRect();
        const tabRect = activeTab.getBoundingClientRect();
        const offsetLeft = tabRect.left - containerRect.left + worksTabsContainer.scrollLeft;

        if (instant) {
            tabGlideIndicator.style.transition = "none";
        }

        tabGlideIndicator.style.width = `${tabRect.width}px`;
        tabGlideIndicator.style.height = `${tabRect.height}px`;
        tabGlideIndicator.style.transform = `translate3d(${offsetLeft}px, ${tabRect.top - containerRect.top}px, 0)`;
        tabGlideIndicator.classList.add("ready");

        if (instant) {
            tabGlideIndicator.offsetHeight;
            tabGlideIndicator.style.transition = "";
        }
    }

    function applyCategoryVisibility(filter) {
        categoryBlocks.forEach((block) => {
            const matches = filter === "all" || block.dataset.categoryBlock === filter;
            block.classList.toggle("hidden-block", !matches);
        });
    }

    function filterWorksByCategory(filter, options = {}) {
        const { instant = false, showSkeleton = true } = options;
        activeFilter = filter;

        workTabs.forEach((tab) => {
            const isActive = tab.dataset.filter === filter;
            tab.classList.toggle("active", isActive);
            tab.setAttribute("aria-selected", String(isActive));
        });

        syncTabGlideIndicator(instant);

        if (skeletonTimeoutId !== null) {
            clearTimeout(skeletonTimeoutId);
            skeletonTimeoutId = null;
        }
        if (handoffRafId !== null) {
            cancelAnimationFrame(handoffRafId);
            handoffRafId = null;
        }

        if (!showSkeleton || !worksSkeleton || !worksContentStage) {
            applyCategoryVisibility(filter);
            worksContentStage?.classList.remove("is-handing-off");
            worksSkeleton?.classList.remove("active");
            worksSkeleton?.setAttribute("aria-hidden", "true");
            return;
        }

        worksContentStage.classList.add("is-handing-off");
        worksSkeleton.classList.add("active");
        worksSkeleton.setAttribute("aria-hidden", "false");

        skeletonTimeoutId = setTimeout(() => {
            applyCategoryVisibility(filter);
            worksSkeleton.classList.remove("active");
            worksSkeleton.setAttribute("aria-hidden", "true");

            handoffRafId = requestAnimationFrame(() => {
                worksContentStage.classList.remove("is-handing-off");
                handoffRafId = null;
            });
            skeletonTimeoutId = null;
        }, 1000);
    }

    workTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const nextFilter = tab.dataset.filter || "all";
            if (nextFilter === activeFilter) {
                syncTabGlideIndicator(false);
                return;
            }
            filterWorksByCategory(nextFilter, { showSkeleton: true });
        });
    });

    if (worksTabsContainer) {
        worksTabsContainer.addEventListener("scroll", () => syncTabGlideIndicator(true), { passive: true });
    }

    // 5. Service Boxes -> Filter Sun Works & scroll (skip static boxes)
    document.querySelectorAll(".service-link-box:not(.service-box-static)").forEach((box) => {
        box.addEventListener("click", (e) => {
            e.preventDefault();
            const targetFilter = box.dataset.targetFilter || "all";
            filterWorksByCategory(targetFilter, { showSkeleton: true });
            const worksSection = document.getElementById("works");
            if (worksSection) {
                worksSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // Guard: Static service boxes are strictly non-clickable
    document.querySelectorAll(".service-box-static").forEach((box) => {
        box.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
        });
    });

    // 6. Smooth scroll for nav links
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

    // 7. Cursor-Tracking Yellow Gradient Glow (skip Strategic Partners banner & static boxes)
    document.querySelectorAll(".yellow-cursor-box").forEach((box) => {
        if (box.closest('[data-category-block="Strategic Partners"]') || box.classList.contains("service-box-static")) return;

        box.addEventListener("mousemove", (e) => {
            const rect = box.getBoundingClientRect();
            box.style.setProperty("--cursor-x", `${e.clientX - rect.left}px`);
            box.style.setProperty("--cursor-y", `${e.clientY - rect.top}px`);
            box.style.setProperty("--glow-opacity", "1");
        });

        box.addEventListener("mouseleave", () => {
            box.style.setProperty("--glow-opacity", "0");
        });
    });

    // Guard: Strategic Partners image is strictly static (never opens modal)
    document.querySelectorAll('[data-category-block="Strategic Partners"] .film-card, .partners-banner-wrap, .partners-banner-img').forEach((el) => {
        el.addEventListener("click", (e) => {
            e.stopPropagation();
        });
    });

    // 8. Modal: 15s Preview Mode (Films) + YouTube-Style Full Film Player (Motion & Masterclass)
    const filmModal = document.getElementById("film-modal");
    const filmModalBackdrop = document.getElementById("film-modal-backdrop");
    const filmModalBox = document.getElementById("film-modal-box");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const previewMediaWrapper = document.getElementById("preview-media-wrapper");
    const previewPoster = document.getElementById("preview-poster");
    const previewVideo = document.getElementById("preview-video");
    const previewTitle = document.getElementById("preview-title");
    const previewMeta = document.getElementById("preview-meta");
    const previewMetaDot = document.getElementById("preview-meta-dot");
    const previewTrailerLink = document.getElementById("preview-trailer-link");
    const previewDesc = document.getElementById("preview-desc");
    const previewBadge = document.getElementById("preview-badge");
    const previewProgressTrack = document.getElementById("preview-progress-track");
    const previewProgressBar = document.getElementById("preview-progress-bar");

    const playerCenterEffect = document.getElementById("player-center-effect");
    const playerCenterIcon = document.getElementById("player-center-icon");
    const playerControls = document.getElementById("player-controls");
    const playerSeekTrack = document.getElementById("player-seek-track");
    const playerSeekFill = document.getElementById("player-seek-fill");
    const playerSeekThumb = document.getElementById("player-seek-thumb");
    const playerPlayBtn = document.getElementById("player-play-btn");
    const playerRewindBtn = document.getElementById("player-rewind-btn");
    const playerForwardBtn = document.getElementById("player-forward-btn");
    const playerMuteBtn = document.getElementById("player-mute-btn");
    const playerVolumeBar = document.getElementById("player-volume-bar");
    const playerTimeDisplay = document.getElementById("player-time-display");
    const playerFullscreenBtn = document.getElementById("player-fullscreen-btn");

    let posterCountdownInterval = null;
    let videoCountdownInterval = null;
    let previewEndTimeoutId = null;
    let centerEffectTimeoutId = null;
    let isFullFilmMode = false;
    let isScrubbing = false;
    let lastVolume = 1;

    function formatTime(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    }

    function triggerCenterEffect(iconHtml) {
        if (!playerCenterEffect || !playerCenterIcon) return;
        clearTimeout(centerEffectTimeoutId);
        playerCenterIcon.innerHTML = iconHtml;
        playerCenterEffect.classList.remove("show");
        void playerCenterEffect.offsetWidth;
        playerCenterEffect.classList.add("show");
        centerEffectTimeoutId = setTimeout(() => {
            playerCenterEffect.classList.remove("show");
        }, 550);
    }

    function syncPlayButtonState() {
        const isPaused = previewVideo.paused;
        if (playerPlayBtn) {
            playerPlayBtn.innerHTML = isPaused ? "&#9654;" : "&#10074;&#10074;";
        }
        previewMediaWrapper?.classList.toggle("is-paused", isPaused);
    }

    function syncVolumeUI() {
        const muted = previewVideo.muted || previewVideo.volume === 0;
        if (playerVolumeBar) {
            playerVolumeBar.value = String(muted ? 0 : previewVideo.volume);
        }
        if (playerMuteBtn) {
            playerMuteBtn.innerHTML = muted ? "&#128263;" : (previewVideo.volume < 0.5 ? "&#128265;" : "&#128266;");
        }
    }

    function syncSeekUI() {
        const duration = previewVideo.duration || 0;
        const current = previewVideo.currentTime || 0;
        const pct = duration > 0 ? Math.min(100, Math.max(0, (current / duration) * 100)) : 0;

        if (playerSeekFill) playerSeekFill.style.width = `${pct}%`;
        if (playerSeekThumb) playerSeekThumb.style.left = `${pct}%`;
        if (playerSeekTrack) playerSeekTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
        if (playerTimeDisplay) {
            playerTimeDisplay.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
        }
    }

    function seekToClientX(clientX) {
        if (!playerSeekTrack || !previewVideo.duration) return;
        const rect = playerSeekTrack.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        previewVideo.currentTime = ratio * previewVideo.duration;
        syncSeekUI();
    }

    function exitFullscreenIfNeeded() {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (!fsEl) return;
        if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
    }

    function resetPreviewTimers() {
        clearInterval(posterCountdownInterval);
        clearInterval(videoCountdownInterval);
        clearTimeout(previewEndTimeoutId);
        clearTimeout(centerEffectTimeoutId);
        posterCountdownInterval = null;
        videoCountdownInterval = null;
        previewEndTimeoutId = null;
        centerEffectTimeoutId = null;

        previewVideo.onended = null;
        previewVideo.pause();
        previewVideo.removeAttribute("src");
        previewVideo.load();
        previewVideo.classList.remove("playing");
        previewVideo.controls = false;
        previewVideo.muted = true;

        previewPoster.classList.remove("fade-out");
        previewProgressBar.style.transition = "none";
        previewProgressBar.style.width = "0%";
        playerCenterEffect?.classList.remove("show");
        isScrubbing = false;
    }

    function returnToPosterImage(labelText = "Preview Ended") {
        previewVideo.pause();
        previewVideo.classList.remove("playing");
        previewPoster.classList.remove("fade-out");
        previewBadge.textContent = labelText;
    }

    function closeFilmModal() {
        exitFullscreenIfNeeded();
        filmModal.classList.remove("open");
        filmModal.setAttribute("aria-hidden", "true");
        resetPreviewTimers();
    }

    function startVideoPreview(videoUrl) {
        previewVideo.muted = true;
        previewVideo.controls = false;
        previewPoster.classList.add("fade-out");
        previewVideo.preload = "metadata";
        previewVideo.src = videoUrl;
        previewVideo.currentTime = 0;
        previewVideo.classList.add("playing");

        let videoSecondsLeft = 15;
        previewBadge.textContent = `Preview ${videoSecondsLeft}s`;

        previewVideo.play().catch(() => {});

        requestAnimationFrame(() => {
            previewProgressBar.style.transition = "width 15s linear";
            previewProgressBar.style.width = "100%";
        });

        previewVideo.onended = () => {
            clearInterval(videoCountdownInterval);
            clearTimeout(previewEndTimeoutId);
            videoCountdownInterval = null;
            previewEndTimeoutId = null;
            returnToPosterImage("Preview Ended");
        };

        videoCountdownInterval = setInterval(() => {
            videoSecondsLeft -= 1;

            if (videoSecondsLeft > 0) {
                previewBadge.textContent = `Preview ${videoSecondsLeft}s`;
            } else {
                previewBadge.textContent = "Preview 0s";
                clearInterval(videoCountdownInterval);
                videoCountdownInterval = null;

                previewEndTimeoutId = setTimeout(() => {
                    returnToPosterImage("Preview Ended");
                }, 400);
            }
        }, 1000);
    }

    function startFullFilmPlayer(videoUrl) {
        previewPoster.classList.add("fade-out");
        previewVideo.muted = false;
        previewVideo.volume = lastVolume;
        previewVideo.controls = false;
        previewVideo.preload = "metadata";
        previewVideo.src = videoUrl;
        previewVideo.currentTime = 0;
        previewVideo.classList.add("playing");

        syncVolumeUI();
        syncSeekUI();

        previewVideo.play().then(() => {
            syncPlayButtonState();
        }).catch(() => {
            previewVideo.muted = true;
            previewVideo.play().finally(syncPlayButtonState);
            syncVolumeUI();
        });

        previewVideo.onended = () => {
            syncPlayButtonState();
            syncSeekUI();
            triggerCenterEffect("&#8634;");
        };
    }

    function openCardInModal(card) {
        if (!card) return;
        if (card.closest('[data-category-block="Strategic Partners"]')) return;
        if (card.closest('[data-category-block="Stills"]')) return;

        resetPreviewTimers();

        const mediaType = card.dataset.mediaType;
        const videoUrl = card.dataset.video;
        const trailerUrl = card.dataset.trailerUrl;

        isFullFilmMode = mediaType === "full-video" && Boolean(videoUrl);

        previewTitle.textContent = card.dataset.title || "";
        previewMeta.textContent = card.dataset.year || "";
        previewDesc.textContent = card.dataset.desc || "";
        previewPoster.src = card.dataset.poster || "";

        if (trailerUrl && previewTrailerLink && previewMetaDot) {
            previewTrailerLink.href = trailerUrl;
            previewTrailerLink.style.display = "inline";
            previewMetaDot.style.display = "inline";
        } else if (previewTrailerLink && previewMetaDot) {
            previewTrailerLink.removeAttribute("href");
            previewTrailerLink.style.display = "none";
            previewMetaDot.style.display = "none";
        }

        const isPhotoOnly = mediaType === "photo" || !videoUrl;
        filmModalBox.classList.toggle("portrait-mode", isPhotoOnly);
        filmModalBox.classList.toggle("full-film-mode", isFullFilmMode);

        if (previewBadge) previewBadge.style.display = isFullFilmMode ? "none" : "";
        if (previewProgressTrack) previewProgressTrack.style.display = isFullFilmMode ? "none" : "";
        if (playerControls) playerControls.style.display = isFullFilmMode ? "" : "none";

        filmModal.classList.add("open");
        filmModal.setAttribute("aria-hidden", "false");

        if (isPhotoOnly) {
            previewBadge.textContent = "Poster / Photo View";
            return;
        }

        if (isFullFilmMode) {
            startFullFilmPlayer(videoUrl);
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
    }

    // 9. Stills 20-Photo Static Rotating Spotlight Carousel (no modal open on click)
    const stillsPoolCards = Array.from(document.querySelectorAll("#stills-carousel .still-slide"));
    const stillsStage = document.getElementById("stills-stage");
    const stillsPrevBtn = document.getElementById("stills-prev-btn");
    const stillsNextBtn = document.getElementById("stills-next-btn");
    const stillsTrackPrev = document.getElementById("stills-track-prev");
    const stillsTrackNext = document.getElementById("stills-track-next");
    const stillsScrubberTrack = document.getElementById("stills-scrubber-track");
    const stillsScrubberFill = document.getElementById("stills-scrubber-fill");

    let currentStillIndex = 0;
    let isScrubbingStills = false;

    function getStillAt(offset) {
        const total = stillsPoolCards.length;
        if (!total) return null;
        return stillsPoolCards[(currentStillIndex + offset + total) % total];
    }

    function syncStillsScrubber() {
        const total = stillsPoolCards.length;
        if (!total) return;
        const pct = ((currentStillIndex + 1) / total) * 100;
        if (stillsScrubberFill) {
            stillsScrubberFill.style.width = `${pct}%`;
        }
        if (stillsScrubberTrack) {
            stillsScrubberTrack.setAttribute("aria-valuenow", String(currentStillIndex + 1));
        }
    }

    function renderStillsStage(direction = null) {
        if (!stillsStage || !stillsPoolCards.length) return;

        const prevCard = getStillAt(-1);
        const centerCard = getStillAt(0);
        const nextCard = getStillAt(1);

        const slots = [
            { className: "still-slot-prev", card: prevCard, offset: -1, label: "Previous still" },
            { className: "still-slot-center", card: centerCard, offset: 0, label: "Current still" },
            { className: "still-slot-next", card: nextCard, offset: 1, label: "Next still" }
        ];

        stillsStage.innerHTML = "";

        slots.forEach(({ className, card, offset, label }) => {
            if (!card) return;
            const imgSrc = card.dataset.poster || card.querySelector("img")?.getAttribute("src") || "";
            const imgAlt = card.querySelector("img")?.getAttribute("alt") || "Still";

            const slot = document.createElement("div");
            slot.className = `still-slot ${className}`;
            if (direction === "next") slot.classList.add("is-rotating-next");
            if (direction === "prev") slot.classList.add("is-rotating-prev");
            slot.setAttribute("aria-label", `${label}: ${imgAlt}`);

            const img = document.createElement("img");
            img.src = imgSrc;
            img.alt = imgAlt;
            img.loading = "eager";
            img.decoding = "async";
            img.draggable = false;
            slot.appendChild(img);

            if (offset !== 0) {
                slot.setAttribute("role", "button");
                slot.setAttribute("tabindex", "0");
                slot.addEventListener("click", () => rotateStills(offset));
                slot.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        rotateStills(offset);
                    }
                });
            } else {
                slot.addEventListener("click", (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                });
            }

            stillsStage.appendChild(slot);
        });

        syncStillsScrubber();
    }

    function rotateStills(delta) {
        const total = stillsPoolCards.length;
        if (!total) return;
        currentStillIndex = (currentStillIndex + delta + total) % total;
        renderStillsStage(delta > 0 ? "next" : "prev");
    }

    function scrubStillsToClientX(clientX) {
        if (!stillsScrubberTrack || !stillsPoolCards.length) return;
        const rect = stillsScrubberTrack.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        const nextIndex = Math.min(
            stillsPoolCards.length - 1,
            Math.max(0, Math.round(ratio * (stillsPoolCards.length - 1)))
        );
        if (nextIndex !== currentStillIndex) {
            const dir = nextIndex > currentStillIndex ? "next" : "prev";
            currentStillIndex = nextIndex;
            renderStillsStage(dir);
        }
    }

    stillsPrevBtn?.addEventListener("click", () => rotateStills(-1));
    stillsNextBtn?.addEventListener("click", () => rotateStills(1));
    stillsTrackPrev?.addEventListener("click", () => rotateStills(-1));
    stillsTrackNext?.addEventListener("click", () => rotateStills(1));

    stillsScrubberTrack?.addEventListener("pointerdown", (e) => {
        isScrubbingStills = true;
        stillsScrubberTrack.setPointerCapture?.(e.pointerId);
        scrubStillsToClientX(e.clientX);
    });

    stillsScrubberTrack?.addEventListener("pointermove", (e) => {
        if (!isScrubbingStills) return;
        scrubStillsToClientX(e.clientX);
    });

    const endStillsScrub = () => {
        isScrubbingStills = false;
    };
    stillsScrubberTrack?.addEventListener("pointerup", endStillsScrub);
    stillsScrubberTrack?.addEventListener("pointercancel", endStillsScrub);

    stillsScrubberTrack?.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            rotateStills(-1);
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            rotateStills(1);
        }
    });

    renderStillsStage(null);

    // Video event listeners for full-film mode
    previewVideo.addEventListener("loadedmetadata", syncSeekUI);
    previewVideo.addEventListener("durationchange", syncSeekUI);
    previewVideo.addEventListener("timeupdate", () => {
        if (!isScrubbing) syncSeekUI();
    });
    previewVideo.addEventListener("play", syncPlayButtonState);
    previewVideo.addEventListener("pause", syncPlayButtonState);
    previewVideo.addEventListener("volumechange", syncVolumeUI);

    previewVideo.addEventListener("click", () => {
        if (!isFullFilmMode) return;
        if (previewVideo.paused) {
            previewVideo.play().catch(() => {});
            triggerCenterEffect("&#9654;");
        } else {
            previewVideo.pause();
            triggerCenterEffect("&#10074;&#10074;");
        }
    });

    playerPlayBtn?.addEventListener("click", () => {
        if (previewVideo.paused) {
            previewVideo.play().catch(() => {});
            triggerCenterEffect("&#9654;");
        } else {
            previewVideo.pause();
            triggerCenterEffect("&#10074;&#10074;");
        }
    });

    playerRewindBtn?.addEventListener("click", () => {
        previewVideo.currentTime = Math.max(0, (previewVideo.currentTime || 0) - 5);
        syncSeekUI();
        triggerCenterEffect("&#8634; 5s");
    });

    playerForwardBtn?.addEventListener("click", () => {
        const duration = previewVideo.duration || Infinity;
        previewVideo.currentTime = Math.min(duration, (previewVideo.currentTime || 0) + 5);
        syncSeekUI();
        triggerCenterEffect("5s &#8635;");
    });

    playerMuteBtn?.addEventListener("click", () => {
        if (previewVideo.muted || previewVideo.volume === 0) {
            previewVideo.muted = false;
            previewVideo.volume = lastVolume > 0 ? lastVolume : 1;
        } else {
            lastVolume = previewVideo.volume;
            previewVideo.muted = true;
        }
        syncVolumeUI();
    });

    playerVolumeBar?.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        previewVideo.volume = val;
        previewVideo.muted = val === 0;
        if (val > 0) lastVolume = val;
        syncVolumeUI();
    });

    playerSeekTrack?.addEventListener("pointerdown", (e) => {
        isScrubbing = true;
        playerSeekTrack.setPointerCapture?.(e.pointerId);
        seekToClientX(e.clientX);
    });

    playerSeekTrack?.addEventListener("pointermove", (e) => {
        if (!isScrubbing) return;
        seekToClientX(e.clientX);
    });

    const endScrub = () => {
        isScrubbing = false;
    };
    playerSeekTrack?.addEventListener("pointerup", endScrub);
    playerSeekTrack?.addEventListener("pointercancel", endScrub);

    playerSeekTrack?.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            previewVideo.currentTime = Math.max(0, (previewVideo.currentTime || 0) - 5);
            syncSeekUI();
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            const duration = previewVideo.duration || Infinity;
            previewVideo.currentTime = Math.min(duration, (previewVideo.currentTime || 0) + 5);
            syncSeekUI();
        }
    });

    playerFullscreenBtn?.addEventListener("click", () => {
        const target = previewMediaWrapper || filmModalBox;
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (!fsEl) {
            if (target?.requestFullscreen) {
                target.requestFullscreen().catch(() => {});
            } else if (target?.webkitRequestFullscreen) {
                target.webkitRequestFullscreen();
            } else if (previewVideo.webkitEnterFullscreen) {
                previewVideo.webkitEnterFullscreen();
            }
        } else {
            exitFullscreenIfNeeded();
        }
    });

    // Bind modal clicks to non-stills, non-partners film cards
    document.querySelectorAll(".film-card").forEach((card) => {
        if (card.closest('[data-category-block="Strategic Partners"]')) return;
        if (card.closest('[data-category-block="Stills"]')) return;

        card.addEventListener("click", () => openCardInModal(card));
    });

    closeModalBtn?.addEventListener("click", closeFilmModal);
    filmModalBackdrop?.addEventListener("click", closeFilmModal);
    document.addEventListener("keydown", (e) => {
        if (!filmModal?.classList.contains("open")) return;
        if (e.key === "Escape") {
            closeFilmModal();
        } else if (isFullFilmMode && e.key === " ") {
            const tag = document.activeElement?.tagName;
            if (tag !== "BUTTON" && tag !== "INPUT") {
                e.preventDefault();
                playerPlayBtn?.click();
            }
        }
    });


    // Initial tab pill alignment
    syncTabGlideIndicator(true);
});