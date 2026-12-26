// A separate viewport keeps desktop media queries, fixed elements and pointer
// coordinates in the same 1920 x 1080 coordinate system. The browser maps
// pointer positions through the inverse iframe transform, including on drag.
function mountDesktopPreview() {
  if (window !== window.top) {
    // Keep Safari from enlarging individual text blocks on rotation.
    document.documentElement.style.webkitTextSizeAdjust = '100%';
    return false;
  }
  if (!matchMedia('(pointer: coarse)').matches ||
      (innerWidth === 1920 && innerHeight === 1080)) return false;

  const width = 1920, height = 1080;
  const viewport = window.visualViewport;
  const frame = document.createElement('iframe');
  frame.title = 'Desktop preview';
  frame.width = width;
  frame.height = height;
  frame.style.cssText = 'position:absolute;border:0;transform-origin:0 0;max-width:none;max-height:none';
  frame.style.width = width + 'px';
  frame.style.height = height + 'px';
  document.querySelector('link[rel=stylesheet]').disabled = true;
  document.documentElement.style.cssText = 'overflow:hidden;background:#000';
  document.body.style.cssText = 'position:fixed;inset:0;margin:0;overflow:hidden';
  // Only the actual page should subscribe to the development server.
  if (typeof events !== 'undefined') events.close();

  function fit() {
    const w = viewport?.width ?? innerWidth;
    const h = viewport?.height ?? innerHeight;
    const scale = Math.min(w / width, h / height);
    frame.style.left = ((viewport?.offsetLeft ?? 0) + (w - width * scale) / 2) + 'px';
    frame.style.top = ((viewport?.offsetTop ?? 0) + (h - height * scale) / 2) + 'px';
    frame.style.transform = 'scale(' + scale + ')';
  }
  function syncAddress() {
    const child = frame.contentWindow;
    if (child.location.href === 'about:blank') return;
    document.title = child.document.title;
    const address = new URL(child.location.href);
    address.searchParams.delete('desktopPreview');
    if (location.href !== address.href && location.protocol !== 'file:') {
      history.replaceState(null, '', address.href);
    }
  }
  frame.addEventListener('load', () => {
    syncAddress();
    frame.contentWindow.addEventListener('hashchange', syncAddress);
  });
  window.addEventListener('hashchange', () => {
    frame.contentWindow.location.hash = location.hash;
  });
  window.addEventListener('resize', fit);
  window.addEventListener('pageshow', fit);
  viewport?.addEventListener('resize', fit);
  viewport?.addEventListener('scroll', fit);
  fit();
  const source = new URL(location.href);
  source.searchParams.set('desktopPreview', '1');
  frame.src = source.href;
  document.body.replaceChildren(frame);
  return true;
}
