const scopeEval = (x, scope) => x.trim().split('.').reduce((o,i) => i==='this'||i==='self' ? scope : i==='' ? o : o ? o[i] ?? undefined : o, scope);
const RXVAR = /%\(([A-Za-z0-9_\|]*)\)/g;

String.expand({
    procTmpl: function(d) {
        return this.replace(RXVAR, (w,g) => {
            g=g.split('|');
            var r=scopeEval(g[0],d);
            return g.length>1&&r!==undefined?Format[g[1]](r):r??'';
        });
    }
});

const TemplateCache = (function() {
    const index = [];
    const cache = new Map();
    const CACHE_SIZE = 16;

    return {
        get: function(id) {
            if(!cache.has(id)) return null;
            let i = index.findIndex(e => e==id);
            if(i >= 0) index.splice(i,1);
            index.push(id);
            return cache.get(id);
        },
        set: function(id, entry) {
            cache.set(id, entry);
            index.push(id);
            while(index.length > CACHE_SIZE) {
                let id = index.shift();
                cache.delete(id);
            }
            return entry;
        },
        flush: function(id) {
            let entry = cache.get(id);
            if(entry) {
                let i = index.findIndex(e => e==id);
                if(i >= 0) index.splice(i,1);
                cache.delete(id);
            }
            return entry;
        }
    };
})();

/* async only when template first loaded from remote (if applicable) */
async function getTemplate(parse, id) {
    let d = TemplateCache.get(id);
    if(d) return d;

    let t = U.querySelector(`script[type='x/template'][id='${id}']`);
    if(t==null) return null;

    let s = t.getAttribute('src');
    if(s!=null) try {
        const resp = await fetch(s), txt = await resp.text();
        t.removeAttribute('src'); t.innerText = txt;
    } catch(e) { return null; }
    
    try { d = parse ? JSON.parse(t.innerText) : t.innerText; }
    catch(e) { return null; }

    TemplateCache.set(id, d);
    return d;
}

async function getTemplates(parse, ids) {
    const res = {};
    ids.forEach(async id => {
        try {
            res[id] = await ex.getTemplate(parse, id);
        } catch(e) { console.log(e); }
    });
    return res;
}
