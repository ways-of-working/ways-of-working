export const prerender = true;

// Every internal link ends with "/", so each route prerenders to
// "<path>/index.html", which GitHub Pages serves without rewriting.
export const trailingSlash = 'always';
