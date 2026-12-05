(function () {
    function initHistoryCalendar() {
        var container = document.getElementById('history-container');
        if (!container) return;

        function append(parent, text) {
            if (typeof text === 'string') {
                var temp = document.createElement('div');
                temp.innerHTML = text;
                var frag = document.createDocumentFragment();
                while (temp.firstChild) {
                    frag.appendChild(temp.firstChild);
                }
                parent.appendChild(frag);
            } else {
                parent.appendChild(text);
            }
        }

        function history_get_data() {
            var myDate = new Date();
            var myMonth = myDate.getMonth() + 1;
            var getMonth = myMonth < 10 ? "0" + String(myMonth) : String(myMonth);
            var dateNum = myDate.getDate();
            var getDate = dateNum < 10 ? "0" + String(dateNum) : String(dateNum);
            var getMonthDate = "S" + getMonth + getDate;
            return ["/vendor/history-calendar/json/" + getMonth + ".json", getMonthDate];
        }

        var history_data = history_get_data();
        fetch(history_data[0]).then(function (data) { return data.json(); }).then(function (data) {
            var list = data[history_data[1]] || [];
            var html_item = '';
            for (var i = 0; i < list.length; i++) {
                var item = list[i];
                html_item += '<div class="swiper-slide history_slide"><span class="history_slide_time">A.D.' +
                    item.year + '</span>' + '<span class="history_slide_link">' + item.title + '</span></div>';
            }
            var history_container_wrapper = document.getElementById('history_container_wrapper');
            if (!history_container_wrapper) return;
            history_container_wrapper.innerHTML = '';
            append(history_container_wrapper, html_item);

            if (typeof Swiper !== 'undefined') {
                var swiper_history = new Swiper('.history_swiper-container', {
                    passiveListeners: true,
                    spaceBetween: 30,
                    effect: 'coverflow',
                    coverflowEffect: {
                        rotate: 30,
                        slideShadows: false,
                    },
                    loop: true,
                    direction: 'vertical',
                    autoplay: {
                        disableOnInteraction: true,
                        delay: 5000
                    },
                    mousewheel: false,
                });

                var history_comtainer = document.getElementById('history-container');
                if (history_comtainer) {
                    history_comtainer.onmouseenter = function () {
                        swiper_history.autoplay.stop();
                    };
                    history_comtainer.onmouseleave = function () {
                        swiper_history.autoplay.start();
                    };
                }
            }
        }).catch(function (err) {
            console.error('Failed to load history calendar data:', err);
        });
    }

    if (document.readyState === 'loading' || (typeof Swiper === 'undefined' && document.readyState === 'interactive')) {
        document.addEventListener('DOMContentLoaded', initHistoryCalendar, { once: true });
    } else {
        initHistoryCalendar();
    }
})();
