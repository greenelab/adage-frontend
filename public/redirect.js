// Restore a same-origin route encoded once by 404.html.
const path = new URLSearchParams(window.location.search).get('path');
if (path && path.startsWith('/')) {
  try {
    const route = new URL(path, window.location.origin);
    if (route.origin === window.location.origin)
      window.history.replaceState(null, '', route.href);
  } catch {
    // Invalid route. Keep the home page.
  }
}
