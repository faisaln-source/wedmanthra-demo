// Shared catalogue for the main site and the 3D try-on page.
// The data lives in data/catalog.json, which the admin panel (/admin) edits.
// collection > segment > items. imgs: the item's photos (first one is the cover).
// Try-on fields: 'wear' is 'full', 'top', 'bottom' or 'both'; 'waist' is where the top garment
// ends, from 0 to 1 (default 0.47); 'tryon: false' keeps an item off the try-on page.
// shortcut: synchronous load so the pages can keep using CAT straight away; switch to fetch if the file grows large.
var CAT=(function(){
  var x=new XMLHttpRequest();
  x.open('GET','data/catalog.json?t='+Date.now(),false);
  x.send();
  return JSON.parse(x.responseText);
})();
