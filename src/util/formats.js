const Format = {}.expand({
	fixed: x=>x.toFixed(2),
	fixedsep: x=>x.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,','),
	percent: x=>((x*100)>>0)+'%',
	taxrate: x=>(x*100).toFixed(3)+'%',
	isodate: x=>new Date(x).toISOString().split('T')[0],
	yesno: x=>x?'Yes':'No'
});
