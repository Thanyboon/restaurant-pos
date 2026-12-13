import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { cream:'#F7F5EF', ink:'#202720', leaf:'#315B45', mint:'#E7EFE8', line:'#E8E6DE' }, boxShadow:{ soft:'0 12px 35px rgba(32,39,32,.07)' } } }, plugins: [] } satisfies Config;
