(() => {
    const reveals = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window) || !reveals.length) {
        reveals.forEach((el) => el.classList.add("is-in"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-in");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
})();

(() => {
    const galleries = document.querySelectorAll(".gallery.style2 > .inner");

    galleries.forEach((inner) => {
        let pointerId = null;
        let startX = 0;
        let startScroll = 0;
        let dragged = false;

        inner.addEventListener("pointerdown", (event) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;

            pointerId = event.pointerId;
            startX = event.clientX;
            startScroll = inner.scrollLeft;
            dragged = false;
            inner.classList.add("is-dragging");
            inner.setPointerCapture(pointerId);
        });

        inner.addEventListener("pointermove", (event) => {
            if (pointerId !== event.pointerId) return;

            const delta = event.clientX - startX;
            if (Math.abs(delta) > 5) dragged = true;
            if (!dragged) return;

            inner.scrollLeft = startScroll - delta;
        });

        const endDrag = (event) => {
            if (pointerId !== event.pointerId) return;

            pointerId = null;
            inner.classList.remove("is-dragging");
        };

        inner.addEventListener("pointerup", endDrag);
        inner.addEventListener("pointercancel", endDrag);

        inner.addEventListener(
            "click",
            (event) => {
                if (!dragged) return;
                event.preventDefault();
                event.stopPropagation();
                dragged = false;
            },
            true
        );

        inner.addEventListener("dragstart", (event) => {
            event.preventDefault();
        });
    });
})();
