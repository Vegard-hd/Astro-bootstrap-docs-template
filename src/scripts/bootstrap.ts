// Bootstrap's JavaScript, one plugin at a time, so unused plugins (and the datepicker's
// calendar library) stay out of the bundle. Importing a plugin turns on its data API:
// `data-bs-toggle="drawer"`, `data-bs-toggle="menu"`, and so on.
import 'bootstrap/js/dist/dialog.js'; // search
import 'bootstrap/js/dist/drawer.js'; // sidebar on small screens
import 'bootstrap/js/dist/menu.js'; // language and theme menus (uses @floating-ui/dom)
import 'bootstrap/js/dist/scrollspy.js'; // "On this page"
import 'bootstrap/js/dist/tab.js'; // <Tabs> in MDX

import './copy-code';
