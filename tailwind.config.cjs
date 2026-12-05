module.exports = {
  content: ['./index.html', './{about,cart,certificates,contact,founder,privacy-policy,recipes,retailer,shop,team,terms-and-conditions}/**/*.html', './assets/js/*.js'],
  theme: { extend: {
    colors: { primary: '#8B4513', secondary: '#556B2F' },
    borderRadius: { none: '0px', sm: '4px', DEFAULT: '8px', md: '12px', lg: '16px', xl: '20px', '2xl': '24px', '3xl': '32px', full: '9999px', button: '8px' }
  } },
  plugins: []
};
