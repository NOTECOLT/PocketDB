Vue.directive("stuck", {
    inserted(el) {
        el._stuckObserver = new IntersectionObserver(
            ([entry]) => el.classList.toggle("is-stuck", entry.intersectionRatio < 1),
            { threshold: [1] }
        );
        el._stuckObserver.observe(el);
    },
    unbind(el) {
        el._stuckObserver.disconnect();
        delete el._stuckObserver;
    },
});
