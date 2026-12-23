async function fetchJsonWithRetry(url, options = {}) {
  const {
    retries = 2,
    retryDelayMs = 500,
    timeoutMs = 8000,
    ...fetchOptions
  } = options;

  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, {
        ...fetchOptions,
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (!response.ok) {
        const isRetryable = response.status >= 500 || response.status === 429;
        const error = new Error(`HTTP ${response.status}: ${response.statusText}`);
        error.status = response.status;
        if (!isRetryable || attempt === retries) {
          throw error;
        }
        lastError = error;
      } else {
        return await response.json();
      }
    } catch (error) {
      clearTimeout(timer);
      lastError = error;

      if (attempt === retries) {
        throw lastError;
      }
    }

    const backoff = retryDelayMs * 2 ** attempt;
    await new Promise((resolve) => setTimeout(resolve, backoff));
  }

  throw lastError;
}


(async () => {
  try {
    const data = await fetchJsonWithRetry("https://jsonplaceholder.typicode.com/todos/1");
    console.log(data);
  } catch (err) {
    console.error("Request failed:", err.message);
  }
})();
