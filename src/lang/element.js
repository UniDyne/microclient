Element.expand({
	toggleDisplay: function(b) { b=b||true; this.style['display'] = (this.style['display'] == 'block' || !b) ? 'none' : 'block'; },
	onlyMe: function(s) {
		var p = this.parentElement; for(var i = 0; i < p.children.length; i++) p.children[i].classList.remove(s);
		this.classList.add(s);
	},
	empty: function() {while(this.lastChild)this.removeChild(this.lastChild);},
	remove: function() {this.parentElement.removeChild(this);},
	applyStyles: function(s){for(var k in s)this.style[k]=s[k];}
});