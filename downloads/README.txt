This folder is where real installer files should go once you have them, e.g.:

  downloads/retail-billing-setup.exe
  downloads/gst-billing-pro-setup.exe
  downloads/restaurant-billing-setup.exe
  downloads/wholesale-distribution-setup.exe

Right now the Download page buttons (in download.html) show a "coming soon" toast
instead of linking to a file, because no real setup files exist yet. This is handled
in js/main.js under the "Download buttons -> toast" section.

To go live once you have real installers:
1. Copy your .exe/.dmg files into this downloads/ folder.
2. In download.html, change each <button data-download="..." data-platform="...">
   into a plain link, e.g.:
     <a class="..." href="downloads/retail-billing-setup.exe" download>Windows</a>
3. You can then remove the toast-handling code for that button in js/main.js if you like
   (it only affects elements with a data-download attribute, so plain <a> tags are unaffected).
