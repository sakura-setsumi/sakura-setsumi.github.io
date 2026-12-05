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

        function formatYear(yearStr) {
            var y = String(yearStr || '').trim();
            if (!y) return '';
            return y.charAt(0) === '-' ? ('公元前 ' + y.slice(1) + ' 年') : (y + ' 年');
        }

        function history_get_data() {
            var myDate = new Date();
            var monthNum = myDate.getMonth() + 1;
            var dateNum = myDate.getDate();
            var dateBadge = document.getElementById('history-date-badge');
            if (dateBadge) {
                dateBadge.textContent = monthNum + '月' + dateNum + '日';
            }
            var getMonth = monthNum < 10 ? "0" + String(monthNum) : String(monthNum);
            var getDate = dateNum < 10 ? "0" + String(dateNum) : String(dateNum);
            var getMonthDate = "S" + getMonth + getDate;
            return ["/vendor/history-calendar/json/" + getMonth + ".json", getMonthDate];
        }

        var history_data = history_get_data();
        fetch(history_data[0]).then(function (data) { return data.json(); }).then(function (data) {
            var list = data[history_data[1]] || [];
            var total = list.length;
            var html_item = '';
            for (var i = 0; i < total; i++) {
                var item = list[i];
                var titleHtml = String(item.title || '').trim();
                html_item += '<div class="swiper-slide history_slide">' +
                    '<div class="history_slide_meta">' +
                    '<span class="history_slide_time">' + formatYear(item.year) + '</span>' +
                    '<span class="history_slide_index">' + (i + 1) + ' / ' + total + '</span>' +
                    '</div>' +
                    '<div class="history_slide_link">' + titleHtml + '</div>' +
                    '</div>';
            }
            var history_container_wrapper = document.getElementById('history_container_wrapper');
            if (!history_container_wrapper) return;
            history_container_wrapper.innerHTML = '';
            append(history_container_wrapper, html_item);

            if (typeof Swiper !== 'undefined') {
                var swiper_history = new Swiper('.history_swiper-container', {
                    passiveListeners: true,
                    spaceBetween: 0,
                    effect: 'slide',
                    speed: 550,
                    loop: total > 1,
                    direction: 'vertical',
                    autoplay: total > 1 ? {
                        disableOnInteraction: false,
                        delay: 4500
                    } : false,
                    mousewheel: false
                });

                var history_comtainer = document.getElementById('history-container');
                if (history_comtainer && swiper_history.autoplay) {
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
