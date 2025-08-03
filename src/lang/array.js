
function getSort(by,dir) {
    return (a,b) => {
        let q = a[by], r = b[by];
        let x = typeof q, y = typeof r;
        if(x==y && x == 'string') q = q.toUpperCase(), r = r.toUpperCase();
        if(!isNaN(q) && !isNaN(r)) return dir?q-r:r-q;
        return q > r ? (dir?1:-1):(dir?-1:1);
    }
}
