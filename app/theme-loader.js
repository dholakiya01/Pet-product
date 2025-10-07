async function applyThemeFromUrl(url){
  try{
    const res = await fetch(url);
    const theme = await res.json();
    const root = document.documentElement;

    // fonts & brand
    root.style.setProperty('--font-heading', theme.fonts.heading);
    root.style.setProperty('--font-body', theme.fonts.body);
    root.style.setProperty('--brand-logo', `url('${theme.brand.logo}')`);
    // colors
    Object.entries(theme.colors).forEach(([k,v]) => {
      root.style.setProperty(`--color-${k}`, v);
    });
    root.style.setProperty('--container-width', theme.layout.containerWidth || '1200px');
    root.style.setProperty('--radius', theme.layout.borderRadius || '8px');
  }catch(e){
    console.error('Theme load failed', e);
  }
}