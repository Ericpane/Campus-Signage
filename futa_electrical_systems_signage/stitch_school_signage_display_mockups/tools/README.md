# Rebuilding assets/css/tailwind.css

The pages ship with a pre-built stylesheet, so you only need this if you change classes or tokens.

```
npm install --no-save tailwindcss@3.4.17 @tailwindcss/forms @tailwindcss/container-queries
npx tailwindcss -c tools/tailwind.config.js -i tools/input.css -o assets/css/tailwind.css --minify
```

Run the commands from the folder that contains `index.html`. Design tokens live in `assets/js/tokens.js`.
