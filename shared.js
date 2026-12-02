// Shared frame for the six HTML pages below.
(() => {
    const main = document.querySelector("main");

    if (!main) return;

    // "../" means this page lives inside a folder.
    const base = document.body.dataset.base || "";
    const currentPage = document.body.dataset.page || "";

    // Load the same fonts on every page.
    const fonts = document.createElement("link");
    fonts.rel = "stylesheet";
    fonts.href =
        "https://fonts.googleapis.com/css2?family=Silkscreen&family=Caveat&family=Cormorant+Garamond:wght@400;500;600&family=IBM+Plex+Mono:wght@400;600&display=swap";

    document.head.append(fonts);

    // Build the background and page-width wrappers.
    const background = document.createElement("div");
    background.className = "site-bg min-h-screen px-3 py-6";

    const container = document.createElement("div");
    container.className = "mx-auto max-w-7xl";

    background.append(container);

    // EDIT: your name and announcement.
    const header = document.createElement("header");
    header.className = "box py-2 text-center";

    header.innerHTML = `
        <p class="font-pixel text-xs text-muted-foreground">
            2nd year electronic and computer engineer
        </p>
        <h1 class="font-pixel text-2xl text-primary md:text-3xl">
            Aminah Ip
        </h1>
        <div class="marquee mt-2 text-xs">
            <span>
                ★ currently open to graduate &amp; junior roles
                ★ last updated nov 2026
                ★ thanks for visiting ★
            </span>
        </div>
    `;

    container.append(header);

    // Shared navigation destinations.
    const pages = [
        ["home", "index.html"],
        ["about", "about.html"],
        ["experience", "experience.html"],
        ["projects", "projects/index.html"],
        ["certifications", "certifications.html"],
        ["blog", "blog/index.html"],
        ["links", "links.html"]
    ];

    const navigation = document.createElement("nav");
    navigation.className = "navbar mt-3";
    navigation.setAttribute("aria-label", "Main navigation");

    pages.forEach(([name, path]) => {
        const link = document.createElement("a");

        link.href = base + path;
        link.textContent = name;
        link.className = "nav-tab";

        // Highlight the tab for the current page.
        if (name === currentPage) {
            link.classList.add("nav-active");
            link.setAttribute("aria-current", "page");
        }

        navigation.append(link);
    });

    container.append(navigation);

    // Desktop: changelog | main content | widgets.
    const columns = document.createElement("div");
    columns.className =
        "mt-4 grid items-start gap-4 md:grid-cols-[210px_1fr] lg:grid-cols-[210px_1fr_210px]";

    container.append(columns);

    const left = document.createElement("aside");
    left.className = "min-w-0 space-y-4";

    left.innerHTML = `
        <section
            class="changelog-window"
            aria-labelledby="changelog-title"
        >
            <div class="changelog-titlebar">
                <h2 id="changelog-title" class="font-pixel">
                    changelog
                </h2>
                <span aria-hidden="true">x</span>
            </div>

            <div class="changelog-room">
                # ami’s little corner
            </div>

            <div
                class="changelog-chat"
                role="region"
                aria-label="Dated updates from aminah"
                tabindex="0"
            >
                <ol class="space-y-3"></ol>
            </div>

            <div class="changelog-inputbar">
                <span aria-hidden="true">›</span>
                <input
                    readonly
                    aria-label="Changelog input — read only"
                    value="just leaving a little update…"
                />
            </div>
        </section>
    `;

    // Oldest first. Add future updates at the bottom.
    const updates = [
        [
            "2026-11-26",
            "26 nov 26",
            "site launched ✦"
        ],
        [
            "2026-11-27",
            "27 nov 26",
            "blog posts support photos"
        ],
        [
            "2026-11-27",
            "27 nov 26",
            "certs are now flip cards"
        ],
        [
            "2026-11-27",
            "27 nov 26",
            "new layout: nav under title"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "changelog got a little chatroom makeover!"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "a new greeting, serif lettering & a spot for my photo (:"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "added my real experience & grouped roles into sub-timelines"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "big glow-up! folders, stickers, a typing intro & bouncy buttons ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "blog posts got their own pages & tags, plus a new links showcase"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "project journals are open! sidebar windows on every page & a centred links carousel ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "updated my heading: 2nd year electronic and computer engineer"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "a red-led palette, a simpler intro & softer square links — with notes below the slider ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "out with the dusty purple, in with cherry red & coral pink! brighter, not neon ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "purple is back — deeper & richer, alongside cherry red and charcoal ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "back to my original soft-purple colours & charcoal ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "retro desktop is here — crisp windows, purple title bars & squared tabs ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "original rounded layout restored — exploring colour combinations only ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "phone-friendly pages, tidier links & newest updates at the bottom ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "links sit to the right with a little 'what to say' note on the left ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "the showcased link's name & note now sit centred ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "a wider page, widgets on the right, more blog photos & soft heading lines ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "a new about page (under construction!) & a currently learning window ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "the about page is now my bedroom — click things to explore ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "my room is now a purple line drawing — and my cat is napping on the bed ✦"
        ],
        [
            "2026-11-30",
            "30 nov 26",
            "my room is lavender lines on black paper again — 2D outlines only ✦"
        ]
    ];

    const updateList = left.querySelector("ol");

    if (updateList) {
        updates.forEach(([dateTime, dateLabel, note]) => {
            const item = document.createElement("li");
            item.className = "changelog-message";

            const metadata = document.createElement("div");
            metadata.className = "changelog-meta";

            const author = document.createElement("span");
            author.className = "font-semibold";
            author.textContent = "aminah";

            const date = document.createElement("time");
            date.dateTime = dateTime;
            date.textContent = dateLabel;

            const bubble = document.createElement("p");
            bubble.className = "changelog-bubble";
            bubble.textContent = note;

            metadata.append(author, date);
            item.append(metadata, bubble);
            updateList.append(item);
        });
    }

    // Move this page's main content into the middle.
    columns.append(left, main);

    const right = document.createElement("aside");
    right.className =
        "min-w-0 space-y-4 md:col-start-1 lg:col-start-3 lg:row-start-1";

    // EDIT: learning topics, percentages, stats and music.
    right.innerHTML = `
        <div class="mini-window">
            <div class="mini-title">
                <span>currently_learning.exe</span>
                <span aria-hidden="true">x</span>
            </div>

            <ul class="space-y-2 p-3">
                <li class="program-row">
                    <span>DSA</span>
                    <span class="skill-bar">
                        <span style="width: 25%; animation-delay: 0s"></span>
                    </span>
                </li>
                <li class="program-row">
                    <span>PCB design</span>
                    <span class="skill-bar">
                        <span style="width: 40%; animation-delay: 0.15s"></span>
                    </span>
                </li>
                <li class="program-row">
                    <span>Linux</span>
                    <span class="skill-bar">
                        <span style="width: 55%; animation-delay: 0.3s"></span>
                    </span>
                </li>
                <li class="program-row">
                    <span>Networking</span>
                    <span class="skill-bar">
                        <span style="width: 45%; animation-delay: 0.45s"></span>
                    </span>
                </li>
            </ul>
        </div>

        <div class="mini-window">
            <div class="mini-title">
                <span>stats.exe</span>
                <span aria-hidden="true">x</span>
            </div>

            <div class="grid grid-cols-3 gap-1.5 p-2">
                <div class="stat-chip">
                    <p class="font-pixel text-base">15</p>
                    <p class="text-[9px]">roles</p>
                </div>
                <div class="stat-chip">
                    <p class="font-pixel text-base">6</p>
                    <p class="text-[9px]">projects</p>
                </div>
                <div class="stat-chip">
                    <p class="font-pixel text-base">4</p>
                    <p class="text-[9px]">certs</p>
                </div>
            </div>

            <div class="now-playing">
                <p class="font-pixel text-[10px]">now playing ♪</p>
                <p class="text-xs">lofi beats to debug to</p>
                <span class="np-bar"><span></span></span>
            </div>
        </div>
    `;

    columns.append(right);

    const footer = document.createElement("footer");
    footer.className =
        "mt-4 text-center text-xs text-muted-foreground";

    footer.textContent =
        "© 2026 Aminah Ip · best viewed in any browser · visitors: 0 0 4 2 0 7";

    container.append(footer);
    document.body.prepend(background);

    // About: connect each room button to its pop-up.
    document.querySelectorAll("[data-room-dialog]").forEach((button) => {
        button.addEventListener("click", () => {
            const dialog = document.getElementById(
                button.dataset.roomDialog
            );

            if (dialog instanceof HTMLDialogElement) {
                dialog.showModal();
            }
        });
    });

    // Certificates: keep the hidden face out of keyboard navigation.
    document.querySelectorAll(".certificate-entry").forEach((entry) => {
        const button = entry.querySelector(".flip");
        const front = entry.querySelector(".flip-front");
        const back = entry.querySelector(".flip-back");
        const verification = entry.querySelector(".certificate-verify");

        if (!button || !front || !back || !verification) return;

        function updateCertificate() {
            const flipped = button.getAttribute("aria-pressed") === "true";

            front.inert = flipped;
            back.inert = !flipped;
            front.setAttribute("aria-hidden", String(flipped));
            back.setAttribute("aria-hidden", String(!flipped));

            verification.hidden = !flipped;

            button.setAttribute(
                "aria-label",
                `${button.dataset.name} — ${flipped ? "show front" : "show details"}`
            );
        }

        updateCertificate();

        // script.js flips the card; then we update accessibility.
        button.addEventListener("click", () => {
            queueMicrotask(updateCertificate);
        });
    });
})();
