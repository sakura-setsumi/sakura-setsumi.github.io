function clockUpdateTime(info, city) {
  console.log('clockUpdateTime called with info:', info, 'city:', city);
  
  let currentColor = '#000';
  try {
    switch (info.now.icon) {
      case '100':
        currentColor = '#fdcc45';
        break;
      case '101':
        currentColor = '#fe6976';
        break;
      case '102':
      case '103':
        currentColor = '#fe7f5b';
        break;
      case '104':
      case '150':
      case '151':
      case '152':
      case '153':
      case '154':
      case '800':
      case '801':
      case '802':
      case '803':
      case '804':
      case '805':
      case '806':
      case '807':
        currentColor = '#2152d1';
        break;
      case '300':
      case '301':
      case '305':
      case '306':
      case '307':
      case '308':
      case '309':
      case '310':
      case '311':
      case '312':
      case '313':
      case '314':
      case '315':
      case '316':
      case '317':
      case '318':
      case '350':
      case '351':
      case '399':
        currentColor = '#49b1f5';
        break;
      case '302':
      case '303':
      case '304':
        currentColor = '#fdcc46';
        break;
      case '400':
      case '401':
      case '402':
      case '403':
      case '404':
      case '405':
      case '406':
      case '407':
      case '408':
      case '409':
      case '410':
      case '456':
      case '457':
      case '499':
        currentColor = '#a3c2dc';
        break;
      case '500':
      case '501':
      case '502':
      case '503':
      case '504':
      case '507':
      case '508':
      case '509':
      case '510':
      case '511':
      case '512':
      case '513':
      case '514':
      case '515':
        currentColor = '#97acba';
        break;
      case '900':
      case '999':
        currentColor = 'red';
        break;
      case '901':
        currentColor = '#179fff;';
        break;
      default:
        break;
    }
  } catch (e) {
    console.error('Error in color switch:', e);
  }

  var clock_box = document.getElementById('hexo_electric_clock');
  if (!clock_box) {
    console.error('hexo_electric_clock element not found!');
    return;
  }

  // 获取安全的值，如果不存在就用默认值
  const windDir = (info && info.now && info.now.windDir) ? info.now.windDir : '无风';
  const temp = (info && info.now && info.now.temp) ? info.now.temp : '--';
  const humidity = (info && info.now && info.now.humidity) ? info.now.humidity : '--';
  const text = (info && info.now && info.now.text) ? info.now.text : '天气';
  const icon = (info && info.now && info.now.icon) ? info.now.icon : '100';
  const safeCity = city ? city : '未知';

  console.log('Using values - windDir:', windDir, 'temp:', temp, 'humidity:', humidity, 'text:', text, 'icon:', icon, 'city:', safeCity);

  clock_box_html = `
  <div class="clock-row">
    <span id="card-clock-clockdate" class="card-clock-clockdate"></span>
    <span class="card-clock-weather"><i class="qi-${icon}-fill" style="color: ${currentColor}"></i> ${text} <span>${temp}</span> ℃</span>
    <span class="card-clock-humidity">💧 ${humidity}%</span>
  </div>
  <div class="clock-row">
    <span id="card-clock-time" class="card-clock-time"></span>
  </div>
  <div class="clock-row">
    <span class="card-clock-windDir"> <i class="qi-gale"></i> ${windDir}</span>
    <span class="card-clock-location">${safeCity}</span>
    <span id="card-clock-dackorlight" class="card-clock-dackorlight"></span>
  </div>
  `;
  
  var week = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  var card_clock_loading_dom = document.getElementById('card-clock-loading');
  if (card_clock_loading_dom) {
    card_clock_loading_dom.innerHTML = '';
  }
  clock_box.innerHTML = clock_box_html;
  
  function updateTime() {
    var cd = new Date();
    var card_clock_time =
      zeroPadding(cd.getHours(), 2) +
      ':' +
      zeroPadding(cd.getMinutes(), 2) +
      ':' +
      zeroPadding(cd.getSeconds(), 2);
    var card_clock_date =
      zeroPadding(cd.getFullYear(), 4) +
      '-' +
      zeroPadding(cd.getMonth() + 1, 2) +
      '-' +
      zeroPadding(cd.getDate(), 2) +
      ' ' +
      week[cd.getDay()];
    var card_clock_dackorlight = cd.getHours();
    var card_clock_dackorlight_str = '';
    if (card_clock_dackorlight > 12) {
      card_clock_dackorlight -= 12;
      card_clock_dackorlight_str = ' PM';
    } else {
      card_clock_dackorlight_str = ' AM';
    }
    if (document.getElementById('card-clock-time')) {
      var card_clock_time_dom = document.getElementById('card-clock-time');
      var card_clock_date_dom = document.getElementById('card-clock-clockdate');
      var card_clock_dackorlight_dom = document.getElementById('card-clock-dackorlight');
      if (card_clock_time_dom) card_clock_time_dom.innerHTML = card_clock_time;
      if (card_clock_date_dom) card_clock_date_dom.innerHTML = card_clock_date;
      if (card_clock_dackorlight_dom) card_clock_dackorlight_dom.innerHTML = card_clock_dackorlight_str;
    }
  }
  
  function zeroPadding(num, digit) {
    var zero = '';
    for (var i = 0; i < digit; i++) {
      zero += '0';
    }
    return (zero + num).slice(-digit);
  }
  
  var timerID = setInterval(updateTime, 1000);
  updateTime();
}

function getIpInfo() {
  console.log('getIpInfo called, clock_rectangle:', typeof clock_rectangle !== 'undefined' ? clock_rectangle : 'NOT DEFINED');
  
  let defaultInfo = {
    city: '长沙市',
    qweather_url: ''
  };
  
  try {
    if (typeof clock_default_rectangle_enable !== 'undefined' && clock_default_rectangle_enable === 'true' && defaultInfo) {
      fetch(`https://restapi.amap.com/v3/geocode/regeo?key=${typeof gaud_map_key !== 'undefined' ? gaud_map_key : ''}&location=${typeof clock_rectangle !== 'undefined' ? clock_rectangle : '112.9388,28.2282'}`)
      .then(regeo_res => regeo_res.json())
      .then(regeo_data => {
        let rectangleCity = defaultInfo.city;
        if (regeo_data && regeo_data.status === "1" && regeo_data.regeocode && regeo_data.regeocode.addressComponent) {
          const addressComponent = regeo_data.regeocode.addressComponent;
          rectangleCity = Array.isArray(addressComponent.city) ? addressComponent.province : addressComponent.city;
        }
        
        fetch(`https://devapi.qweather.com/v7/weather/now?location=${typeof clock_rectangle !== 'undefined' ? clock_rectangle : '112.9388,28.2282'}&key=${typeof qweather_key !== 'undefined' ? qweather_key : ''}`)
        .then(res => res.json())
        .then(data => {
          if (document.getElementById('hexo_electric_clock')) {
            let finalCity = rectangleCity ? rectangleCity : defaultInfo.city;
            console.log('Calling clockUpdateTime with data:', data, 'city:', finalCity);
            clockUpdateTime(data, finalCity);
          }
        })
        .catch(err => {
          console.error('Error fetching weather:', err);
          clockUpdateTime({ now: { icon: '100', text: '晴', temp: '25', humidity: '60', windDir: '东北风' } }, '长沙市');
        });
      })
      .catch(err => {
        console.error('Error fetching location:', err);
        clockUpdateTime({ now: { icon: '100', text: '晴', temp: '25', humidity: '60', windDir: '东北风' } }, '长沙市');
      });
    } else {
      fetch(`https://restapi.amap.com/v3/ip?key=${typeof gaud_map_key !== 'undefined' ? gaud_map_key : ''}`)
      .then(res => res.json())
      .then(data => {
        let qweather_url_location = (data && data.rectangle) ? data.rectangle.split(';')[0] : '112.9388,28.2282';

        defaultInfo.qweather_url = `https://devapi.qweather.com/v7/weather/now?location=${qweather_url_location}&key=${typeof qweather_key !== 'undefined' ? qweather_key : ''}`;

        if (Array.isArray(data.rectangle) || !data.rectangle) {
          fetch(`https://restapi.amap.com/v3/geocode/regeo?key=${typeof gaud_map_key !== 'undefined' ? gaud_map_key : ''}&location=${typeof clock_rectangle !== 'undefined' ? clock_rectangle : '112.9388,28.2282'}`)
          .then(regeo_res => regeo_res.json())
          .then(regeo_data => {
            if (regeo_data && regeo_data.status === "1" && regeo_data.regeocode && regeo_data.regeocode.addressComponent) {
              const addressComponent = regeo_data.regeocode.addressComponent;
              defaultInfo.city = Array.isArray(addressComponent.city) ? addressComponent.province : addressComponent.city;
            }
            return data;
          })
          .then((data3) => {
            fetch(defaultInfo.qweather_url)
            .then(r => r.json())
            .then(resNotfindByIp => {
              if (document.getElementById('hexo_electric_clock')) {
                let cityVar = (data3 && data3.city && !Array.isArray(data3.city)) ? data3.city : defaultInfo.city;
                clockUpdateTime(resNotfindByIp, cityVar);
              }
            })
            .catch(err => {
              console.error('Error fetching weather:', err);
              clockUpdateTime({ now: { icon: '100', text: '晴', temp: '25', humidity: '60', windDir: '东北风' } }, '长沙市');
            });
          });
        } else {
          fetch(defaultInfo.qweather_url)
          .then(res2 => res2.json())
          .then(data2 => {
            if (document.getElementById('hexo_electric_clock')) {
              let cityVar = (data && data.city && !Array.isArray(data.city)) ? data.city : defaultInfo.city;
              clockUpdateTime(data2, cityVar);
            }
          })
          .catch(err => {
            console.error('Error fetching weather:', err);
            clockUpdateTime({ now: { icon: '100', text: '晴', temp: '25', humidity: '60', windDir: '东北风' } }, '长沙市');
          });
        }
      })
      .catch(err => {
        console.error('Error fetching IP info:', err);
        clockUpdateTime({ now: { icon: '100', text: '晴', temp: '25', humidity: '60', windDir: '东北风' } }, '长沙市');
      });
    }
  } catch (e) {
    console.error('Error in getIpInfo:', e);
    clockUpdateTime({ now: { icon: '100', text: '晴', temp: '25', humidity: '60', windDir: '东北风' } }, '长沙市');
  }
}

console.log('clock.js loaded, calling getIpInfo...');
getIpInfo();
