/* ============================================================
   Portafolio TIC · TecNM Pachuca
   Script compartido: navegación, PDFs y videos
   ============================================================ */

(function () {
  "use strict";

  var CONFIG = window.SITE_CONFIG || {};

  var DEFAULT_PAGES = {
    inicio: "index.html",
    tema1: "tema1.html",
    tema2: "tema2.html",
    tema3: "tema3.html",
    tema4: "tema4.html"
  };

  /*
   * Registro de PDFs del curso.
   * Si en SITE_CONFIG.pdfs se coloca el ID de Google Drive, el script
   * usará Drive; si se deja vacío, usará el archivo local de assets/pdf.
   */
  var PDFS = {
    tema1: {
      label: "PDF 7",
      title: "Tema 1 · Conceptos básicos de las TIC",
      description: "Presentación completa: características, recursos telemáticos y arquitectura del computador.",
      pages: 60,
      size: "2.8 MB",
      file: "assets/pdf/tema1-conceptos-basicos-tic.pdf"
    },
    software: {
      label: "PDF 6",
      title: "Tema 2 · Tipos de software",
      description: "Software de sistema, ofimático, bases de datos, programación, multimedia y otros.",
      pages: 10,
      size: "0.7 MB",
      file: "assets/pdf/tema2-tipos-de-software.pdf"
    },
    ia: {
      label: "PDF 5",
      title: "Tema 2 · Herramientas de inteligencia artificial",
      description: "24 herramientas de IA para estudio, escritura, investigación, audio, video y negocios.",
      pages: 27,
      size: "1.3 MB",
      file: "assets/pdf/tema2-herramientas-ia.pdf"
    },
    ip: {
      label: "PDF 4",
      title: "Tema 3 · Direcciones IP públicas, privadas y homologadas",
      description: "Conceptos, rangos, diferencias y herramientas de geolocalización de direcciones IP.",
      pages: 8,
      size: "0.5 MB",
      file: "assets/pdf/tema3-direcciones-ip.pdf"
    },
    chrome: {
      label: "PDF 2",
      title: "Tema 3 · Escritorio Remoto de Chrome",
      description: "Qué es, ventajas, requisitos y configuración paso a paso en PC y móvil.",
      pages: 13,
      size: "0.6 MB",
      file: "assets/pdf/tema3-escritorio-remoto-chrome.pdf"
    },
    spacedesk: {
      label: "PDF 3",
      title: "Tema 3 · SpaceDesk",
      description: "Convierte otro dispositivo en monitor secundario: instalación, requisitos y usos.",
      pages: 9,
      size: "0.6 MB",
      file: "assets/pdf/tema3-spacedesk.pdf"
    },
    ecommerce: {
      label: "PDF 1",
      title: "Tema 4 · E-Commerce",
      description: "Modalidades, amenazas informáticas, marketing digital, CRM y ERP.",
      pages: 17,
      size: "1.6 MB",
      file: "assets/pdf/tema4-ecommerce.pdf"
    }
  };

  var VIDEOS = {
    t1a: {
      title: "¿Qué son las TIC y cuáles son sus características?",
      query: "qué son las TIC características tecnologías de la información"
    },
    t1b: {
      title: "Arquitectura de Von Neumann explicada",
      query: "arquitectura de von neumann explicada CPU memoria buses"
    },
    t2a: {
      title: "Tipos de software y sistemas operativos",
      query: "tipos de software sistemas operativos ofimática explicados"
    },
    t2b: {
      title: "Herramientas de IA para estudiantes",
      query: "herramientas de inteligencia artificial para estudiantes"
    },
    t3a: {
      title: "IP pública vs. IP privada",
      query: "diferencia ip pública ip privada explicado"
    },
    t3b: {
      title: "Cómo usar Escritorio Remoto de Chrome",
      query: "cómo usar escritorio remoto de chrome tutorial"
    },
    t3c: {
      title: "SpaceDesk: tu tablet como segundo monitor",
      query: "spacedesk tutorial segundo monitor tablet"
    },
    t4a: {
      title: "Comercio electrónico y sus modalidades",
      query: "qué es el comercio electrónico B2B B2C C2C modalidades"
    },
    t4b: {
      title: "Diferencia entre CRM y ERP",
      query: "diferencia entre CRM y ERP explicado"
    },
    t4c: {
      title: "Amenazas informáticas: phishing, malware y DDoS",
      query: "amenazas informáticas phishing malware ddos explicado"
    }
  };

  function isUrl(value) {
    return /^(https?:)?\/\//i.test(value) ||
      value.indexOf("assets/") === 0 ||
      value.indexOf("./") === 0 ||
      value.indexOf("../") === 0 ||
      /\.pdf($|[?#])/i.test(value);
  }

  function resolvePage(key) {
    var configured = (CONFIG.paginas || {})[key];
    if (configured && String(configured).trim()) return String(configured).trim();
    return DEFAULT_PAGES[key] || "#";
  }

  function resolvePdf(key) {
    var pdf = PDFS[key];
    if (!pdf) return null;

    var configured = (CONFIG.pdfs || {})[key];
    configured = configured ? String(configured).trim() : "";

    if (configured) {
      if (isUrl(configured)) {
        return {
          view: configured,
          download: configured,
          preview: configured,
          local: true
        };
      }

      return {
        view: "https://drive.google.com/file/d/" + configured + "/view",
        download: "https://drive.google.com/uc?export=download&id=" + configured,
        preview: "https://drive.google.com/file/d/" + configured + "/preview",
        local: false
      };
    }

    return {
      view: pdf.file,
      download: pdf.file,
      preview: pdf.file,
      local: true
    };
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderPdf(key) {
    var pdf = PDFS[key];
    var urls = resolvePdf(key);
    if (!pdf || !urls) return "";

    var downloadAttrs = urls.local
      ? ' download'
      : ' target="_blank" rel="noopener"';

    return '' +
      '<article class="pdf-card">' +
        '<div class="pdf-card-top">' +
          '<span class="pdf-badge">' + escapeHtml(pdf.label) + '</span>' +
          '<span class="pdf-meta">' + pdf.pages + ' páginas · ' + escapeHtml(pdf.size) + '</span>' +
        '</div>' +
        '<h4>' + escapeHtml(pdf.title) + '</h4>' +
        '<p>' + escapeHtml(pdf.description) + '</p>' +
        '<div class="pdf-actions">' +
          '<a class="btn btn--sm" href="' + escapeHtml(urls.view) + '" target="_blank" rel="noopener">Abrir PDF</a>' +
          '<a class="btn btn--ghost btn--sm" href="' + escapeHtml(urls.download) + '"' + downloadAttrs + '>Descargar</a>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-preview="' + key + '">Vista previa</button>' +
        '</div>' +
        '<div class="pdf-viewer" data-viewer="' + key + '" hidden></div>' +
      '</article>';
  }

  function renderVideo(key) {
    var video = VIDEOS[key];
    if (!video) return "";

    var configured = (CONFIG.videos || {})[key];
    configured = configured ? String(configured).trim() : "";

    var frame;
    var action;

    if (configured) {
      frame = '<iframe loading="lazy" allowfullscreen title="' +
        escapeHtml(video.title) + '" src="https://www.youtube-nocookie.com/embed/' +
        encodeURIComponent(configured) + '"></iframe>';
      action = '<a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' +
        encodeURIComponent(configured) + '">Ver en YouTube</a>';
    } else {
      frame = '<div class="video-placeholder" aria-hidden="true"><span>Video sugerido</span></div>';
      action = '<a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' +
        encodeURIComponent(video.query) + '">Buscar en YouTube</a>';
    }

    return '' +
      '<article class="video-card">' +
        '<div class="video-frame">' + frame + '</div>' +
        '<div class="video-body">' +
          '<h4>' + escapeHtml(video.title) + '</h4>' +
          action +
        '</div>' +
      '</article>';
  }

  function initNavigation() {
    document.querySelectorAll("[data-page]").forEach(function (link) {
      var key = link.getAttribute("data-page");
      var url = resolvePage(key);
      if (url && url !== "#") link.setAttribute("href", url);
      link.setAttribute("target", "_top");
    });
  }

  function initPdfs() {
    document.querySelectorAll("[data-pdfs]").forEach(function (box) {
      var keys = (box.getAttribute("data-pdfs") || "")
        .split(",")
        .map(function (key) { return key.trim(); })
        .filter(Boolean);

      box.innerHTML = keys.map(renderPdf).join("");
    });

    document.addEventListener("click", function (event) {
      var button = event.target.closest("[data-preview]");
      if (!button) return;

      var key = button.getAttribute("data-preview");
      var card = button.closest(".pdf-card");
      if (!card) return;

      var viewer = card.querySelector("[data-viewer]");
      if (!viewer) return;

      var isOpen = !viewer.hidden;

      if (isOpen) {
        viewer.hidden = true;
        button.textContent = "Vista previa";
        return;
      }

      if (!viewer.getAttribute("data-loaded")) {
        var urls = resolvePdf(key);
        if (!urls) return;

        var source = urls.local ? urls.preview + "#view=FitH" : urls.preview;
        var pdf = PDFS[key];

        viewer.innerHTML = '<iframe loading="lazy" title="Vista previa de ' +
          escapeHtml(pdf.title) + '" src="' + escapeHtml(source) + '"></iframe>';
        viewer.setAttribute("data-loaded", "1");
      }

      viewer.hidden = false;
      button.textContent = "Ocultar vista";
    });
  }

  function initVideos() {
    document.querySelectorAll("[data-vids]").forEach(function (box) {
      var keys = (box.getAttribute("data-vids") || "")
        .split(",")
        .map(function (key) { return key.trim(); })
        .filter(Boolean);

      box.innerHTML = keys.map(renderVideo).join("");
    });
  }

  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (node) {
      node.textContent = new Date().getFullYear();
    });
  }

  function init() {
    initNavigation();
    initPdfs();
    initVideos();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
