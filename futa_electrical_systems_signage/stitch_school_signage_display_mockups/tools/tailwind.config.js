/* Build-time Tailwind config: reuses the shared tokens (assets/js/tokens.js) so the CSS and the runtime agree. */
const tokens = require('../assets/js/tokens.js');
module.exports = {
  ...tokens,
  content: ['../*/code.html', '../components/*.html'].map((g) => require('path').join(__dirname, g)),
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};
