
/* ========================================
   HOME PAGE - REVEAL ANIMATION
======================================== */

document.documentElement.classList.add("lep-home-motion-ready");

const lepHomeRevealElements = document.querySelectorAll(
    ".lep-home-reveal"
);

if ("IntersectionObserver" in window) {

    const lepHomeObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("lep-home-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    lepHomeRevealElements.forEach((element) => {
        lepHomeObserver.observe(element);
    });

} else {

    lepHomeRevealElements.forEach((element) => {
        element.classList.add("lep-home-visible");
    });

}
// *********************************************************************