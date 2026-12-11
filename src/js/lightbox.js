/*
 * Galerie plein écran — pages observées :
 * /les-abeilles-electriques.html
 * /nila.html
 */

(() => {
    const photos = [
        ...document.querySelectorAll(
            ".photo-legended img, main > img[src*=\"fiche-\"]"
        ),
    ];

    if (!photos.length) return;

    const dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Galerie photo");
    dialog.innerHTML = `
        <div class="lightbox-layout">
            <button class="lightbox-close" type="button" aria-label="Fermer la photo agrandie">Fermer</button>
            <button class="lightbox-prev" type="button" aria-label="Photo précédente">Précédente</button>
            <figure>
                <img src="" alt="">
                <figcaption></figcaption>
            </figure>
            <button class="lightbox-next" type="button" aria-label="Photo suivante">Suivante</button>
        </div>
    `;
    document.body.append(dialog);

    const largeImage = dialog.querySelector("figure img");
    const caption = dialog.querySelector("figcaption");
    const closeButton = dialog.querySelector(".lightbox-close");
    const prevButton = dialog.querySelector(".lightbox-prev");
    const nextButton = dialog.querySelector(".lightbox-next");
    let currentIndex = 0;
    let trigger = null;

    photos.forEach((photo, index) => {
        photo.classList.add("lightbox-photo");
        photo.tabIndex = 0;
        photo.setAttribute("role", "button");
        photo.setAttribute("aria-haspopup", "dialog");
        photo.setAttribute("aria-label", `Afficher en grand : ${photo.alt}`);

        photo.addEventListener("click", () => open(index, photo));
        photo.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                open(index, photo);
            }
        });
    });

    function getCaption(photo) {
        const figure = photo.closest("figure");
        return figure?.querySelector("figcaption")?.textContent.trim() || photo.alt;
    }

    function show(index) {
        currentIndex = (index + photos.length) % photos.length;
        const photo = photos[currentIndex];
        largeImage.src = photo.src;
        largeImage.alt = photo.alt;
        caption.textContent = getCaption(photo);
        caption.hidden = !caption.textContent;
    }

    function open(index, photo) {
        trigger = photo;
        show(index);
        dialog.showModal();
        closeButton.focus();
    }

    function close() {
        dialog.close();
        trigger?.focus();
    }

    closeButton.addEventListener("click", close);
    prevButton.addEventListener("click", () => show(currentIndex - 1));
    nextButton.addEventListener("click", () => show(currentIndex + 1));

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) close();
    });

    dialog.addEventListener("cancel", (event) => {
        event.preventDefault();
        close();
    });

    dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") show(currentIndex - 1);
        if (event.key === "ArrowRight") show(currentIndex + 1);
    });
})();
