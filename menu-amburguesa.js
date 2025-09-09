let menuToggle = document.getElementById('menu-toggle');
let menu = document.getElementById('navegacion-principal');
let overlay = document.getElementById('overlay-menu');


menuToggle.addEventListener('click',()=> {
    menu.classList.add('active');
    overlay.classList.add('active');

})
    
let btnCerrarMenu = document.querySelector('.btn-cerrar-menu');

btnCerrarMenu.addEventListener('click', ()=> {
    menu.classList.remove('active');
    overlay.classList.remove('active');

})



//navegacion superior
let selectsI = document.querySelectorAll('.bg-activoI');
 selectsI.forEach((select, index)  => {
   select.addEventListener('click', (event) => {
    event.preventDefault()

    selectsI.forEach(item => item.classList.remove('bg-activo-azul'));

     event.currentTarget.classList.add('bg-activo-azul');

     let url = event.currentTarget.getAttribute('data-url');

     sessionStorage.setItem('selectedButton',index);
     window.location.href = select.getAttribute('data-url'); 


   
   });
 });
 
 window.addEventListener('load', () => {
  // Comprobar si hay un botón seleccionado en sessionStorage
  let selectedIndex = sessionStorage.getItem('selectedButton');
  if (selectedIndex !== null) {
    let selectsI = document.querySelectorAll('.bg-activo');
    selectsI[selectedIndex].classList.add('bg-activo-azul');  // Añadir la clase al botón previamente seleccionado
  }
});




 //navegacion inferior

 let selects = document.querySelectorAll('.bg-activo');
 selects.forEach((select, index)  => {
   select.addEventListener('click', (event) => {


    selects.forEach(item => item.classList.remove('bg-activo-azul'));

     event.currentTarget.classList.add('bg-activo-azul');

     let url = event.currentTarget.getAttribute('data-url');

     sessionStorage.setItem('selectedButton',index);
     window.location.href = select.getAttribute('data-url'); 


   
   });
 });
 
 window.addEventListener('load', () => {
  // Comprobar si hay un botón seleccionado en sessionStorage
  let selectedIndex = sessionStorage.getItem('selectedButton');
  if (selectedIndex !== null) {
    let selects = document.querySelectorAll('.bg-activo');
    selects[selectedIndex].classList.add('bg-activo-azul');  // Añadir la clase al botón previamente seleccionado
  }
});



//testimonio
const swiper = new Swiper('.card__content', {
  // Optional parameters
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});