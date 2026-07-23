/* =========================================================
   iGreen Energy — Licenciado Pires
   Script principal do site
   ========================================================= */
(function () {
  'use strict';

  /* =======================================================
     CONFIGURAÇÃO — troque o número de WhatsApp AQUI (um único lugar)
     Formato: 55 + DDD + número, somente dígitos.
     ======================================================= */
  var CONFIG = {
    whatsappNumber: '5512987029264',
    whatsappMensagemPadrao: 'Olá! Vim pelo site e quero saber como economizar na minha conta de energia.'
  };

  function linkWhatsapp(mensagem) {
    var texto = encodeURIComponent(mensagem || CONFIG.whatsappMensagemPadrao);
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + texto;
  }

  /* Preenche automaticamente todos os botões/links de WhatsApp da página */
  function configurarBotoesWhatsapp() {
    var links = document.querySelectorAll('.js-whatsapp-link');
    links.forEach(function (el) {
      el.setAttribute('href', linkWhatsapp());
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /* Sombra no cabeçalho ao rolar a página */
  function configurarHeaderScroll() {
    var header = document.getElementById('header');
    if (!header) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 12) {
        header.classList.add('site-header--scrolled');
      } else {
        header.classList.remove('site-header--scrolled');
      }
    });
  }

  /* Rolagem suave com deslocamento (compensa o cabeçalho fixo) */
  function configurarRolagemSuave() {
    var links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var alvoId = this.getAttribute('href');
        if (alvoId.length < 2) return;
        var alvo = document.querySelector(alvoId);
        if (!alvo) return;
        e.preventDefault();
        var offset = 76;
        var top = alvo.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* Animações de entrada ao rolar — leves, progressivas e sem bibliotecas */
  function configurarRevelacaoAoRolar() {
    var reduzirMovimento = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var grupos = [
      { seletor: '.section__eyebrow, .section__title, .section__subtitle', efeito: 'reveal-up' },
      { seletor: '.step-card, .benefit-card, .faq-item', efeito: 'reveal-up', sequencia: true },
      { seletor: '.about__photo', efeito: 'reveal-left' },
      { seletor: '.about__content', efeito: 'reveal-right' },
      { seletor: '.hero__content', efeito: 'reveal-left' },
      { seletor: '.hero__media', efeito: 'reveal-right' },
      { seletor: '.form-card', efeito: 'reveal-scale' },
      { seletor: '.footer__grid > *', efeito: 'reveal-up', sequencia: true }
    ];

    grupos.forEach(function (grupo) {
      document.querySelectorAll(grupo.seletor).forEach(function (el, indice) {
        el.classList.add('scroll-reveal', grupo.efeito);
        if (grupo.sequencia) {
          el.style.setProperty('--reveal-delay', Math.min(indice * 90, 450) + 'ms');
        }
      });
    });

    var elementos = document.querySelectorAll('.scroll-reveal, .reveal, .reveal-left, .reveal-right');

    if (reduzirMovimento || !('IntersectionObserver' in window)) {
      elementos.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('is-visible');
          observer.unobserve(entrada.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    elementos.forEach(function (el) { observer.observe(el); });
  }


  /* Inicia o vídeo sem som quando ele fica visível e pausa ao sair. */
  function configurarVideoVisivel() {
    var video = document.querySelector('.hero__video-frame video');
    if (!video || !('IntersectionObserver' in window)) return;
    video.muted = true;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var tentativa = video.play();
          if (tentativa && typeof tentativa.catch === 'function') tentativa.catch(function () {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.55 });
    observer.observe(video);
  }

  /* Perguntas frequentes (abre uma por vez) */
  function configurarFAQ() {
    var perguntas = document.querySelectorAll('.faq-item__question');
    perguntas.forEach(function (botao) {
      botao.addEventListener('click', function () {
        var item = botao.closest('.faq-item');
        var jaEstavaAberto = item.classList.contains('is-open');
        document.querySelectorAll('.faq-item').forEach(function (i) {
          i.classList.remove('is-open');
          i.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
        });
        if (!jaEstavaAberto) {
          item.classList.add('is-open');
          botao.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* Formulário -> monta mensagem e abre o WhatsApp */
  function configurarFormulario() {
    var form = document.getElementById('leadForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nome = document.getElementById('nome').value.trim();
      var cidade = document.getElementById('cidade').value.trim();
      var whatsappCliente = document.getElementById('whatsappCliente').value.trim();
      var valorConta = document.getElementById('valorConta').value;

      var mensagem = 'Olá! Meu nome é ' + nome + ', sou de ' + cidade + '. ' +
        'Meu WhatsApp é ' + whatsappCliente + ' e minha conta de energia fica em torno de ' + valorConta + '. ' +
        'Quero saber como economizar!';

      window.location.href = linkWhatsapp(mensagem);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    configurarBotoesWhatsapp();
    configurarHeaderScroll();
    configurarRolagemSuave();
    configurarRevelacaoAoRolar();
    configurarVideoVisivel();
    configurarFAQ();
    configurarFormulario();
  });
})();
