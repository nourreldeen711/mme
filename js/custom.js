(function () {
	'use strict';

	var tinyslider = function () {
		var el = document.querySelectorAll('.testimonial-slider');

		if (el.length > 0) {
			var slider = tns({
				container: '.testimonial-slider',
				items: 1,
				axis: "horizontal",
				controlsContainer: "#testimonial-nav",
				swipeAngle: false,
				speed: 700,
				nav: true,
				controls: true,
				autoplay: true,
				autoplayHoverPause: true,
				autoplayTimeout: 3500,
				autoplayButtonOutput: false
			});
		}
	};
	tinyslider();




	var sitePlusMinus = function () {

		var value,
			quantity = document.getElementsByClassName('quantity-container');

		function createBindings(quantityContainer) {
			var quantityAmount = quantityContainer.getElementsByClassName('quantity-amount')[0];
			var increase = quantityContainer.getElementsByClassName('increase')[0];
			var decrease = quantityContainer.getElementsByClassName('decrease')[0];
			increase.addEventListener('click', function (e) { increaseValue(e, quantityAmount); });
			decrease.addEventListener('click', function (e) { decreaseValue(e, quantityAmount); });
		}

		function init() {
			for (var i = 0; i < quantity.length; i++) {
				createBindings(quantity[i]);
			}
		};

		function increaseValue(event, quantityAmount) {
			value = parseInt(quantityAmount.value, 10);

			console.log(quantityAmount, quantityAmount.value);

			value = isNaN(value) ? 0 : value;
			value++;
			quantityAmount.value = value;
		}

		function decreaseValue(event, quantityAmount) {
			value = parseInt(quantityAmount.value, 10);

			value = isNaN(value) ? 0 : value;
			if (value > 0) value--;

			quantityAmount.value = value;
		}

		init();

	};
	sitePlusMinus();


})()






var TxtType = function (el, toRotate, period) {
	this.toRotate = toRotate;
	this.el = el;
	this.loopNum = 0;
	this.period = parseInt(period, 10) || 2000;
	this.txt = '';
	this.tick();
	this.isDeleting = false;
};

TxtType.prototype.tick = function () {
	var i = this.loopNum % this.toRotate.length;
	var fullTxt = this.toRotate[i];

	if (this.isDeleting) {
		this.txt = fullTxt.substring(0, this.txt.length - 1);
	} else {
		this.txt = fullTxt.substring(0, this.txt.length + 1);
	}

	this.el.innerHTML = '<span class="wrap">' + this.txt + '</span>';

	var that = this;
	var delta = 200 - Math.random() * 100;

	if (this.isDeleting) { delta /= 2; }

	if (!this.isDeleting && this.txt === fullTxt) {
		delta = this.period;
		this.isDeleting = true;
	} else if (this.isDeleting && this.txt === '') {
		this.isDeleting = false;
		this.loopNum++;
		delta = 500;
	}

	setTimeout(function () {
		that.tick();
	}, delta);
};

window.onload = function () {
	var elements = document.getElementsByClassName('typewrite');
	for (var i = 0; i < elements.length; i++) {
		var toRotate = elements[i].getAttribute('data-type');
		var period = elements[i].getAttribute('data-period');
		if (toRotate) {
			new TxtType(elements[i], JSON.parse(toRotate), period);
		}
	}
	// INJECT CSS
	var css = document.createElement("style");
	css.type = "text/css";
	css.innerHTML = ".typewrite > .wrap { border-right: 0.08em solid #fff}";
	document.body.appendChild(css);
};


window.addEventListener("DOMContentLoaded", () => {
	setTimeout(() => {
		document.getElementById("myElement").style.display = "block";
	}, 5000); // 5000ms = 5 ثواني
});




window.addEventListener('DOMContentLoaded', () => {
	// تشغيل الصوت عند التحميل
	const playSound = () => {
		const sound = document.getElementById('splash-sound');

		// حل بديل إذا لم يعمل الصوت
		sound.catch(e => {
			console.log("تعذر تشغيل الصوت:", e);
			const fallbackSound = new Audio('splash-sound.mp3');
			fallbackSound.play().catch(e => console.log("فشل التشغيل البديل:", e));
		});

		sound.play().catch(e => console.log("يحتاج المستخدم للتفاعل أولاً"));
	};

	// تفعيل الصوت عند أول ضغطة (حل لمشكلة سياسة المتصفح)
	document.body.addEventListener('click', () => {
		playSound();
		document.body.removeEventListener('click', playSound);
	}, { once: true });

	// أنيميشن الحروف
	const letters = document.querySelectorAll('.name-letter');
	letters.forEach((letter, index) => {
		setTimeout(() => {
			letter.style.transition = 'all 0.5s ease';
			letter.style.opacity = '1';
			letter.style.transform = 'translateY(0)';

			setTimeout(() => {
				letter.style.transform = 'translateY(-5px)';
				setTimeout(() => letter.style.transform = 'translateY(0)', 200);
			}, 300);
		}, index * 200);
	});

	// إخفاء الشاشة بعد 4 ثواني
	setTimeout(() => {
		document.querySelector('.splash').style.opacity = '0';
		setTimeout(() => {
			document.querySelector('.splash').style.display = 'none';
		}, 1000);
	}, 4000);
});









  // حدِّد الأزرار/اللينكات اللي تِحب تعمل لها انتقال متحرك
  document.addEventListener('click', function(e) {
    const link = e.target.closest('a, button[data-href]');
    if (!link) return;

    // استخرج الرابط
    const href = link.tagName === 'A' ? link.href : link.dataset.href;
    if (!href || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // سيب الاختصارات

    // لو نفس الدومين (عشان ما نكسر الروابط الخارجية)
    const sameOrigin = link.tagName === 'A' ? (new URL(href, location.href)).origin === location.origin : true;
    if (!sameOrigin) return;

    e.preventDefault();
    // شغّل أنيميشن الخروج
    document.body.classList.add('page-out');

    // بعد ما الأنيميشن يخلص روح للصفحة
    const go = () => window.location.href = href;
    // fallback بمهلة صغيرة لو مفيش animationend
    let timer = setTimeout(go, 350);
    document.body.addEventListener('animationend', function handler(ev) {
      if (ev.animationName === 'page-out') {
        document.body.removeEventListener('animationend', handler);
        clearTimeout(timer);
        go();
      }
    });
  });







