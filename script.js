document.addEventListener('DOMContentLoaded', function(){
  const y = new Date().getFullYear();
  document.querySelectorAll('#year,#year2,#year3,#year4').forEach(el=>{
    if(el) el.textContent = y;
  });

  // Botones: efecto "cambio de color y tamaño gradualmente" al hacer click
  document.querySelectorAll('.animated-btn').forEach(btn=>{
    btn.addEventListener('click', function(e){
      // añade clase para animación "clicked"
      btn.classList.add('clicked');
      // remueve después para poder volver a activar
      setTimeout(()=>btn.classList.remove('clicked'), 700);
    });
  });

  // Añadir estilo dinámico para .clicked (animación incremental)
  const style = document.createElement('style');
  style.innerHTML = `
    .animated-btn.clicked{
      transform:scale(1.06);
      filter:brightness(1.06);
      box-shadow:0 18px 36px rgba(0,0,0,.25);
      transition:transform .5s ease, filter .5s ease;
    }
  `;
  document.head.appendChild(style);

  // IntersectionObserver para animaciones "slide-up" (blog)
  const obsOptions = {root:null,rootMargin:'0px',threshold:0.12};
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, obsOptions);

  document.querySelectorAll('.slide-up').forEach(el=>observer.observe(el));
});