/* La bandeja de NC de Masificación usa la misma vista compacta que las fichas de los demás roles. */
(()=>{
  const origen='../../nc_ficha_compartida.js?v=20261130-bandeja-unica-3';
  if([...document.scripts].some(script=>script.src.includes('nc_ficha_compartida.js')))return;
  const script=document.createElement('script');
  script.src=origen;
  document.head.append(script);
})();
