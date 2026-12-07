// ============================================================
// WitchSandbox — runs apprentice PHP code inside a locked sandbox.
// ------------------------------------------------------------
// Each run happens inside a hidden <iframe sandbox="allow-scripts">
// hosting a dedicated module Web Worker powered by @php-wasm/web
// (PHP 8.3 compiled to WebAssembly). Because the frame has no
// `allow-same-origin`, the code being tested cannot touch this page,
// its DOM, or localStorage (so trial progress cannot be faked), and
// running inside a Worker ensures infinite loops never freeze the UI
// and can be terminated immediately on timeout.
//
// Usage:
//   WitchSandbox.warmup() // optional background preload
//   WitchSandbox.run({ code, fn, tests, timeoutMs })
//     -> Promise<{ logs, error, durationMs, testResults, timedOut }>
// ============================================================
(function () {
  'use strict';

  const DEFAULT_TIMEOUT_MS = 3000;
  const BOOT_TIMEOUT_MS = 45000;
  const PHP_VERSION = '8.3';
  const PHP_UNIVERSAL_URL = 'https://esm.sh/@php-wasm/universal@3.1.68';
  const PHP_WEB_URL = 'https://esm.sh/@php-wasm/web@3.1.68';

  const PHP_HARNESS = [
    '<?php',
    '$__witchPayload = json_decode((string) @file_get_contents(__DIR__ . "/payload.json"), true);',
    '$__witchLogs = [];',
    '$__witchResultWritten = false;',
    '$__witchStarted = hrtime(true);',
    '$__witchResultPath = __DIR__ . "/result.json";',
    '$__witchSpellPath = __DIR__ . "/spell.php";',
    '',
    'function __witch_format_exc($e, $spellPath) {',
    '    $file = method_exists($e, "getFile") ? $e->getFile() : "";',
    '    $line = method_exists($e, "getLine") ? $e->getLine() : 0;',
    '    $loc = ($file === $spellPath && $line > 0) ? " (line " . $line . ")" : "";',
    '    $msg = $e->getMessage();',
    '    return get_class($e) . ($msg !== "" ? ": " . $msg : "") . $loc;',
    '}',
    '',
    'function __witch_same_value($actual, $expected) {',
    '    if (is_bool($actual) || is_bool($expected)) {',
    '        return is_bool($actual) && is_bool($expected) && $actual === $expected;',
    '    }',
    '    if (is_array($actual) && is_array($expected)) {',
    '        if (count($actual) !== count($expected)) return false;',
    '        if (array_keys($actual) !== array_keys($expected)) return false;',
    '        foreach ($actual as $k => $v) {',
    '            if (!__witch_same_value($v, $expected[$k])) return false;',
    '        }',
    '        return true;',
    '    }',
    '    if ((is_int($actual) || is_float($actual)) && (is_int($expected) || is_float($expected))) {',
    '        return $actual == $expected;',
    '    }',
    '    return $actual === $expected;',
    '}',
    '',
    'function __witch_serialize($value) {',
    '    if (is_float($value) && (is_nan($value) || is_infinite($value))) {',
    '        return (string) $value;',
    '    }',
    '    $encoded = @json_encode($value);',
    '    if ($encoded === false) {',
    '        return @json_encode(get_debug_type($value));',
    '    }',
    '    return $value;',
    '}',
    '',
    'function __witch_flush_ob(&$logs) {',
    '    if (ob_get_level() <= 0) return;',
    '    $out = ob_get_clean();',
    '    if ($out === false || $out === "") return;',
    '    $out = str_replace("\\r\\n", "\\n", $out);',
    '    $lines = explode("\\n", $out);',
    '    if (end($lines) === "") {',
    '        array_pop($lines);',
    '    }',
    '    foreach ($lines as $line) {',
    '        $logs[] = ["level" => "log", "text" => $line];',
    '    }',
    '}',
    '',
    'set_error_handler(function ($severity, $message, $file, $line) use (&$__witchLogs, $__witchSpellPath) {',
    '    if (!(error_reporting() & $severity)) return false;',
    '    $level = ($severity & (E_WARNING | E_USER_WARNING | E_NOTICE | E_USER_NOTICE | E_DEPRECATED | E_USER_DEPRECATED)) ? "warn" : "error";',
    '    $loc = ($file === $__witchSpellPath && $line > 0) ? " (line " . $line . ")" : "";',
    '    $__witchLogs[] = ["level" => $level, "text" => $message . $loc];',
    '    return true;',
    '});',
    '',
    'register_shutdown_function(function () use (&$__witchResultWritten, &$__witchLogs, $__witchStarted, $__witchResultPath, $__witchSpellPath) {',
    '    if ($__witchResultWritten) return;',
    '    __witch_flush_ob($__witchLogs);',
    '    $lastErr = error_get_last();',
    '    if ($lastErr && ($lastErr["type"] & (E_ERROR | E_PARSE | E_CORE_ERROR | E_COMPILE_ERROR | E_USER_ERROR))) {',
    '        $loc = ($lastErr["file"] === $__witchSpellPath && $lastErr["line"] > 0) ? " (line " . $lastErr["line"] . ")" : "";',
    '        $errMsg = "The spell collapsed: " . $lastErr["message"] . $loc;',
    '    } else {',
    '        $errMsg = "The spell terminated early (exit/die called).";',
    '    }',
    '    $ms = (int) round((hrtime(true) - $__witchStarted) / 1e6);',
    '    @file_put_contents($__witchResultPath, json_encode([',
    '        "logs" => $__witchLogs,',
    '        "error" => $errMsg,',
    '        "durationMs" => $ms,',
    '        "testResults" => null,',
    '        "timedOut" => false,',
    '    ]));',
    '});',
    '',
    '$__witchError = null;',
    '$__witchTestResults = null;',
    '',
    'ob_start();',
    'try {',
    '    require $__witchSpellPath;',
    '} catch (\\Throwable $__e) {',
    '    $__witchError = "The spell collapsed: " . __witch_format_exc($__e, $__witchSpellPath);',
    '}',
    '__witch_flush_ob($__witchLogs);',
    '',
    '$__witchFn = isset($__witchPayload["fn"]) ? $__witchPayload["fn"] : null;',
    '$__witchCases = isset($__witchPayload["tests"]) ? $__witchPayload["tests"] : null;',
    '',
    'if (!$__witchError && is_array($__witchCases) && count($__witchCases) > 0) {',
    '    if ($__witchFn && !function_exists($__witchFn)) {',
    '        $__witchError = "The Grimoire expected a function named \\"" . $__witchFn . "\\", but found none.";',
    '    } elseif ($__witchFn && function_exists($__witchFn)) {',
    '        $__witchTestResults = [];',
    '        foreach ($__witchCases as $__idx => $__case) {',
    '            $__args = isset($__case["args"]) && is_array($__case["args"]) ? $__case["args"] : [];',
    '            $__expected = array_key_exists("expected", $__case) ? $__case["expected"] : null;',
    '            $__entry = [',
    '                "index" => $__idx + 1,',
    '                "args" => $__args,',
    '                "expected" => $__expected,',
    '                "actual" => null,',
    '                "passed" => false,',
    '                "error" => null,',
    '            ];',
    '            ob_start();',
    '            try {',
    '                $__actual = $__witchFn(...$__args);',
    '                __witch_flush_ob($__witchLogs);',
    '                $__entry["actual"] = __witch_serialize($__actual);',
    '                $__entry["passed"] = __witch_same_value($__actual, $__expected);',
    '            } catch (\\Throwable $__e) {',
    '                __witch_flush_ob($__witchLogs);',
    '                $__entry["error"] = __witch_format_exc($__e, $__witchSpellPath);',
    '            }',
    '            $__witchTestResults[] = $__entry;',
    '        }',
    '    }',
    '}',
    '',
    '$__witchDurationMs = (int) round((hrtime(true) - $__witchStarted) / 1e6);',
    '$__witchResultWritten = true;',
    '@file_put_contents($__witchResultPath, json_encode([',
    '    "logs" => $__witchLogs,',
    '    "error" => $__witchError,',
    '    "durationMs" => $__witchDurationMs,',
    '    "testResults" => $__witchTestResults,',
    '    "timedOut" => false,',
    ']));'
  ].join('\n');

  const WORKER_SCRIPT = [
    'const PHP_VERSION = ' + JSON.stringify(PHP_VERSION) + ';',
    'const PHP_HARNESS = ' + JSON.stringify(PHP_HARNESS) + ';',
    'const PHP_UNIVERSAL_URL = ' + JSON.stringify(PHP_UNIVERSAL_URL) + ';',
    'const PHP_WEB_URL = ' + JSON.stringify(PHP_WEB_URL) + ';',
    'let phpPromise = null;',
    'let PHP = null;',
    'let loadWebRuntime = null;',
    '',
    'async function loadRuntime() {',
    '  if (PHP && loadWebRuntime) return;',
    '  const attempts = [',
    '    { universal: PHP_UNIVERSAL_URL, web: PHP_WEB_URL },',
    '    { universal: "https://cdn.jsdelivr.net/npm/@php-wasm/universal@3.1.68/+esm", web: "https://cdn.jsdelivr.net/npm/@php-wasm/web@3.1.68/+esm" },',
    '    { universal: "https://unpkg.com/@php-wasm/universal@3.1.68?module", web: "https://unpkg.com/@php-wasm/web@3.1.68?module" }',
    '  ];',
    '  let lastError = null;',
    '  for (const attempt of attempts) {',
    '    try {',
    '      const [universal, web] = await Promise.all([',
    '        import(attempt.universal),',
    '        import(attempt.web)',
    '      ]);',
    '      PHP = universal.PHP;',
    '      loadWebRuntime = web.loadWebRuntime;',
    '      if (!PHP || !loadWebRuntime) {',
    '        throw new Error("PHP runtime exports not found (PHP/loadWebRuntime missing).");',
    '      }',
    '      return;',
    '    } catch (err) {',
    '      lastError = err;',
    '      PHP = null;',
    '      loadWebRuntime = null;',
    '    }',
    '  }',
    '  throw lastError || new Error("Could not load PHP runtime.");',
    '}',
    '',
    'async function createPhp() {',
    '  await loadRuntime();',
    '  const runtime = await loadWebRuntime(PHP_VERSION);',
    '  return new PHP(runtime);',
    '}',
    '',
    'function prepareNextPhp() {',
    '  phpPromise = createPhp();',
    '  return phpPromise;',
    '}',
    '',
    'function normalizeSpellCode(raw) {',
    '  const code = raw || "";',
    '  if (/^\\s*<\\?(?:php\\b|=)/i.test(code)) return code;',
    '  return "<?php\\n" + code;',
    '}',
    '',
    '(async function () {',
    '  try {',
    '    await prepareNextPhp();',
    '    self.postMessage({ type: "ready" });',
    '  } catch (error) {',
    '    self.postMessage({',
    '      type: "boot-error",',
    '      error: (error && (error.stack || error.message)) ? (error.stack || error.message) : String(error)',
    '    });',
    '  }',
    '})();',
    '',
    'self.addEventListener("message", async function (event) {',
    '  const data = event.data || {};',
    '  if (data.type !== "run" || !data.token) return;',
    '',
    '  let php = null;',
    '  try {',
    '    php = await (phpPromise || prepareNextPhp());',
    '    phpPromise = null;',
    '    self.postMessage({ type: "started", token: data.token });',
    '',
    '    php.mkdir("/witch");',
    '    php.writeFile("/witch/spell.php", normalizeSpellCode(data.code));',
    '    php.writeFile("/witch/payload.json", JSON.stringify({',
    '      fn: data.fn || null,',
    '      tests: Array.isArray(data.tests) && data.tests.length ? data.tests : null',
    '    }));',
    '    php.writeFile("/witch/runner.php", PHP_HARNESS);',
    '    try { php.unlink("/witch/result.json"); } catch (e) {}',
    '',
    '    const response = await php.runStream({ scriptPath: "/witch/runner.php" });',
    '    const stdout = await response.stdoutText;',
    '    const stderr = await response.stderrText;',
    '    const exitCode = await response.exitCode;',
    '',
    '    let payload = null;',
    '    if (php.fileExists("/witch/result.json")) {',
    '      try {',
    '        payload = JSON.parse(php.readFileAsText("/witch/result.json"));',
    '      } catch (parseErr) {',
    '        payload = null;',
    '      }',
    '    }',
    '',
    '    if (!payload) {',
    '      const detail = (stderr || stdout || ("PHP exited with status " + exitCode)).trim();',
    '      payload = {',
    '        logs: [],',
    '        error: "The spell collapsed: " + detail,',
    '        durationMs: 0,',
    '        testResults: null,',
    '        timedOut: false',
    '      };',
    '    } else if (stderr && stderr.trim()) {',
    '      payload.logs = payload.logs || [];',
    '      payload.logs.push({ level: "error", text: stderr.trim() });',
    '    }',
    '',
    '    self.postMessage({ type: "result", token: data.token, result: payload });',
    '  } catch (error) {',
    '    self.postMessage({',
    '      type: "result",',
    '      token: data.token,',
    '      result: {',
    '        logs: [],',
    '        error: "The spell collapsed: " .concat(error && error.message ? error.message : String(error)),',
    '        durationMs: 0,',
    '        testResults: null,',
    '        timedOut: false',
    '      }',
    '    });',
    '  } finally {',
    '    if (php) {',
    '      try { php.exit(); } catch (e) {}',
    '    }',
    '    prepareNextPhp().catch(function () {});',
    '  }',
    '});'
  ].join('\n');

  let activeWorker = null;
  let workerReadyPromise = null;
  let pendingRun = null;
  let runQueue = Promise.resolve();

  function destroyWorker() {
    if (activeWorker) {
      try { activeWorker.terminate(); } catch (e) {}
      activeWorker = null;
    }
    workerReadyPromise = null;
    pendingRun = null;
  }

  function createWorker() {
    if (workerReadyPromise) return workerReadyPromise;

    const blob = new Blob([WORKER_SCRIPT], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl, { type: 'module' });
    activeWorker = worker;

    workerReadyPromise = new Promise(function (resolve, reject) {
      const bootTimer = setTimeout(function () {
        destroyWorker();
        reject(new Error('The PHP archive took too long to awaken. Check your internet connection and try again.'));
      }, BOOT_TIMEOUT_MS);

      worker.addEventListener('message', function (event) {
        const data = event.data || {};
        if (data.type === 'ready') {
          clearTimeout(bootTimer);
          URL.revokeObjectURL(workerUrl);
          resolve(worker);
        } else if (data.type === 'boot-error') {
          clearTimeout(bootTimer);
          URL.revokeObjectURL(workerUrl);
          destroyWorker();
          reject(new Error('Could not awaken the PHP archive: ' + (data.error || 'unknown error')));
        } else if (data.type === 'started' && pendingRun && data.token === pendingRun.token) {
          pendingRun.onStarted();
        } else if (data.type === 'result' && pendingRun && data.token === pendingRun.token) {
          pendingRun.onResult(data.result);
        }
      });

      worker.addEventListener('error', function (event) {
        clearTimeout(bootTimer);
        URL.revokeObjectURL(workerUrl);
        const parts = [];
        if (event && event.message) parts.push(event.message);
        if (event && event.filename) parts.push('at ' + event.filename + ':' + (event.lineno || 0));
        if (event && event.error && event.error.stack) parts.push(String(event.error.stack));
        destroyWorker();
        reject(new Error('Could not awaken the PHP archive: ' + (parts.length ? parts.join(' | ') : 'Worker error (no details). Check your internet connection / CDN access.')));
      });
    });

    return workerReadyPromise;
  }

  function warmup() {
    return createWorker().catch(function () {
      return null;
    });
  }

  function executeRun(options) {
    const settings = options || {};
    const timeoutMs = Number(settings.timeoutMs) > 0 ? Number(settings.timeoutMs) : DEFAULT_TIMEOUT_MS;

    return createWorker().then(
      function (worker) {
        return new Promise(function (resolve) {
          const token = 'spell-' + Date.now() + '-' + Math.random().toString(36).slice(2);
          let settled = false;
          let watchdog = null;

          function finish(result) {
            if (settled) return;
            settled = true;
            if (watchdog) {
              clearTimeout(watchdog);
              watchdog = null;
            }
            if (pendingRun && pendingRun.token === token) {
              pendingRun = null;
            }
            resolve(result);
          }

          function startWatchdog() {
            if (watchdog || settled) return;
            watchdog = setTimeout(function () {
              destroyWorker();
              warmup();
              finish({
                logs: [],
                error: 'The spell hung in the air \u2014 the ritual timed out after ' + (timeoutMs / 1000) + 's.',
                durationMs: timeoutMs,
                testResults: null,
                timedOut: true
              });
            }, timeoutMs);
          }

          pendingRun = {
            token: token,
            onStarted: startWatchdog,
            onResult: function (result) {
              finish(result);
            }
          };

          startWatchdog();

          worker.postMessage({
            type: 'run',
            token: token,
            code: settings.code || '',
            fn: settings.fn || null,
            tests: Array.isArray(settings.tests) && settings.tests.length ? settings.tests : null
          });
        });
      },
      function (bootError) {
        return {
          logs: [],
          error: bootError && bootError.message ? bootError.message : 'Could not awaken the PHP archive.',
          durationMs: 0,
          testResults: null,
          timedOut: false
        };
      }
    );
  }

  function run(options) {
    const next = runQueue.then(function () {
      return executeRun(options);
    });
    runQueue = next.catch(function () {});
    return next;
  }

  window.WitchSandbox = { run: run, warmup: warmup };
})();
