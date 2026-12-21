(() => {
  'use strict';


  const QUICK_CITIES = [
    { name: 'Орехово-Зуево', lat: 55.8067, lon: 38.9618 },
    { name: 'Москва', lat: 55.7558, lon: 37.6173 },
    { name: 'Санкт-Петербург', lat: 59.9343, lon: 30.3351 },
    { name: 'Сочи', lat: 43.5855, lon: 39.7231 },
    { name: 'Горно-Алтайск', lat: 51.9581, lon: 85.9603 },
  ];


  const LEVELS = [
    {
      min: 1, max: 3,
      en: 'Concrete Lid', ru: 'Бетонная крышка',
      desc: 'Плотный облачный покров, туман или осадки. Прямой солнечный свет отсутствует, контраст минимальный.',
      palette: {
        g1: '#475569', g2: '#334155', g3: '#1e293b',
        o1: 'rgba(148, 163, 184, 0.28)', o2: 'rgba(100, 116, 139, 0.25)', o3: 'rgba(71, 85, 105, 0.30)',
        accent: '#cbd5e1', glow: 'rgba(203, 213, 225, 0.35)'
      }
    },
    {
      min: 4, max: 7,
      en: 'Milky Haze', ru: 'Молочная дымка',
      desc: 'Рассеянный свет сквозь пелену или повышенную влажность. Горизонт размыт, синева неба ослаблена.',
      palette: {
        g1: '#64748b', g2: '#334155', g3: '#0f172a',
        o1: 'rgba(186, 230, 253, 0.26)', o2: 'rgba(148, 163, 184, 0.28)', o3: 'rgba(125, 211, 252, 0.18)',
        accent: '#bae6fd', glow: 'rgba(186, 230, 253, 0.40)'
      }
    },
    {
      min: 8, max: 11,
      en: 'Standard Clear Day', ru: 'Стандартный ясный день',
      desc: 'Обычная дневная прозрачность: умеренный контраст теней, читаемый цвет неба без выраженного блеска.',
      palette: {
        g1: '#0369a1', g2: '#0f172a', g3: '#020617',
        o1: 'rgba(56, 189, 248, 0.34)', o2: 'rgba(14, 165, 233, 0.26)', o3: 'rgba(125, 211, 252, 0.20)',
        accent: '#7dd3fc', glow: 'rgba(125, 211, 252, 0.45)'
      }
    },
    {
      min: 12, max: 15,
      en: 'Fresh Anticyclone', ru: 'Свежий антициклон',
      desc: 'Чистый сухой воздух и чёткий объём света. Хорошая дальность видимости и насыщенный голубой тон.',
      palette: {
        g1: '#0284c7', g2: '#0c4a6e', g3: '#020617',
        o1: 'rgba(56, 189, 248, 0.44)', o2: 'rgba(37, 99, 235, 0.32)', o3: 'rgba(14, 165, 233, 0.26)',
        accent: '#38bdf8', glow: 'rgba(56, 189, 248, 0.55)'
      }
    },
    {
      min: 16, max: 18,
      en: 'Postcard Effect', ru: 'Эффект открытки',
      desc: 'Звенящая прозрачность воздуха и глубокая лазурь. Цвета архитектуры и природы выглядят предельно сочно.',
      palette: {
        g1: '#1d4ed8', g2: '#0c4a6e', g3: '#020617',
        o1: 'rgba(59, 130, 246, 0.48)', o2: 'rgba(14, 165, 233, 0.40)', o3: 'rgba(99, 102, 241, 0.32)',
        accent: '#60a5fa', glow: 'rgba(96, 165, 250, 0.62)'
      }
    },
    {
      min: 19, max: 20,
      en: 'Mountain Crystal', ru: 'Горный хрусталь',
      desc: 'Эталонная оптическая чистота атмосферы. Глубокий ультрамарин в зените и бритвенно-резкие контуры вдали.',
      palette: {
        g1: '#1e3a8a', g2: '#172554', g3: '#020617',
        o1: 'rgba(56, 189, 248, 0.52)', o2: 'rgba(79, 70, 229, 0.48)', o3: 'rgba(37, 99, 235, 0.42)',
        accent: '#818cf8', glow: 'rgba(129, 140, 248, 0.72)'
      }
    }
  ];


  const state = {
    city: { ...QUICK_CITIES[0] },
    report: null,
    userPhoto: null,
    searchTimer: null
  };


  const els = {
    quickCities: document.getElementById('quickCities'),
    citySearch: document.getElementById('citySearch'),
    suggestions: document.getElementById('suggestions'),
    geoBtn: document.getElementById('geoBtn'),
    statusBanner: document.getElementById('statusBanner'),
    heroCard: document.getElementById('heroCard'),
    bentoGrid: document.getElementById('bentoGrid'),
    breakdownCard: document.getElementById('breakdownCard'),
    cityName: document.getElementById('cityName'),
    obsTime: document.getElementById('obsTime'),
    coordsText: document.getElementById('coordsText'),
    tempText: document.getElementById('tempText'),
    modePill: document.getElementById('modePill'),
    scoreValue: document.getElementById('scoreValue'),
    levelEn: document.getElementById('levelEn'),
    levelRu: document.getElementById('levelRu'),
    levelDesc: document.getElementById('levelDesc'),
    gaugeMarker: document.getElementById('gaugeMarker'),
    cloudVal: document.getElementById('cloudVal'),
    cloudLayers: document.getElementById('cloudLayers'),
    humidityVal: document.getElementById('humidityVal'),
    humiditySub: document.getElementById('humiditySub'),
    aqiVal: document.getElementById('aqiVal'),
    aqiSource: document.getElementById('aqiSource'),
    rawSumText: document.getElementById('rawSumText'),
    criteriaList: document.getElementById('criteriaList'),
    modifiersRow: document.getElementById('modifiersRow'),
    openInfoBtn: document.getElementById('openInfoBtn'),
    closeInfoBtn: document.getElementById('closeInfoBtn'),
    infoModal: document.getElementById('infoModal'),
    openShareBtn: document.getElementById('openShareBtn'),
    closeShareBtn: document.getElementById('closeShareBtn'),
    shareModal: document.getElementById('shareModal'),
    shareCanvas: document.getElementById('shareCanvas'),
    uploadPhotoBtn: document.getElementById('uploadPhotoBtn'),
    photoUpload: document.getElementById('photoUpload'),
    resetBgBtn: document.getElementById('resetBgBtn'),
    downloadPngBtn: document.getElementById('downloadPngBtn'),
    webShareBtn: document.getElementById('webShareBtn'),
  };


  /* Строгий парсинг времени: никогда не даёт NaN:00 */
  function safeFormatTime(timeStr) {
    if (typeof timeStr === 'string' && timeStr.includes('T')) {
      const part = timeStr.split('T')[1];
      if (part && part.length >= 5) return part.slice(0, 5);
    }
    return '--:--';
  }


  function isPrecipOrFog(weatherCode, precip) {
    if ((precip ?? 0) > 0) return true;
    const code = Number(weatherCode ?? 0);
    // 45, 48 — туман; >= 51 — морось, дождь, снег, ливень, гроза
    return code === 45 || code === 48 || code >= 51;
  }


  function hasFreshSnow(weatherCode, snowfall) {
    if ((snowfall ?? 0) > 0) return true;
    const code = Number(weatherCode ?? 0);
    return (code >= 71 && code <= 77) || code === 85 || code === 86;
  }


  function getLevel(score) {
    return LEVELS.find(l => score >= l.min && score <= l.max) || LEVELS[0];
  }


  /* Точная формула расчёта VCI-20 (Version 2.1) */
  function calculateVCI20({
    cloudCover,
    cloudLow,
    cloudHigh,
    humidity,
    temp,
    weatherCode,
    precipitation,
    snowfall,
    aqi
  }) {
    const cc = Number(cloudCover ?? 0);
    const cl = Number(cloudLow ?? 0);
    const ch = Number(cloudHigh ?? 0);
    const rh = Number(humidity ?? 60);
    const t = Number(temp ?? 10);
    const aq = Number.isFinite(Number(aqi)) ? Number(aqi) : 25;
    const precipOrFog = isPrecipOrFog(weatherCode, precipitation);


    // Критерий 1. Цвет открытого неба (0–5)
    let c1 = 0;
    if (precipOrFog || cc >= 90) c1 = 0;
    else if (cc >= 75) c1 = 1;
    else if (cc >= 50) c1 = 2;
    else if (cc >= 25) c1 = 3;
    else if (cc >= 10) c1 = 4;
    else c1 = rh < 55 ? 5 : 4;


    // Критерий 2. Сухость воздуха (0–5)
    let c2 = 0;
    if (precipOrFog) {
      c2 = 0;
    } else if (rh < 35 || (t < -15 && rh < 65)) {
      c2 = 5;
    } else if ((rh >= 35 && rh < 45) || t < -12) {
      c2 = 4;
    } else if ((rh >= 45 && rh < 55) || (t >= -12 && t < -5)) {
      c2 = 3;
    } else if ((rh >= 55 && rh <= 70) || (t >= -5 && t <= 0)) {
      c2 = 2;
    } else if (rh > 70 && rh <= 85 && t > -5) {
      c2 = 1;
    } else if (rh > 85 && t > -5) {
      c2 = 0;
    } else {
      c2 = 2;
    }


    // Критерий 3. Объём и контраст света (0–5)
    let c3 = 0;
    if (cc >= 85) c3 = 0;
    else if (cc >= 65) c3 = 1;
    else if (cc >= 35) c3 = 3;
    else if (cc >= 15) c3 = 4;
    else c3 = 5;


    // Критерий 4. Прозрачность атмосферы по AQI (0–5)
    let c4 = 0;
    if (aq > 60) c4 = 0;
    else if (aq >= 40) c4 = 1;
    else if (aq >= 25) c4 = 2;
    else if (aq >= 15) c4 = 3;
    else if (aq >= 5) c4 = 4;
    else c4 = 5;


    // Модификаторы (±1)
    const modifiers = [];
    let modSum = 0;


    if (cl >= 15 && cl <= 40 && cc <= 55 && !precipOrFog && aq <= 35) {
      modifiers.push({ label: 'Reference White', delta: 1, hint: 'Кучевые 15–40%' });
      modSum += 1;
    }


    if (hasFreshSnow(weatherCode, snowfall) && cc < 35) {
      modifiers.push({ label: 'Natural Reflector', delta: 1, hint: 'Снег + ясное небо' });
      modSum += 1;
    }


    if (ch > 50 && cl < 15) {
      modifiers.push({ label: 'High-Altitude Veil', delta: -1, hint: 'Перистые > 50%' });
      modSum -= 1;
    }


    const raw = c1 + c2 + c3 + c4 + modSum;
    const score = Math.max(1, Math.min(20, Math.round(raw)));
    const level = getLevel(score);


    return {
      score,
      raw,
      level,
      criteria: [
        { name: 'Цвет открытого неба', pts: c1 },
        { name: 'Сухость воздуха', pts: c2 },
        { name: 'Объём и контраст света', pts: c3 },
        { name: 'Прозрачность (AQI)', pts: c4 }
      ],
      modifiers
    };
  }


  function applyTheme(level) {
    const r = document.documentElement.style;
    const p = level.palette;
    r.setProperty('--bg-grad-1', p.g1);
    r.setProperty('--bg-grad-2', p.g2);
    r.setProperty('--bg-grad-3', p.g3);
    r.setProperty('--orb-1', p.o1);
    r.setProperty('--orb-2', p.o2);
    r.setProperty('--orb-3', p.o3);
    r.setProperty('--accent', p.accent);
    r.setProperty('--accent-glow', p.glow);
  }


  function renderQuickCities() {
    els.quickCities.innerHTML = '';
    QUICK_CITIES.forEach(city => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'city-pill' + (city.name === state.city.name ? ' active' : '');
      btn.textContent = city.name;
      btn.addEventListener('click', () => loadCity(city));
      els.quickCities.appendChild(btn);
    });
  }


  function setLoading(isLoading) {
    [els.heroCard, els.bentoGrid, els.breakdownCard].forEach(el => {
      el.classList.toggle('loading-pulse', isLoading);
    });
  }


  function showBanner(msg) {
    if (!msg) {
      els.statusBanner.classList.remove('show');
      els.statusBanner.textContent = '';
      return;
    }
    els.statusBanner.textContent = msg;
    els.statusBanner.classList.add('show');
  }


  function findDayPeak(hourly, aqiHourlyTimes, aqiHourlyValues, fallbackAqi) {
    if (!hourly || !Array.isArray(hourly.time)) return null;
    const aqiMap = new Map();
    if (Array.isArray(aqiHourlyTimes) && Array.isArray(aqiHourlyValues)) {
      aqiHourlyTimes.forEach((t, i) => {
        if (Number.isFinite(aqiHourlyValues[i])) aqiMap.set(t, aqiHourlyValues[i]);
      });
    }


    let best = null;
    const limit = Math.min(hourly.time.length, 24);
    for (let i = 0; i < limit; i++) {
      if (hourly.is_day?.[i] !== 1) continue;
      const tStr = hourly.time[i];
      const hAqi = aqiMap.get(tStr) ?? fallbackAqi;
      const metrics = {
        cloudCover: hourly.cloud_cover?.[i] ?? 0,
        cloudLow: hourly.cloud_cover_low?.[i] ?? 0,
        cloudMid: hourly.cloud_cover_mid?.[i] ?? 0,
        cloudHigh: hourly.cloud_cover_high?.[i] ?? 0,
        humidity: hourly.relative_humidity_2m?.[i] ?? 60,
        temp: hourly.temperature_2m?.[i] ?? 10,
        weatherCode: hourly.weather_code?.[i] ?? 0,
        precipitation: hourly.precipitation?.[i] ?? 0,
        snowfall: hourly.snowfall?.[i] ?? 0,
        aqi: hAqi,
        time: safeFormatTime(tStr)
      };
      const vci = calculateVCI20(metrics);
      if (!best || vci.score > best.vci.score) {
        best = { vci, metrics };
      }
    }
    return best;
  }


  async function loadCity(city) {
    state.city = { ...city };
    renderQuickCities();
    setLoading(true);
    showBanner('');


    const { lat, lon } = city;
    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}` +
      `&current=temperature_2m,relative_humidity_2m,precipitation,snowfall,weather_code,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,is_day` +
      `&hourly=temperature_2m,relative_humidity_2m,precipitation,snowfall,weather_code,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,is_day` +
      `&timezone=auto&forecast_days=2`;


    const aqiUrl =
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}` +
      `&current=european_aqi,us_aqi&hourly=european_aqi,us_aqi&timezone=auto&forecast_days=2`;


    try {
      const [weatherRes, aqiRes] = await Promise.allSettled([
        fetch(weatherUrl).then(r => { if (!r.ok) throw new Error('Forecast HTTP ' + r.status); return r.json(); }),
        fetch(aqiUrl).then(r => { if (!r.ok) throw new Error('AQI HTTP ' + r.status); return r.json(); })
      ]);


      if (weatherRes.status !== 'fulfilled') {
        throw new Error('Не удалось получить прогноз Open-Meteo.');
      }


      const wData = weatherRes.value;
      const cur = wData.current || {};
      let aqiValue = 25;
      let aqiNote = 'Резервное значение (25)';
      let aqiHourlyTimes = [];
      let aqiHourlyValues = [];


      if (aqiRes.status === 'fulfilled' && aqiRes.value?.current) {
        const aCur = aqiRes.value.current;
        const candidate = Number.isFinite(aCur.european_aqi)
          ? aCur.european_aqi
          : (Number.isFinite(aCur.us_aqi) ? aCur.us_aqi : null);
        if (candidate !== null) {
          aqiValue = Math.round(candidate);
          aqiNote = Number.isFinite(aCur.european_aqi) ? 'European AQI (Open-Meteo)' : 'US AQI (Open-Meteo)';
        }
        aqiHourlyTimes = aqiRes.value.hourly?.time || [];
        aqiHourlyValues = aqiRes.value.hourly?.european_aqi || aqiRes.value.hourly?.us_aqi || [];
      } else {
        showBanner('API качества воздуха временно недоступен — применено резервное значение AQI 25.');
      }


      const isDay = Number(cur.is_day ?? 1) === 1;
      const currentMetrics = {
        cloudCover: cur.cloud_cover ?? 0,
        cloudLow: cur.cloud_cover_low ?? 0,
        cloudMid: cur.cloud_cover_mid ?? 0,
        cloudHigh: cur.cloud_cover_high ?? 0,
        humidity: cur.relative_humidity_2m ?? 60,
        temp: cur.temperature_2m ?? 0,
        weatherCode: cur.weather_code ?? 0,
        precipitation: cur.precipitation ?? 0,
        snowfall: cur.snowfall ?? 0,
        aqi: aqiValue,
        time: safeFormatTime(cur.time)
      };


      let displayVci = calculateVCI20(currentMetrics);
      let displayMetrics = currentMetrics;
      let modeLabel = '☀ LIVE';


      if (!isDay) {
        const peak = findDayPeak(wData.hourly, aqiHourlyTimes, aqiHourlyValues, aqiValue);
        if (peak) {
          displayVci = peak.vci;
          displayMetrics = { ...peak.metrics, aqi: Math.round(peak.metrics.aqi) };
          modeLabel = `☾ VCI (day peak · ${peak.metrics.time})`;
        } else {
          modeLabel = '☾ NIGHT';
        }
      }


      state.report = {
        city: state.city,
        isDay,
        modeLabel,
        aqiNote,
        vci: displayVci,
        metrics: displayMetrics
      };


      renderReport();
    } catch (err) {
      showBanner('Ошибка загрузки данных: ' + (err.message || 'проверьте соединение.'));
    } finally {
      setLoading(false);
    }
  }


  function renderReport() {
    if (!state.report) return;
    const { city, isDay, modeLabel, aqiNote, vci, metrics } = state.report;


    applyTheme(vci.level);


    els.cityName.textContent = city.name;
    els.obsTime.textContent = `Время: ${metrics.time}`;
    els.coordsText.textContent = `${Number(city.lat).toFixed(2)}°N, ${Number(city.lon).toFixed(2)}°E`;
    els.tempText.textContent = `${Math.round(metrics.temp)}°C`;


    els.modePill.textContent = modeLabel;
    els.modePill.classList.toggle('night', !isDay);


    els.scoreValue.textContent = String(vci.score);
    els.levelEn.textContent = vci.level.en;
    els.levelRu.textContent = vci.level.ru;
    els.levelDesc.textContent = vci.level.desc;


    const pct = ((vci.score - 1) / 19) * 100;
    els.gaugeMarker.style.left = `${Math.max(2, Math.min(98, pct))}%`;


    els.cloudVal.textContent = `${Math.round(metrics.cloudCover)}%`;
    els.cloudLayers.textContent =
      `L:${Math.round(metrics.cloudLow)}% M:${Math.round(metrics.cloudMid)}% H:${Math.round(metrics.cloudHigh)}%`;


    els.humidityVal.textContent = `${Math.round(metrics.humidity)}%`;
    els.humiditySub.textContent = metrics.temp < -5 ? 'Морозная сухость' : (metrics.humidity < 45 ? 'Сухой воздух' : 'Умеренная влажность');


    els.aqiVal.textContent = String(metrics.aqi);
    els.aqiSource.textContent = aqiNote;


    els.rawSumText.textContent = `Итого: ${vci.score} / 20`;
    els.criteriaList.innerHTML = vci.criteria.map(c => `
      <div class="criterion-item">
        <div class="criterion-head">
          <span>${c.name}</span>
          <span class="criterion-pts">${c.pts} / 5</span>
        </div>
        <div class="mini-bar">
          <div class="mini-bar-fill" style="width:${(c.pts / 5) * 100}%"></div>
        </div>
      </div>
    `).join('');


    if (vci.modifiers.length) {
      els.modifiersRow.innerHTML = vci.modifiers.map(m => `
        <span class="mod-tag ${m.delta > 0 ? 'plus' : 'minus'}">
          ${m.delta > 0 ? '+1' : '-1'} «${m.label}» · ${m.hint}
        </span>
      `).join('');
    } else {
      els.modifiersRow.innerHTML = '<span class="mod-tag">Модификаторы: не активны (0)</span>';
    }
  }


  /* Поиск городов с автодополнением (Open-Meteo Geocoding API) */
  async function searchCities(query) {
    if (!query || query.trim().length < 2) {
      els.suggestions.classList.remove('open');
      els.suggestions.innerHTML = '';
      return;
    }


    try {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=6&language=ru&format=json`;
      const res = await fetch(url);
      if (!res.ok) return;
      const data = await res.json();
      const results = data.results || [];
      if (!results.length) {
        els.suggestions.innerHTML = '<div class="suggestion-item"><span>Ничего не найдено</span></div>';
        els.suggestions.classList.add('open');
        return;
      }


      els.suggestions.innerHTML = '';
      results.forEach(item => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        const region = [item.admin1, item.country].filter(Boolean).join(', ');
        div.innerHTML = `
          <span><strong>${item.name}</strong>${region ? ` <span style="opacity:.65">· ${region}</span>` : ''}</span>
          <span class="suggestion-meta">${item.latitude.toFixed(2)}, ${item.longitude.toFixed(2)}</span>
        `;
        div.addEventListener('click', () => {
          els.citySearch.value = item.name;
          els.suggestions.classList.remove('open');
          loadCity({ name: item.name, lat: item.latitude, lon: item.longitude });
        });
        els.suggestions.appendChild(div);
      });
      els.suggestions.classList.add('open');
    } catch (_) {
      // Тихо игнорируем сбои автодополнения
    }
  }


  els.citySearch.addEventListener('input', e => {
    clearTimeout(state.searchTimer);
    state.searchTimer = setTimeout(() => searchCities(e.target.value), 300);
  });


  document.addEventListener('click', e => {
    if (!e.target.closest('.search-input-wrap')) {
      els.suggestions.classList.remove('open');
    }
  });


  /* GPS-геолокация */
  els.geoBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      showBanner('Ваш браузер не поддерживает геолокацию.');
      return;
    }
    els.geoBtn.textContent = '… GPS';
    navigator.geolocation.getCurrentPosition(
      pos => {
        els.geoBtn.innerHTML = '<span>◎</span> GPS';
        loadCity({
          name: 'Моё местоположение',
          lat: pos.coords.latitude,
          lon: pos.coords.longitude
        });
      },
      () => {
        els.geoBtn.innerHTML = '<span>◎</span> GPS';
        showBanner('Не удалось получить координаты GPS. Разрешите доступ к геолокации.');
      },
      { timeout: 10000 }
    );
  });


  /* Модальное окно справки */
  els.openInfoBtn.addEventListener('click', () => els.infoModal.classList.add('open'));
  els.closeInfoBtn.addEventListener('click', () => els.infoModal.classList.remove('open'));
  els.infoModal.addEventListener('click', e => {
    if (e.target === els.infoModal) els.infoModal.classList.remove('open');
  });


  /* Генератор PNG-карточки неба (1080x1350) */
  function drawShareCard() {
    if (!state.report) return;
    const canvas = els.shareCanvas;
    const ctx = canvas.getContext('2d');
    const W = 1080;
    const H = 1350;
    const { city, vci, metrics, modeLabel } = state.report;
    const pal = vci.level.palette;


    ctx.clearRect(0, 0, W, H);


    // Фон: фото пользователя (cover) или динамический градиент
    if (state.userPhoto) {
      const img = state.userPhoto;
      const imgRatio = img.width / img.height;
      const canvasRatio = W / H;
      let sw, sh, sx, sy;
      if (imgRatio > canvasRatio) {
        sh = img.height;
        sw = sh * canvasRatio;
        sx = (img.width - sw) / 2;
        sy = 0;
      } else {
        sw = img.width;
        sh = sw / canvasRatio;
        sx = 0;
        sy = (img.height - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);


      // Мягкая затемняющая виньетка для читаемости штампа
      const scrim = ctx.createLinearGradient(0, 0, 0, H);
      scrim.addColorStop(0, 'rgba(2, 6, 23, 0.58)');
      scrim.addColorStop(0.45, 'rgba(2, 6, 23, 0.12)');
      scrim.addColorStop(1, 'rgba(2, 6, 23, 0.78)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, W, H);
    } else {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, pal.g1);
      grad.addColorStop(0.55, pal.g2);
      grad.addColorStop(1, pal.g3);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);


      // Световые сферы
      const orb1 = ctx.createRadialGradient(220, 260, 20, 220, 260, 520);
      orb1.addColorStop(0, pal.o1);
      orb1.addColorStop(1, 'transparent');
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, W, H);


      const orb2 = ctx.createRadialGradient(880, 980, 20, 880, 980, 520);
      orb2.addColorStop(0, pal.o2);
      orb2.addColorStop(1, 'transparent');
      ctx.fillStyle = orb2;
      ctx.fillRect(0, 0, W, H);
    }


    // Верхний бейдж
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    roundRect(ctx, 72, 72, 330, 58, 29);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = 2;
    ctx.stroke();


    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 26px "JetBrains Mono", monospace';
    ctx.fillText(modeLabel.replace(/[^\x00-\x7F\u0400-\u04FF·() ]/g, '').trim() || 'VCI-20 LIVE', 102, 110);


    // Город и метаданные
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 62px "Unbounded", sans-serif';
    ctx.fillText(city.name, 72, 220);


    ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
    ctx.font = '500 32px "JetBrains Mono", monospace';
    ctx.fillText(`${metrics.time}  •  ${Math.round(metrics.temp)}°C  •  RH ${Math.round(metrics.humidity)}%  •  AQI ${metrics.aqi}`, 72, 278);


    // Нижняя стеклянная панель-штамп
    const cardX = 64, cardY = 810, cardW = W - 128, cardH = 440;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.56)';
    roundRect(ctx, cardX, cardY, cardW, cardH, 42);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 2.5;
    ctx.stroke();


    // Крупный балл VCI / 20
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 185px "Unbounded", sans-serif';
    ctx.fillText(String(vci.score), cardX + 54, cardY + 195);


    const scoreWidth = ctx.measureText(String(vci.score)).width;
    ctx.fillStyle = 'rgba(248, 250, 252, 0.68)';
    ctx.font = '600 54px "JetBrains Mono", monospace';
    ctx.fillText('/ 20', cardX + 68 + scoreWidth, cardY + 195);


    // Название уровня на английском и русском
    ctx.fillStyle = pal.accent;
    ctx.font = '700 44px "Unbounded", sans-serif';
    ctx.fillText(vci.level.en, cardX + 54, cardY + 275);


    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 34px "Inter", sans-serif';
    ctx.fillText(vci.level.ru, cardX + 54, cardY + 325);


    // Полоса-индикатор на карточке
    const barX = cardX + 54, barY = cardY + 364, barW = cardW - 108, barH = 16;
    const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    barGrad.addColorStop(0, '#64748b');
    barGrad.addColorStop(0.5, '#38bdf8');
    barGrad.addColorStop(1, '#4f46e5');
    ctx.fillStyle = barGrad;
    roundRect(ctx, barX, barY, barW, barH, 8);
    ctx.fill();


    const mx = barX + ((vci.score - 1) / 19) * barW;
    ctx.beginPath();
    ctx.arc(mx, barY + barH / 2, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = pal.accent;
    ctx.stroke();


    // Подпись стандарта
    ctx.fillStyle = 'rgba(248, 250, 252, 0.72)';
    ctx.font = '500 24px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('VCI-20 Standard (v2.1) by Pupozzy • CC BY 4.0', W / 2, H - 46);
    ctx.textAlign = 'left';
  }


  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }


  els.openShareBtn.addEventListener('click', () => {
    els.shareModal.classList.add('open');
    drawShareCard();
  });
  els.closeShareBtn.addEventListener('click', () => els.shareModal.classList.remove('open'));
  els.shareModal.addEventListener('click', e => {
    if (e.target === els.shareModal) els.shareModal.classList.remove('open');
  });


  els.uploadPhotoBtn.addEventListener('click', () => els.photoUpload.click());
  els.photoUpload.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        state.userPhoto = img;
        drawShareCard();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });


  els.resetBgBtn.addEventListener('click', () => {
    state.userPhoto = null;
    els.photoUpload.value = '';
    drawShareCard();
  });


  els.downloadPngBtn.addEventListener('click', async () => {
  const score = state.report?.vci?.score ?? 'x';
  const fileName = `VCI-20-${state.city.name}-${score}.png`;
  const isAndroid = /Android/i.test(navigator.userAgent);

  // 1. На ПК скачиваем как обычно
  if (!isAndroid) {
    const link = document.createElement('a');
    link.download = fileName;
    link.href = els.shareCanvas.toDataURL('image/png');
    link.click();
    return;
  }

  // 2. На Android создаём Blob и открываем через внешнюю вкладку / системный загрузчик
  els.shareCanvas.toBlob(async (blob) => {
    if (!blob) return;

    // Пробуем системное окно "Поделиться" с файлом
    try {
      const file = new File([blob], fileName, { type: 'image/png' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'VCI-20' });
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }

    // Если "Поделиться" недоступно в WebView — открываем картинку во внешнем браузере
    const blobUrl = URL.createObjectURL(blob);
    const win = window.open(blobUrl, '_blank');
    if (!win) {
      // Запасной вариант: показываем карточку на весь экран (можно сделать скриншот без лишнего интерфейса)
      const dataUrl = els.shareCanvas.toDataURL('image/png');
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;background:#050a19;z-index:99999;display:flex;align-items:center;justify-content:center;';
      overlay.innerHTML = `<img src="${dataUrl}" style="max-width:96%;max-height:96%;border-radius:16px;" />`;
      overlay.onclick = () => overlay.remove();
      document.body.appendChild(overlay);
    }
  }, 'image/png');
});





  els.webShareBtn.addEventListener('click', async () => {
    const score = state.report?.vci?.score ?? '';
    const levelEn = state.report?.vci?.level?.en ?? '';
    const text = `Прозрачность неба в г. ${state.city.name}: ${score}/20 — ${levelEn} (VCI-20 v2.1 by Pupozzy)`;


    try {
      const blob = await new Promise(resolve => els.shareCanvas.toBlob(resolve, 'image/png'));
      const file = blob ? new File([blob], `VCI-20-${score}.png`, { type: 'image/png' }) : null;


      if (navigator.share && file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ title: 'VCI-20', text, files: [file] });
      } else if (navigator.share) {
        await navigator.share({ title: 'VCI-20', text });
      } else {
        els.downloadPngBtn.click();
      }
    } catch (_) {
      // Пользователь отменил диалог «Поделиться»
    }
  });


  // Запуск
  renderQuickCities();
  loadCity(QUICK_CITIES[0]);
})();