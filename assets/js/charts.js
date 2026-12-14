window.FitCharts = (function () {
  function renderWeightChart(container, weights, targetWeight) {
    if (!container) return;
    if (!weights || weights.length === 0) {
      container.innerHTML = '<p class="muted-small">Dodaj pierwszy pomiar wagi powyżej, aby zobaczyć wykres trendu.</p>';
      return;
    }

    const withAvg = window.FitCoach?.computeMovingAverage ? FitCoach.computeMovingAverage(weights, 7) : weights.map((x) => ({ ...x, avg_kg: x.weight_kg }));
    const w = 340;
    const h = 166;
    const padX = 26;
    const padY = 22;

    const vals = withAvg.flatMap((x) => [Number(x.weight_kg), Number(x.avg_kg)]);
    if (targetWeight) vals.push(Number(targetWeight));
    const minVal = Math.min(...vals) - 1;
    const maxVal = Math.max(...vals) + 1;
    const span = Math.max(1, maxVal - minVal);

    const points = withAvg.map((item, idx) => {
      const x = withAvg.length === 1
        ? w / 2
        : padX + (idx / (withAvg.length - 1)) * (w - padX * 2);
      const y = h - padY - ((Number(item.weight_kg) - minVal) / span) * (h - padY * 2);
      const yAvg = h - padY - ((Number(item.avg_kg) - minVal) / span) * (h - padY * 2);
      return { x, y, yAvg, val: Number(item.weight_kg), avg: Number(item.avg_kg), date: item.log_date.slice(5) };
    });

    const polyPoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const avgPoints = points.map((p) => `${p.x.toFixed(1)},${p.yAvg.toFixed(1)}`).join(' ');
    const areaPath = points.length > 1
      ? `M ${points[0].x.toFixed(1)},${(h - padY).toFixed(1)} ` +
        points.map((p) => `L ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') +
        ` L ${points[points.length - 1].x.toFixed(1)},${(h - padY).toFixed(1)} Z`
      : '';

    const targetY = targetWeight
      ? h - padY - ((Number(targetWeight) - minVal) / span) * (h - padY * 2)
      : null;

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:166px; overflow:visible;">
        <defs>
          <linearGradient id="fbWeightGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color:var(--brand-bright,#ff3b4e)" stop-opacity="0.34"/>
            <stop offset="100%" style="stop-color:var(--brand-bright,#ff3b4e)" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
        <line x1="${padX}" y1="${h / 2}" x2="${w - padX}" y2="${h / 2}" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>
        ${targetY !== null ? `
          <line x1="${padX}" y1="${targetY.toFixed(1)}" x2="${w - padX}" y2="${targetY.toFixed(1)}" stroke="rgba(52,211,153,0.48)" stroke-dasharray="4 4" stroke-width="1.4"/>
          <text x="${w - padX}" y="${(targetY - 5).toFixed(1)}" text-anchor="end" fill="#4ade80" font-size="10" font-weight="700">Cel ${targetWeight} kg</text>
        ` : ''}
        ${areaPath ? `<path d="${areaPath}" fill="url(#fbWeightGrad)"/>` : ''}
        ${points.length > 1 ? `<polyline fill="none" style="stroke:var(--brand-bright,#ff3b4e)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${polyPoints}"/>` : ''}
        ${points.length > 2 ? `<polyline fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round" points="${avgPoints}"/>` : ''}
        ${points.map((p, i) => `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#0d0f14" style="stroke:var(--brand-bright,#ff3b4e)" stroke-width="2.2"><title>${p.date}: ${p.val} kg (śr. ${p.avg} kg)</title></circle>
          ${(i === 0 || i === points.length - 1 || points.length <= 6) ? `
            <text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" fill="#f6f8fc" font-size="10" font-weight="700">${p.val.toFixed(1)}</text>
            <text x="${p.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" fill="#8490a7" font-size="9">${p.date}</text>
          ` : ''}
        `).join('')}
      </svg>
    `;
  }

  function renderMeasurementsChart(container, list, metricKey = 'waist') {
    if (!container) return;
    const valid = (list || []).filter((m) => Number(m[metricKey] || 0) > 0);
    if (valid.length === 0) {
      container.innerHTML = '<p class="muted-small">Brak zapisanych pomiarów wybranego obwodu.</p>';
      return;
    }

    const w = 340;
    const h = 136;
    const padX = 26;
    const padY = 20;
    const vals = valid.map((x) => Number(x[metricKey]));
    const minVal = Math.min(...vals) - 1;
    const maxVal = Math.max(...vals) + 1;
    const span = Math.max(1, maxVal - minVal);

    const points = valid.map((item, idx) => {
      const x = valid.length === 1 ? w / 2 : padX + (idx / (valid.length - 1)) * (w - padX * 2);
      const y = h - padY - ((Number(item[metricKey]) - minVal) / span) * (h - padY * 2);
      return { x, y, val: Number(item[metricKey]), date: String(item.date || '').slice(5) };
    });

    const polyPoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:136px; overflow:visible;">
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        ${points.length > 1 ? `<polyline fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${polyPoints}"/>` : ''}
        ${points.map((p, i) => `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.8" fill="#141418" stroke="#38bdf8" stroke-width="2.2"/>
          ${(i === 0 || i === points.length - 1 || points.length <= 6) ? `
            <text x="${p.x.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="700">${p.val} cm</text>
            <text x="${p.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" fill="#8490a7" font-size="9">${p.date}</text>
          ` : ''}
        `).join('')}
      </svg>
    `;
  }

  function renderCaloriesChart(container, calories, targetKcal) {
    if (!container) return;
    if (!calories || calories.length === 0) {
      container.innerHTML = '<p class="muted-small">Brak zapisanych dni w dzienniku dla wybranego okresu.</p>';
      return;
    }

    const w = 340;
    const h = 160;
    const padX = 16;
    const padTop = 20;
    const padBottom = 22;

    const maxKcal = Math.max(targetKcal * 1.15, ...calories.map((c) => Number(c.kcal || 0)), 1000);
    const barGap = 4;
    const usableW = w - padX * 2;
    const barW = Math.max(8, Math.min(26, (usableW / calories.length) - barGap));
    const targetY = h - padBottom - (targetKcal / maxKcal) * (h - padTop - padBottom);

    const bars = calories.map((c, idx) => {
      const val = Number(c.kcal || 0);
      const barH = Math.max(4, (val / maxKcal) * (h - padTop - padBottom));
      const x = padX + idx * (usableW / calories.length) + ((usableW / calories.length) - barW) / 2;
      const y = h - padBottom - barH;
      const isOver = val > targetKcal * 1.06;
      const fillUrl = isOver ? 'url(#fbBarOver)' : 'url(#fbBarOk)';
      const showLabel = calories.length <= 10 || idx === 0 || idx === calories.length - 1;
      return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="5" fill="${fillUrl}"><title>${c.entry_date}: ${val} kcal</title></rect>
        ${showLabel ? `<text x="${(x + barW / 2).toFixed(1)}" y="${h - 5}" text-anchor="middle" fill="#8490a7" font-size="9">${c.entry_date.slice(5)}</text>` : ''}
      `;
    }).join('');

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:160px;">
        <defs>
          <linearGradient id="fbBarOk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color:var(--brand-bright,#ff3b4e)"/>
            <stop offset="100%" style="stop-color:var(--brand,#e1192b)" stop-opacity="0.72"/>
          </linearGradient>
          <linearGradient id="fbBarOver" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fb7185"/>
            <stop offset="100%" stop-color="#9f1239" stop-opacity="0.75"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${h - padBottom}" x2="${w - padX}" y2="${h - padBottom}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <line x1="${padX}" y1="${targetY.toFixed(1)}" x2="${w - padX}" y2="${targetY.toFixed(1)}" stroke="rgba(245,158,11,0.55)" stroke-dasharray="4 4" stroke-width="1.4"/>
        <text x="${w - padX}" y="${(targetY - 5).toFixed(1)}" text-anchor="end" fill="#fbbf24" font-size="10" font-weight="700">Cel ${targetKcal} kcal</text>
        ${bars}
      </svg>
    `;
  }

  function renderMacrosTrendChart(container, calories) {
    if (!container) return;
    if (!calories || calories.length === 0) {
      container.innerHTML = '<p class="muted-small">Zapisz posiłki w dzienniku, aby zobaczyć rozkład makroskładników w czasie.</p>';
      return;
    }

    const w = 340;
    const h = 148;
    const padX = 16;
    const padTop = 14;
    const padBottom = 22;
    const usableW = w - padX * 2;
    const barW = Math.max(8, Math.min(22, (usableW / calories.length) - 5));
    const maxG = Math.max(150, ...calories.map((c) => Number(c.protein_g || 0) + Number(c.carbs_g || 0) + Number(c.fat_g || 0)));

    const stacks = calories.map((c, idx) => {
      const p = Number(c.protein_g || 0);
      const cb = Number(c.carbs_g || 0);
      const f = Number(c.fat_g || 0);
      const scale = (h - padTop - padBottom) / maxG;
      const pH = p * scale;
      const cH = cb * scale;
      const fH = f * scale;
      const x = padX + idx * (usableW / calories.length) + ((usableW / calories.length) - barW) / 2;
      const yF = h - padBottom - fH;
      const yC = yF - cH;
      const yP = yC - pH;
      const showLabel = calories.length <= 10 || idx === 0 || idx === calories.length - 1;

      return `
        <rect x="${x.toFixed(1)}" y="${yF.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, fH).toFixed(1)}" rx="2" fill="#f97316" opacity="0.9"/>
        <rect x="${x.toFixed(1)}" y="${yC.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, cH).toFixed(1)}" rx="2" fill="#f59e0b" opacity="0.9"/>
        <rect x="${x.toFixed(1)}" y="${yP.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, pH).toFixed(1)}" rx="3" fill="#38bdf8" opacity="0.95"/>
        ${showLabel ? `<text x="${(x + barW / 2).toFixed(1)}" y="${h - 5}" text-anchor="middle" fill="#8490a7" font-size="9">${c.entry_date.slice(5)}</text>` : ''}
      `;
    }).join('');

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:148px;">
        <line x1="${padX}" y1="${h - padBottom}" x2="${w - padX}" y2="${h - padBottom}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        ${stacks}
      </svg>
    `;
  }

  function renderHeatmap(container, allDiary, targetKcal) {
    if (!container) return;
    const cells = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const iso = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      const entries = allDiary[iso] || [];
      const kcal = Math.round(entries.reduce((s, e) => s + Number(e.kcal || 0), 0));
      let cls = '';
      if (kcal > 0) {
        cls = kcal <= targetKcal * 1.08 ? 'hit' : 'over';
      }
      cells.push(`
        <div class="heat-cell ${cls}" title="${iso}: ${kcal} kcal">
          <strong>${d.getDate()}</strong>
          <span>${kcal > 0 ? Math.round(kcal / 100) / 10 + 'k' : '–'}</span>
        </div>
      `);
    }
    container.innerHTML = cells.join('');
  }

  function renderStrengthChart(container, entries) {
    if (!container) return;
    if (!entries || entries.length === 0) {
      container.innerHTML = '<p class="muted-small">Zapisz pierwszy wynik dla tego ćwiczenia poniżej, aby zobaczyć wykres Max PR.</p>';
      return;
    }

    const w = 340;
    const h = 154;
    const padX = 28;
    const padY = 22;

    const vals = entries.map((x) => Number(x.est1RM || x.weightKg));
    const peak = Math.max(...vals);
    const minVal = Math.max(0, Math.min(...vals) - 5);
    const maxVal = peak + 5;
    const span = Math.max(2, maxVal - minVal);

    const points = entries.map((item, idx) => {
      const val = Number(item.est1RM || item.weightKg);
      const x = entries.length === 1
        ? w / 2
        : padX + (idx / (entries.length - 1)) * (w - padX * 2);
      const y = h - padY - ((val - minVal) / span) * (h - padY * 2);
      return { x, y, val, date: String(item.date || '').slice(5) };
    });

    const polyPoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = points.length > 1
      ? `M ${points[0].x.toFixed(1)},${(h - padY).toFixed(1)} ` +
        points.map((p) => `L ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') +
        ` L ${points[points.length - 1].x.toFixed(1)},${(h - padY).toFixed(1)} Z`
      : '';
    const peakY = h - padY - ((peak - minVal) / span) * (h - padY * 2);

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:154px; overflow:visible;">
        <defs>
          <linearGradient id="fbPrGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color:var(--brand-bright,#ff3b4e)" stop-opacity="0.34"/>
            <stop offset="100%" style="stop-color:var(--brand-bright,#ff3b4e)" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>
        <line x1="${padX}" y1="${peakY.toFixed(1)}" x2="${w - padX}" y2="${peakY.toFixed(1)}" style="stroke:var(--brand-bright,#ff3b4e)" stroke-opacity="0.45" stroke-dasharray="4 4" stroke-width="1.2"/>
        <text x="${w - padX}" y="${(peakY - 5).toFixed(1)}" text-anchor="end" style="fill:var(--brand-bright,#ff3b4e)" font-size="10" font-weight="700">PR ${peak} kg</text>
        ${areaPath ? `<path d="${areaPath}" fill="url(#fbPrGrad)"/>` : ''}
        ${points.length > 1 ? `<polyline fill="none" style="stroke:var(--brand-bright,#ff3b4e)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${polyPoints}"/>` : ''}
        ${points.map((p, i) => `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#11141b" style="stroke:var(--brand-bright,#ff3b4e)" stroke-width="2.3"/>
          ${(i === 0 || i === points.length - 1 || points.length <= 6) ? `
            <text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" fill="#fafafa" font-size="10" font-weight="700">${p.val}</text>
            <text x="${p.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" fill="#8e8e93" font-size="9">${p.date}</text>
          ` : ''}
        `).join('')}
      </svg>
    `;
  }

  return {
    renderWeightChart,
    renderMeasurementsChart,
    renderCaloriesChart,
    renderMacrosTrendChart,
    renderHeatmap,
    renderStrengthChart
  };
})();
