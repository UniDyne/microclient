U.expand({
    start: function(cb) {
        this.readyState === "loading" ? this.addEventListener('DOMContentLoaded',cb) : T.setTimeout(cb,100);
    }
});
