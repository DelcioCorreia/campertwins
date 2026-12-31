/* CamperTwins — Mapa dinâmico interativo (destinos + percursos por países) e folha de história */
{
  const stopCount = t => (Array.isArray(t.stops) ? t.stops.length : (Array.isArray(t.route) ? t.route.length : 0));
  const trips = [...(window.CT_VIAGENS || [])].sort((a, b) => stopCount(b) - stopCount(a));
  const home = window.CT_VIAGENS_HOME;
  const mapEl = document.getElementById('trips-map');
  const listEl = document.getElementById('trips-grid');
  const dialog = document.getElementById('trip-dialog');
  const resetBtn = document.getElementById('map-reset');
  const countEl = document.getElementById('trips-count');

  if (mapEl && listEl && dialog) {
    let currentTripId = null;
    let currentImgIdx = 0;
    let map = null;
    let activeLayers = [];
    const markers = new Map();
    const routeLines = new Map();

    if (countEl) {
      countEl.textContent = trips.length === 0
        ? 'Brevemente novas viagens no mapa'
        : (trips.length === 1 ? '1 viagem no mapa' : `${trips.length} viagens no mapa`);
    }

    const tcControls = document.getElementById('trips-controls');
    const tcPrev = document.getElementById('tc-prev');
    const tcNext = document.getElementById('tc-next');
    const tcDots = document.getElementById('trips-dots');
    const tcStatus = document.getElementById('trips-status');
    let tcIdx = 0;
    let tcSettledIdx = 0;
    let tcPendingIdx = null;
    let tcRaf = 0;

    const tcGetSlides = () => Array.from(listEl.querySelectorAll('.trip-card'));

    const tcNearestIdx = () => {
      const slides = tcGetSlides();
      if (!slides.length) return 0;
      const trackRect = listEl.getBoundingClientRect();
      const useCenter = innerWidth < 600;
      const ref = useCenter ? trackRect.left + trackRect.width / 2 : trackRect.left + 8;
      let best = 0;
      let bestDist = Infinity;
      slides.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const pt = useCenter ? r.left + r.width / 2 : r.left;
        const d = Math.abs(pt - ref);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      return best;
    };

    const tcUpdateDots = idx => {
      if (!tcDots) return;
      tcDots.querySelectorAll('.tc-dot').forEach((d, i) => {
        if (i === idx) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
    };

    const tcScrollTo = (idx, announce = false) => {
      const slides = tcGetSlides();
      if (!slides.length) return;
      const total = slides.length;
      const target = (idx + total) % total;
      const el = slides[target];
      const useCenter = innerWidth < 600;
      const left = useCenter
        ? el.offsetLeft - (listEl.clientWidth - el.offsetWidth) / 2
        : el.offsetLeft - 2;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      tcPendingIdx = target;
      tcIdx = target;
      tcUpdateDots(target);
      listEl.scrollTo({
        left: Math.max(0, left),
        behavior: reduced ? 'instant' : 'smooth'
      });
      if (reduced && announce && tcStatus && trips[target]) {
        tcSettledIdx = target;
        tcPendingIdx = null;
        tcStatus.textContent = `Viagem ${target + 1} de ${total}: ${trips[target].title}`;
      }
    };

    const tcOnSettle = () => {
      const idx = tcPendingIdx !== null ? tcPendingIdx : tcNearestIdx();
      tcPendingIdx = null;
      tcIdx = idx;
      tcUpdateDots(idx);
      if (idx !== tcSettledIdx) {
        tcSettledIdx = idx;
        if (tcStatus && trips[idx]) {
          tcStatus.textContent = `Viagem ${idx + 1} de ${trips.length}: ${trips[idx].title}`;
        }
      }
    };

    // 1. Renderizar cartões no carrossel sincronizados com o mapa
    const renderCards = () => {
      listEl.innerHTML = '';
      if (tcDots) tcDots.innerHTML = '';
      if (!trips.length) {
        if (tcControls) tcControls.hidden = true;
        if (tcDots) tcDots.hidden = true;
        listEl.innerHTML = '<div class="box" style="flex:1"><p class="muted" style="margin:0">Estamos a adicionar ao mapa as viagens que mais nos marcaram, com histórias reais e fotografias. Volta em breve.</p></div>';
        return;
      }

      const multi = trips.length > 1;
      if (tcControls) tcControls.hidden = !multi;
      if (tcDots) tcDots.hidden = !multi;

      trips.forEach((trip, idx) => {
        const img = trip.images[0];
        const hasRoute = Array.isArray(trip.route) && trip.route.length > 1;
        const card = document.createElement('article');
        card.className = 'card trip-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'group');
        card.setAttribute('aria-roledescription', 'diapositivo');
        card.setAttribute('aria-label', `${idx + 1} de ${trips.length}: ${trip.title}. Abrir história e fotos`);
        card.innerHTML = `
          <div class="ph">
            <img src="${img.src}" alt="${img.alt}" loading="lazy" decoding="async" width="1400" height="875">
          </div>
          <div class="bd">
            <div class="meta-row">
              <span class="country">${trip.country}</span>
              ${hasRoute && trip.stops ? `<span class="stops-pill">${trip.stops.length} paragens</span>` : ''}
            </div>
            <h3>${trip.title}</h3>
            <p>${trip.summary}</p>
            <span class="trip-cta">Ler história e ver fotos ›</span>
          </div>`;
        card.addEventListener('click', () => openTrip(trip.id));
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openTrip(trip.id);
          }
        });
        listEl.appendChild(card);

        if (multi && tcDots) {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'tc-dot';
          dot.setAttribute('aria-label', `Ir para ${trip.title}`);
          dot.addEventListener('click', () => tcScrollTo(idx, true));
          tcDots.appendChild(dot);
        }
      });

      tcIdx = 0;
      tcSettledIdx = 0;
      tcUpdateDots(0);
    };

    if (tcPrev) {
      tcPrev.addEventListener('click', () => {
        const base = tcPendingIdx !== null ? tcPendingIdx : tcNearestIdx();
        tcScrollTo(base - 1, true);
      });
    }
    if (tcNext) {
      tcNext.addEventListener('click', () => {
        const base = tcPendingIdx !== null ? tcPendingIdx : tcNearestIdx();
        tcScrollTo(base + 1, true);
      });
    }

    listEl.addEventListener('scroll', () => {
      if (tcPendingIdx !== null || tcRaf) return;
      tcRaf = requestAnimationFrame(() => {
        tcRaf = 0;
        const idx = tcNearestIdx();
        if (idx !== tcIdx) {
          tcIdx = idx;
          tcUpdateDots(idx);
        }
      });
    }, { passive: true });

    if ('onscrollend' in window) {
      listEl.addEventListener('scrollend', tcOnSettle, { passive: true });
    } else {
      let tcSettleTimer;
      listEl.addEventListener('scroll', () => {
        clearTimeout(tcSettleTimer);
        tcSettleTimer = setTimeout(tcOnSettle, 120);
      }, { passive: true });
    }

    // 2. Inicializar mapa Leaflet (destinos pontuais + rotas multi-cidade/multi-país)
    const initMap = () => {
      if (typeof L === 'undefined') return;
      map = L.map(mapEl, {
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true
      }).setView([41.8, 7.5], 4);

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>',
        maxZoom: 18
      }).addTo(map);

      let resizeTimer;
      addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (!map) return;
          map.invalidateSize();
          fitAll();
        }, 220);
      });

      // Ponto de partida: Óbidos (Casa)
      if (home) {
        const homeIcon = L.divIcon({
          className: 'ct-pin-wrap',
          html: `<div class="ct-home-pin" title="${home.title} — ${home.subtitle}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/></svg><span>${home.title}</span></div>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0]
        });
        L.marker(home.coords, { icon: homeIcon, interactive: false, zIndexOffset: 200 }).addTo(map);
      }

      // Marcadores e percursos das viagens
      for (const trip of trips) {
        if (Array.isArray(trip.route) && trip.route.length > 1) {
          const line = L.polyline(trip.route, {
            color: '#0071e3',
            weight: 3,
            opacity: 0.48,
            dashArray: '5 7'
          }).addTo(map);
          line.on('click', () => openTrip(trip.id));
          routeLines.set(trip.id, line);
        }

        const thumb = trip.images[0].thumb || trip.images[0].src;
        const icon = L.divIcon({
          className: 'ct-pin-wrap',
          html: `<button type="button" class="ct-pin" data-trip="${trip.id}" aria-label="Abrir ${trip.title}"><img src="${thumb}" alt="" width="26" height="26"><span>${trip.title}</span></button>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0]
        });
        const marker = L.marker(trip.coords, { icon, title: trip.title }).addTo(map);
        marker.on('click', () => openTrip(trip.id));
        markers.set(trip.id, marker);
      }

      fitAll();
    };

    const fitAll = () => {
      if (!map) return;
      if (!trips.length) {
        map.setView([41.8, 4.5], 4);
        return;
      }
      const points = [];
      if (home) points.push(L.latLng(home.coords[0], home.coords[1]));
      for (const trip of trips) {
        points.push(L.latLng(trip.coords[0], trip.coords[1]));
        if (Array.isArray(trip.route)) {
          for (const pt of trip.route) points.push(L.latLng(pt[0], pt[1]));
        }
      }
      if (points.length) {
        map.fitBounds(L.latLngBounds(points), { padding: [44, 44], maxZoom: 6 });
      }
    };

    const clearHighlight = () => {
      if (!map) return;
      for (const layer of activeLayers) map.removeLayer(layer);
      activeLayers = [];
      for (const line of routeLines.values()) {
        line.setStyle({ weight: 3, opacity: 0.48, dashArray: '5 7' });
      }
      document.querySelectorAll('.ct-pin.active').forEach(el => el.classList.remove('active'));
    };

    const highlightTripOnMap = trip => {
      if (!map) return;
      clearHighlight();
      if (Array.isArray(trip.route) && trip.route.length > 1) {
        const line = routeLines.get(trip.id);
        if (line) line.setStyle({ weight: 4.5, opacity: 0.95, dashArray: null });
        trip.route.forEach((pt, i) => {
          const dot = L.circleMarker(pt, {
            radius: 5,
            color: '#fff',
            weight: 2,
            fillColor: '#0071e3',
            fillOpacity: 1
          }).addTo(map);
          if (trip.stops && trip.stops[i]) {
            dot.bindTooltip(trip.stops[i], { direction: 'top', offset: [0, -6] });
          }
          activeLayers.push(dot);
        });
      } else if (home) {
        const conn = L.polyline([home.coords, trip.coords], {
          color: '#0071e3',
          weight: 2.5,
          opacity: 0.55,
          dashArray: '6 8'
        }).addTo(map);
        activeLayers.push(conn);
      }
      document.querySelectorAll('.ct-pin').forEach(el => {
        el.classList.toggle('active', el.dataset.trip === trip.id);
      });
    };

    // 3. Modal nativo <dialog> (carrossel de fotos + história + percurso + locais a visitar)
    const elCountry = dialog.querySelector('#td-country');
    const elTitle = dialog.querySelector('#trip-title');
    const elRouteBox = dialog.querySelector('#td-route-box');
    const elRouteStops = dialog.querySelector('#td-route-stops');
    const elStory = dialog.querySelector('#td-story');
    const elPlacesBox = dialog.querySelector('#td-places-box');
    const elPlacesTitle = dialog.querySelector('#td-places-title');
    const elPlaces = dialog.querySelector('#td-places');
    const elTrack = dialog.querySelector('#td-track');
    const elDots = dialog.querySelector('#td-dots');
    const elCaption = dialog.querySelector('#td-caption');
    const elCount = dialog.querySelector('#td-count');
    const elPrevTrip = dialog.querySelector('#td-prev-trip');
    const elNextTrip = dialog.querySelector('#td-next-trip');
    const elFocusMap = dialog.querySelector('#td-focus-map');
    const elBody = dialog.querySelector('.td-body');

    let autoTimer = null;
    const stopAutoPlay = () => {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    };
    const startAutoPlay = () => {
      stopAutoPlay();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const trip = trips.find(t => t.id === currentTripId);
      if (!trip || !trip.images || trip.images.length < 2) return;
      autoTimer = setInterval(() => {
        if (!dialog.open) { stopAutoPlay(); return; }
        goToSlide(currentImgIdx + 1, true);
      }, 3500);
    };

    const updateCarouselUI = trip => {
      const imgs = trip.images || [];
      if (!imgs.length) return;
      const cur = imgs[currentImgIdx] || imgs[0];
      elCaption.textContent = cur.caption || '';
      elCaption.hidden = !cur.caption;
      if (imgs.length > 1) {
        elCount.textContent = `${currentImgIdx + 1} / ${imgs.length}`;
        elDots.querySelectorAll('.td-dot').forEach((d, i) => {
          if (i === currentImgIdx) d.setAttribute('aria-current', 'true');
          else d.removeAttribute('aria-current');
        });
      }
    };

    const goToSlide = (idx, smooth = true) => {
      const trip = trips.find(t => t.id === currentTripId);
      if (!trip || !trip.images || !trip.images.length) return;
      const total = trip.images.length;
      currentImgIdx = (idx + total) % total;
      elTrack.scrollTo({
        left: currentImgIdx * elTrack.clientWidth,
        behavior: smooth ? 'smooth' : 'instant'
      });
      updateCarouselUI(trip);
    };

    const renderCarousel = trip => {
      const imgs = trip.images || [];
      elTrack.innerHTML = '';
      elDots.innerHTML = '';

      imgs.forEach((im, idx) => {
        const slide = document.createElement('div');
        slide.className = 'td-slide';
        slide.innerHTML = `<img src="${im.src}" alt="${im.alt || trip.title}" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async">`;
        elTrack.appendChild(slide);
      });

      const multi = imgs.length > 1;
      elCount.hidden = !multi;
      elDots.hidden = !multi;

      if (multi) {
        imgs.forEach((_, idx) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'td-dot';
          dot.setAttribute('aria-label', `Ver foto ${idx + 1}`);
          dot.addEventListener('click', () => {
            goToSlide(idx, true);
            startAutoPlay();
          });
          elDots.appendChild(dot);
        });
      }

      elTrack.scrollLeft = 0;
      currentImgIdx = 0;
      updateCarouselUI(trip);
      startAutoPlay();
    };

    let scrollSyncTimer;
    elTrack.addEventListener('scroll', () => {
      clearTimeout(scrollSyncTimer);
      scrollSyncTimer = setTimeout(() => {
        const trip = trips.find(t => t.id === currentTripId);
        if (!trip || !elTrack.clientWidth) return;
        const idx = Math.round(elTrack.scrollLeft / elTrack.clientWidth);
        if (idx !== currentImgIdx && idx >= 0 && idx < trip.images.length) {
          currentImgIdx = idx;
          updateCarouselUI(trip);
          startAutoPlay();
        }
      }, 60);
    }, { passive: true });

    elTrack.addEventListener('pointerdown', stopAutoPlay, { passive: true });
    elTrack.addEventListener('pointerup', startAutoPlay, { passive: true });
    elTrack.addEventListener('touchstart', stopAutoPlay, { passive: true });
    elTrack.addEventListener('touchend', startAutoPlay, { passive: true });

    const openTrip = (id, pushHash = true) => {
      const trip = trips.find(t => t.id === id);
      if (!trip) return;
      currentTripId = trip.id;
      currentImgIdx = 0;

      elCountry.textContent = trip.country;
      elTitle.textContent = trip.title;

      if (Array.isArray(trip.stops) && trip.stops.length > 1) {
        elRouteBox.hidden = false;
        elRouteStops.innerHTML = trip.stops.map(s => `<span>${s}</span>`).join('<i aria-hidden="true">→</i>');
      } else {
        elRouteBox.hidden = true;
        elRouteStops.innerHTML = '';
      }

      elStory.innerHTML = trip.story.map(p => `<p>${p}</p>`).join('');

      const listPlaces = trip.places || trip.highlights || [];
      if (listPlaces.length) {
        elPlacesBox.hidden = false;
        elPlacesTitle.textContent = trip.placesTitle || 'Zonas e locais a visitar';
        elPlaces.innerHTML = listPlaces.map(p => `<li>${p}</li>`).join('');
      } else {
        elPlacesBox.hidden = true;
        elPlaces.innerHTML = '';
      }

      renderCarousel(trip);

      const hasNav = trips.length > 1;
      elPrevTrip.hidden = !hasNav;
      elNextTrip.hidden = !hasNav;

      highlightTripOnMap(trip);
      if (pushHash && location.hash !== `#${trip.id}`) {
        history.replaceState(null, '', `#${trip.id}`);
      }

      elBody.scrollTop = 0;
      if (!dialog.open) dialog.showModal();
    };

    const stepTrip = delta => {
      if (!trips.length) return;
      const idx = trips.findIndex(t => t.id === currentTripId);
      const next = trips[(idx + delta + trips.length) % trips.length];
      openTrip(next.id);
    };

    elPrevTrip.addEventListener('click', () => stepTrip(-1));
    elNextTrip.addEventListener('click', () => stepTrip(1));

    elFocusMap.addEventListener('click', () => {
      const trip = trips.find(t => t.id === currentTripId);
      dialog.close();
      if (trip && map) {
        mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (Array.isArray(trip.route) && trip.route.length > 1) {
          map.flyToBounds(L.latLngBounds(trip.route), { padding: [56, 56], maxZoom: 8, duration: 0.9 });
        } else {
          map.flyTo(trip.coords, 7, { duration: 0.9 });
        }
      }
    });

    dialog.addEventListener('close', () => {
      stopAutoPlay();
      dialog.returnValue = '';
      if (location.hash) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    });

    // Fallback de light-dismiss para browsers sem suporte nativo a closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dlg) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', e => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', e => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        clearHighlight();
        fitAll();
      });
    }

    renderCards();
    initMap();

    if (location.hash) {
      const slug = location.hash.slice(1);
      if (trips.some(t => t.id === slug)) openTrip(slug, false);
    }
  }
}
