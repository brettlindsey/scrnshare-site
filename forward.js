// Keeps the section a link names, such as /support/#away, which the page's own forward would drop.
if (location.hash) location.replace(document.querySelector('link[rel="canonical"]').href + location.hash);
