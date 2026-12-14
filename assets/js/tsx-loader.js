window.FitTsxLoader = (function () {
  const MODULE_ORDER = [
    'assets/tsx/types.ts',
    'assets/tsx/themes.ts',
    'assets/tsx/eventBus.ts',
    'assets/tsx/HeroTelemetry.tsx',
    'assets/tsx/StickyHud.tsx',
    'assets/tsx/BottomDock.tsx',
    'assets/tsx/MealBookPro.tsx',
    'assets/tsx/SpotlightModal.tsx',
    'assets/tsx/ThemeStudioModal.tsx',
    'assets/tsx/MacroBreakdownModal.tsx',
    'assets/tsx/QuickPulseSheet.tsx',
    'assets/tsx/RestTimerPill.tsx',
    'assets/tsx/AppOverlayRoot.tsx'
  ];

  const compiledFactories = {};
  const moduleInstances = {};
  let bootPromise = null;

  function normalizeModuleKey(path) {
    return String(path || '')
      .replace(/^\.\//, '')
      .replace(/\.(tsx|ts|jsx|js)$/, '');
  }

  function resolveRelativeKey(fromPath, request) {
    if (!request.startsWith('.')) return request;
    const baseParts = fromPath.split('/');
    baseParts.pop();
    const reqParts = request.split('/');
    for (let i = 0; i < reqParts.length; i++) {
      const seg = reqParts[i];
      if (seg === '.' || !seg) continue;
      if (seg === '..') baseParts.pop();
      else baseParts.push(seg);
    }
    return normalizeModuleKey(baseParts.join('/'));
  }

  function execModule(key) {
    if (moduleInstances[key]) return moduleInstances[key].exports;
    const factory = compiledFactories[key];
    if (!factory) {
      throw new Error('FitTsxLoader missing module: ' + key);
    }
    const mod = { exports: {} };
    moduleInstances[key] = mod;
    const localRequire = function (req) {
      if (req === 'react') return window.React;
      if (req === 'react-dom' || req === 'react-dom/client') return window.ReactDOM;
      const targetKey = resolveRelativeKey(key, req);
      return execModule(targetKey);
    };
    factory(localRequire, mod, mod.exports);
    return mod.exports;
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Script load failed: ' + src));
      document.head.appendChild(s);
    });
  }

  async function ensureRuntimeGlobals() {
    if (!window.React) {
      await loadScriptOnce('https://unpkg.com/react@18.3.1/umd/react.production.min.js');
    }
    if (!window.ReactDOM) {
      await loadScriptOnce('https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js');
    }
    if (!window.Babel) {
      await loadScriptOnce('https://unpkg.com/@babel/standalone@7.24.7/babel.min.js');
    }
    return Boolean(window.React && window.ReactDOM && window.Babel);
  }

  async function waitForDeferredScripts(timeoutMs) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      if (window.React && window.ReactDOM && window.Babel) return true;
      await new Promise((r) => setTimeout(r, 40));
    }
    return false;
  }

  async function mountTsxApp() {
    if (bootPromise) return bootPromise;
    bootPromise = (async () => {
      try {
        if (window.location.protocol === 'file:') {
          return { mounted: false, reason: 'file-protocol' };
        }

        let ready = await waitForDeferredScripts(1800);
        if (!ready) {
          ready = await ensureRuntimeGlobals();
        }
        if (!ready || !window.Babel || !window.React || !window.ReactDOM) {
          return { mounted: false, reason: 'missing-runtime' };
        }

        const sources = await Promise.all(
          MODULE_ORDER.map(async (path) => {
            const resp = await fetch('./' + path, { cache: 'no-cache' });
            if (!resp.ok) throw new Error('HTTP ' + resp.status + ' for ' + path);
            const code = await resp.text();
            return { path, code };
          })
        );

        for (let i = 0; i < sources.length; i++) {
          const item = sources[i];
          const transformed = window.Babel.transform(item.code, {
            filename: item.path,
            presets: [
              ['env', { modules: 'commonjs' }],
              'react',
              ['typescript', { isTSX: true, allExtensions: true }]
            ]
          });
          const key = normalizeModuleKey(item.path);
          compiledFactories[key] = new Function('require', 'module', 'exports', transformed.code);
        }

        const entry = execModule('assets/tsx/AppOverlayRoot');
        let host = document.getElementById('fbTsxAppRoot');
        if (!host) {
          host = document.createElement('div');
          host.id = 'fbTsxAppRoot';
          document.body.appendChild(host);
        }

        if (typeof window.ReactDOM.createRoot === 'function') {
          const root = window.ReactDOM.createRoot(host);
          root.render(window.React.createElement(entry.AppOverlayRoot));
        } else if (typeof window.ReactDOM.render === 'function') {
          window.ReactDOM.render(window.React.createElement(entry.AppOverlayRoot), host);
        }

        document.documentElement.classList.add('tsx-mounted');
        window.FitTsxRuntime = { mounted: true, modules: MODULE_ORDER.length };
        return window.FitTsxRuntime;
      } catch (err) {
        if (window.console && console.warn) {
          console.warn('FitTsxLoader fallback:', err);
        }
        return { mounted: false, error: String(err) };
      }
    })();
    return bootPromise;
  }

  return {
    mountTsxApp,
    MODULE_ORDER
  };
})();
