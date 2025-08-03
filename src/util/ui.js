Element.expand({
    initUI: function() {
        var ui = {}, eaCtrls = this.querySelectorAll('[data-uid], [data-uix], [data-widget], input');
        for(var i = 0; i < eaCtrls.length; i++) {
            if(eaCtrls[i].hasAttribute('data-uix')) {
                ui[eaCtrls[i].getAttribute('data-uix')] = eaCtrls[i].initUI();
                ui[eaCtrls[i].getAttribute('data-uix')]['self'] = eaCtrls[i];
                continue;
            }
            let uix = eaCtrls[i].closest('[data-uix]');
            if(uix && uix != this && this.contains(uix)) continue;
            
            var t = eaCtrls[i].getAttribute('data-widget'),
                n = eaCtrls[i].getAttribute('data-uid') || eaCtrls[i].id,
                //e = (t && ControlTypes[t]) ? ControlTypes[t](eaCtrls[i]) : eaCtrls[i];
                e = eaCtrls[i];
            if(n) ui[n] = e;
        }
        
        return ui;
    }
});

/* build a UI from a template */
// @def = Definition (JSON)
// @dx = Data object
// @ui = Containing UI (or null)
// @h = Handler object (or null)
// @ut = Use template interpolation (bool)
function procUI(def,dx,ui,h,ut) {
    dx=def.dx??dx;
    h=def.h??h;
    ut=def.ut??ut;
    ui=ui??{};var m={c:'class',s:'style',it:'type',is:'size',iv:'value',ps:'src',la:'href'};
    var ele = U.createElement(def.t||def.type||'div');
    Object.keys(def).forEach((x)=>(m[x]?ele.setAttribute(m[x],ut?def[x].procTmpl(dx):def[x]):null));

    if(def.cn)def.cn.forEach((x)=>{var p=ex.procUI(x,dx,ui,h,ut);ele.appendChild(p.e);});
    if(def.a)Object.keys(def.a).forEach((x)=>ele.setAttribute(x,def.a[x].toString().procTmpl(dx)));
    if(def.d)Object.keys(def.d).forEach((x)=>ele.setAttribute('data-'+x,def.d[x].toString().procTmpl(dx)));
    if(def.bind) ele.xdata=dx;
    if(def.so)ele.applyStyles(def.so);

    if(def.tx)ele.innerText=ut?String(def.tx).procTmpl(dx):def.tx;
    else if(def.ht)ele.innerHTML=ut?String(def.ht).procTmpl(dx):def.ht;
    
    if(def.ec)ele.addEventListener('click',def.ec);
    else if(def.ui&&h&&h[def.ui])ele.addEventListener('click',h[def.ui]);
    if(def.ui)ui[def.ui]=ele;
    
    return {e:ele,ui:ui};
}

function getPaginator(pages, cb) {
    let links = [], count = Math.ceil(pages.total/pages.count);
    if(pages.total > pages.count) {
        links.push({t:'li',c:'page-item'+(pages.num==1?' disabled':''),cn:[{t:'a',c:'page-link',a:{href:'javascript:','aria-label':'Previous'},ht:'&laquo;',ec:()=>pages.num>1?cb(pages.num-1):null}]});
        for(let i = 1; i <= count; i++) (cur=>links.push({t:'li',a:(pages.num==cur?{'aria-current':'page'}:{}),c:'page-item'+(pages.num==cur?' active':''),cn:[{t:'a',c:'page-link',a:{href:'javascript:'},tx:''+cur,ec:()=>pages.num!=cur?cb(cur):null}]}))(i);
        links.push({t:'li',c:'page-item'+(pages.num==count?' disabled':''),cn:[{t:'a',c:'page-link',a:{href:'javascript:','aria-label':'Next'},ht:'&raquo;',ec:()=>pages.num<count?cb(pages.num+1):null}]});
    }
    let {e,ui} = ex.procUI({t:'nav',a:{'aria-label':'...'},cn:[{t:'ul',c:'pagination',cn:links}]});
    return e;
}

function hookClicks(kvp, evts) {
    for(const k in evts)
        if(kvp[k]) kvp[k].addEventListener('click', evts[k]);
}
