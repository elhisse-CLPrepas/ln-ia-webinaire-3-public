const statusNode = document.querySelector("[data-copy-status]");
const copyButtons = document.querySelectorAll("[data-copy-whatsapp]");

const whatsappMessage = `Invitation Webinaire 3 LAB-NUMÉRIQUE-IA

Thème : Produire des Skills IA et des documents éditoriaux augmentés.
Date : Mardi 19 mai 2026 à 20h00 GMT+1.

Au programme :
- concevoir un Skill IA utile et réutilisable ;
- organiser une chaîne VS Code, Codex, Git, GitHub et Calibre ;
- produire une présentation, un guide, une page web et des livrables éditoriaux ;
- publier avec GitHub Pages et améliorer le projet par versions.

Lien public :
https://elhisse-CLPrepas.github.io/ln-ia-webinaire-3-public/

Rejoignez My-Community-IA pour pratiquer, partager vos Skills IA et construire des documents augmentés.`;

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

async function copyWhatsappMessage() {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(whatsappMessage);
    } else {
      fallbackCopy(whatsappMessage);
    }
    if (statusNode) {
      statusNode.textContent = "Message WhatsApp copié.";
    }
  } catch (error) {
    if (statusNode) {
      statusNode.textContent = "Impossible de copier automatiquement. Ouvrez share/whatsapp.txt.";
    }
  }
}

copyButtons.forEach((button) => {
  button.addEventListener("click", copyWhatsappMessage);
});
