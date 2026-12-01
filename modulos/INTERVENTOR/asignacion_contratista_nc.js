(()=>{
  const clave='masificacion_contratista_asignado_v1';
  const opciones=['NAGASCO S.A.C.','PA-FARMIN S.A.C.','COBRA PERÚ S.A.C.'];
  const montar=()=>document.querySelectorAll('#ncFormulario .nc-form-cuerpo,#modalFormulario .nc-form-cuerpo').forEach(cuerpo=>{
    if(cuerpo.querySelector('.asignacion-contratista-nc'))return;
    const etiqueta=document.createElement('label');etiqueta.className='ancho asignacion-contratista-nc';etiqueta.textContent='Contratista asignado';
    const selector=document.createElement('select');selector.name='contratista';opciones.forEach(nombre=>selector.add(new Option(nombre,nombre)));
    const guardado=localStorage.getItem(clave);if(opciones.includes(guardado))selector.value=guardado;
    selector.addEventListener('change',()=>localStorage.setItem(clave,selector.value));etiqueta.append(selector);
    cuerpo.insertBefore(etiqueta,cuerpo.querySelector('.nc-carga-pdf')||null);
  });
  new MutationObserver(montar).observe(document.body,{childList:true,subtree:true});montar();
})();
