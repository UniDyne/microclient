Function.expand({
	subclass: function(constructor) {
		function surrogate() {}
		surrogate.prototype = this.prototype;
		var protoObj = new surrogate();
		protoObj.constructor = constructor;
		constructor.prototype = protoObj;
	}
});
