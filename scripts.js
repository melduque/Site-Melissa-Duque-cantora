/**
 * scripts.js - Arquivo lógico central unificado
 * Gerencia animações, textos dinâmicos, controle de barra de navegação e modal da galeria.
 */

document.addEventListener('DOMContentLoaded', function () {
  
  // 1. Inicialização de Animações de Scroll (AOS)
  AOS.init({ 
    duration: 900, 
    once: true, 
    easing: 'ease-out-quart' 
  });

  // 2. Efeito de Digitação Dinâmica (Typed.js) no Header Principal
  new Typed('#typed-text', {
    strings: ['Cantora.', 'Compositora.', 'a sua Trilha Sonora.'],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1500,
    loop: true
  });

  // 3. Controle Estilístico da Navbar mediante Rolagem (Efeito de Desfocagem/Vidro)
  const navbar = document.getElementById('mainNavbar');
  const handleNavbar = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  };
  window.addEventListener('scroll', handleNavbar);
  handleNavbar(); // Roda a checagem na primeira renderização

  // 4. Criação Dinâmica do Botão Flutuante de Atendimento via WhatsApp
  const whatsappNumber = '5535992347580'; // Número oficial atualizado
  const whatsappText = encodeURIComponent('Olá Melissa, gostaria de um orçamento para meu evento.');
  const waButton = document.createElement('a');
  waButton.href = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;
  waButton.target = '_blank';
  waButton.rel = 'noopener noreferrer';
  waButton.className = 'whatsapp-float shadow-lg';
  waButton.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
  waButton.title = 'Fale comigo no WhatsApp';
  document.body.appendChild(waButton);

  // 5. Banco de Dados e Lógica Dinâmica da Galeria de Fotos Interativa (Modal)
  const galleryData = [
    {
      main: './images/Melissa Cantora-11.png',
      alt: 'Ensaios artísticos',
      caption: 'Ensaios artísticos',
      thumbs: [
        './images/MelissaCantora-10.png',
        './images/Melissa Cantora-13.png',
        './images/Melissa Cantora-14.png',
      ]
    },
    {
      main: './images/Melissa Cantora-12.png',
      alt: 'Performance ao vivo',
      caption: 'Performance ao vivo',
      thumbs: [
        './images/Melissa Cantora-15.png',
        './images/Melissa Cantora-17.png',
        './images/Melissa Cantora-18.png'
      ]
    },
    {
      main: './images/Melissa Cantora-19.png',
      alt: 'Momentos de casamento',
      caption: 'Momentos de casamento',
      thumbs: [
        './images/Melissa Cantora-20.png',
        './images/Melissa Cantora-21.png',
        './images/Melissa Cantora-22.png'
      ]
    }
  ];

  // Elementos do Modal Bootstrap mapeados
  const galleryModalEle = document.getElementById('galleryModal');
  if (galleryModalEle) {
    const galleryModal = new bootstrap.Modal(galleryModalEle);
    const modalImage = document.getElementById('galleryModalImage');
    const modalCaption = document.getElementById('galleryModalCaption');
    const thumbsContainer = document.getElementById('galleryModalThumbs');

    // Atribuição de ouvidores de clique para abertura dos cards de galeria
    document.querySelectorAll('.gallery-card[data-gallery-index]').forEach((card) => {
      card.addEventListener('click', () => {
        const index = Number(card.dataset.galleryIndex);
        const item = galleryData[index];
        if (!item) return;

        // Altera dados da imagem em destaque do Modal
        modalImage.src = item.main;
        modalImage.alt = item.alt;
        modalCaption.textContent = item.caption;
        thumbsContainer.innerHTML = ''; // Limpa miniaturas anteriores

        // Injeta as novas miniaturas associadas ao card clicado
        item.thumbs.forEach((thumbSrc) => {
          const thumb = document.createElement('img');
          thumb.src = thumbSrc;
          thumb.alt = `Foto adicional de ${item.caption}`;
          thumb.className = 'img-fluid rounded-4 modal-thumb mb-3';
          thumb.style.cursor = 'pointer';
          
          // Troca a foto em destaque interna do modal ao clicar na miniatura
          thumb.addEventListener('click', () => {
            modalImage.src = thumbSrc;
            modalImage.alt = thumb.alt;
          });
          
          const thumbCol = document.createElement('div');
          thumbCol.className = 'col-4';
          thumbCol.appendChild(thumb);
          thumbsContainer.appendChild(thumbCol);
        });

        galleryModal.show();
      });
    });
  }
});