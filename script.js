// 1. CERTIFICATES: tap a card to turn it over.
document.querySelectorAll(".flip").forEach((card) => {
    card.addEventListener("click", (event) => {
        // Let verification links open normally.
        if (event.target.closest("a")) return;

        const inner = card.querySelector(".flip-inner");

        // Skip a card if its inner section is missing.
        if (!inner) return;

        const flipped = inner.classList.toggle("is-flipped");

        // Tell screen readers whether it is flipped.
        card.setAttribute("aria-pressed", String(flipped));
    });
});

// 2. LINKS: drag the bar or select a smaller logo.
// Edit names, URLs and notes inside links.html.
const slider = document.querySelector(".links-range");

const items = Array.from(
    document.querySelectorAll(".orbit-item")
);

const labels = items.map((item) => {
    return item.querySelector(".orbit-control")?.dataset.label || "";
});

const counter = document.querySelector("#link-status");
const caption = document.querySelector("#link-description");

// Move the chosen logo into the centre.
function showLink(selected) {
    // Other pages do not have a gallery.
    if (!slider || !items.length) return;

    slider.value = String(selected);

    slider.setAttribute(
        "aria-valuetext",
        labels[selected] || ""
    );

    items.forEach((item, index) => {
        // Wrap around to the other end of the list.
        const distance =
            (index - selected + items.length) % items.length;

        const position =
            distance <= items.length / 2
                ? distance
                : distance - items.length;

        // Only the centre and its neighbours are visible.
        const hidden = Math.abs(position) > 1;

        item.dataset.position = String(position);
        item.setAttribute("aria-hidden", String(hidden));

        const control = item.querySelector(".orbit-control");

        if (!control) return;

        // Keyboard users skip the hidden logos.
        control.tabIndex = hidden ? -1 : 0;

        control.setAttribute(
            "aria-label",
            `${position === 0 ? "Open" : "Showcase"} ${labels[index]}`
        );

        control.setAttribute(
            "role",
            position === 0 ? "link" : "button"
        );
    });

    // Update the name below the slider.
    if (counter) {
        counter.textContent = labels[selected] || "";
    }

    const active =
        items[selected]?.querySelector(".orbit-control");

    // Update its description too.
    if (caption) {
        caption.textContent = active?.dataset.note || "";
    }
}

// Give each logo its click and keyboard actions.
items.forEach((item, index) => {
    const control = item.querySelector(".orbit-control");

    if (!control) return;

    function activate(event) {
        event.preventDefault();

        // Select a smaller logo before opening its link.
        if (item.dataset.position !== "0") {
            showLink(index);
            return;
        }

        const url = control.dataset.url;

        if (!url) return;

        // Email links open a new email draft.
        if (url.startsWith("mailto:")) {
            window.location.href = url;
            return;
        }

        // Website links open safely in another tab.
        window.open(url, "_blank", "noopener,noreferrer");
    }

    control.addEventListener("click", activate);

    control.addEventListener("keydown", (event) => {
        if (control.tagName === "A" && event.key === " ") {
            activate(event);
        }
    });
});

// Change the featured logo while the handle moves.
slider?.addEventListener("input", () => {
    showLink(Number(slider.value));
});

// Set the starting logo.
if (slider) {
    showLink(Number(slider.value));
}

// 3. CHANGELOG: open at the latest message.
document.querySelectorAll(".changelog-chat").forEach((chat) => {
    chat.scrollTop = chat.scrollHeight;

    // Fonts can change the height of the messages.
    document.fonts.ready.then(() => {
        chat.scrollTop = chat.scrollHeight;
    });
});
