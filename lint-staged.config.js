export default {
  "*.{ts,tsx,js,jsx,json}": ["yarn lint:prettier:fix", "yarn lint:fix"],
  "*.css": ["yarn lint:stylelint:fix"],
};
