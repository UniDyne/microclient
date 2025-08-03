if(!T.Cookies) T.Cookies = {
	get: k => { 
		let v = U.cookie.split('; ').find(c => c.startsWith(`${k}=`))?.split('=')[1];
		return v ? decodeURIComponent(v) : null;
	},
	set: (k,v) => U.cookie = `${k}=${encodeURIComponent(v)}; samesite=lax;`,
	expire: (k) => U.cookie = `${k}=; expires=${(new Date(Date.now() - 3600000)).toUTCString()}; samesite=lax;`
};
