Object.defineProperty(Object.prototype, 'expand', {
    value: function(o) {
        const $ = this.prototype || this;
        for(const k in o)
            if(Object.prototype.hasOwnProperty.call(o, k))
                Object.defineProperty($, k, {
                    value: (typeof o[k] === 'function' && $ == this) ? o[k].bind($) : o[k]
                });
        return $;
    }
});
