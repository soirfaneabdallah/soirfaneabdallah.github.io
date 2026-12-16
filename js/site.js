/* Shared navigation, footer and English/French language switch */
(() => {
  'use strict';

  const translations = {
    "Skip to content":"Aller au contenu",
    "Home":"Accueil","Profile":"Profil","Research":"Recherche","Projects":"Projets",
    "Publications":"Publications","Presentations":"Présentations","Teaching":"Enseignement",
    "Notes":"Notes","Contact":"Contact","Menu":"Menu",
    "ACADEMIC WEBSITE":"SITE ACADÉMIQUE",
    "MSc in Probability, Analysis, Statistics and Applications":"Master en Probabilités, Analyse, Statistique et Applications",
    "University of the Comoros":"Université des Comores",
    "Work in computer vision, with a research focus on continual learning.":"Travaux en vision par ordinateur, avec un axe de recherche consacré à l’apprentissage continu.",
    "Explore my background":"Découvrir mon parcours","View my CV":"Voir mon CV","Research areas":"Axes de recherche",
    "RESEARCH AREAS":"AXES DE RECHERCHE","Computer vision":"Vision par ordinateur",
    "Image classification, deep learning and transfer learning.":"Classification d’images, apprentissage profond et transfert d’apprentissage.",
    "Continual learning":"Apprentissage continu",
    "Studying model stability and plasticity as they encounter sequential data.":"Étude de la stabilité et de la plasticité des modèles confrontés à des données séquentielles.",
    "JEPA architectures":"Architectures JEPA",
    "Interest in predictive latent representations and world models.":"Intérêt pour les représentations latentes prédictives et les modèles du monde.",
    "RESEARCH WORK":"TRAVAUX DE RECHERCHE","From image classification to continual learning":"De la classification d’images à l’apprentissage continu",
    "My master's thesis focuses on classifying household and similar waste in Moroni. My current work explores continual learning in representation-learning architectures.":"Mon mémoire de master porte sur la classification des déchets ménagers et assimilés à Moroni. Mes travaux actuels explorent l’apprentissage continu dans les architectures d’apprentissage de représentations.",
    "View projects":"Voir les projets","MASTER'S THESIS":"MÉMOIRE DE MASTER",
    "Deep learning models for image classification":"Modèles d’apprentissage profond pour la classification d’images",
    "RESEARCH PROPOSAL":"PROJET DE RECHERCHE","PhD research proposal":"Projet de recherche doctorale","Open PDF":"Ouvrir le PDF",
    "Academic background":"Parcours académique","Background in applied mathematics and work in computer vision.":"Formation en mathématiques appliquées et travaux en vision par ordinateur.",
    "PROFILE":"PROFIL","Overview":"Présentation",
    "I hold a Master’s degree in Probability, Analysis, Statistics and Applications from the University of the Comoros, awarded in 2025 with the distinction Très bien (Very Good).":"Je suis titulaire d’un Master en Probabilités, Analyse, Statistique et Applications de l’Université des Comores, obtenu en 2025 avec la mention Très bien.",
    "My research experience has focused primarily on computer vision, particularly image classification using deep learning. I am also developing a research interest in continual learning and JEPA-style predictive representation architectures.":"Mes travaux se sont principalement concentrés sur la vision par ordinateur, en particulier la classification d’images par apprentissage profond. Je développe également un intérêt de recherche pour l’apprentissage continu et les architectures prédictives de représentations de type JEPA.",
    "EDUCATION":"FORMATION","Academic qualifications":"Diplômes et formation","Moroni":"Moroni",
    "Distinction: Très bien (Very Good)":"Mention : Très bien","SKILLS":"COMPÉTENCES","Technical areas":"Domaines techniques",
    "Deep learning":"Apprentissage profond","Image classification":"Classification d’images","Transfer learning":"Transfert d’apprentissage",
    "DOCUMENT":"DOCUMENT","Curriculum vitae":"Curriculum vitæ","View or download my CV in PDF format.":"Consulter ou télécharger mon CV au format PDF.",
    "View CV":"Voir le CV","RESEARCH":"RECHERCHE","Continual learning of representations":"Apprentissage continu des représentations",
    "Exploring the stability, plasticity and evolution of learned representations.":"Étude de la stabilité, de la plasticité et de l’évolution des représentations apprises.",
    "Research direction":"Orientation de recherche",
    "My current research direction is continual learning, with a particular interest in Joint-Embedding Predictive Architectures (JEPA) and latent representation learning. The central question is how a model can integrate new information over time without losing previously acquired knowledge.":"Mon axe de recherche actuel porte sur l’apprentissage continu, avec un intérêt particulier pour les architectures prédictives à plongement conjoint (JEPA) et l’apprentissage de représentations latentes. La question centrale est de comprendre comment un modèle peut intégrer de nouvelles informations au fil du temps sans perdre les connaissances précédemment acquises.",
    "RESEARCH QUESTION":"QUESTION DE RECHERCHE","Stability and plasticity":"Stabilité et plasticité",
    "Stability":"Stabilité","Preserving useful knowledge acquired from previous experiences or tasks.":"Préserver les connaissances utiles acquises lors des expériences ou tâches précédentes.",
    "Plasticity":"Plasticité","Allowing the model to adapt to new data and changes in their distribution.":"Permettre au modèle de s’adapter à de nouvelles données et aux changements de leur distribution.",
    "Methodological directions":"Pistes méthodologiques","Study memory and forgetting mechanisms in learning models.":"Étudier les mécanismes de mémoire et d’oubli dans les modèles d’apprentissage.",
    "Analyse latent representations during sequential learning.":"Analyser les représentations latentes au cours de l’apprentissage séquentiel.",
    "Compare regularization and memory-replay strategies.":"Comparer les stratégies de régularisation et de répétition en mémoire.",
    "Evaluate methods on incremental image-classification tasks.":"Évaluer les méthodes sur des tâches de classification incrémentale d’images.",
    "WORKING DOCUMENT":"DOCUMENT DE TRAVAIL","Research proposal":"Projet de recherche","PDF version of the research proposal.":"Version PDF du projet de recherche","View PDF":"Voir le PDF",
    "Research and experiments":"Recherche et expérimentations","Projects carried out or developed around image analysis and machine learning.":"Projets réalisés ou développés autour de l’analyse d’images et de l’apprentissage automatique.",
    "PROJECTS":"PROJETS","COMPUTER VISION":"VISION PAR ORDINATEUR","Household and similar waste classification in Moroni":"Classification des déchets ménagers et assimilés à Moroni",
    "Master’s thesis work on using deep learning models to classify waste images.":"Travail de mémoire de master portant sur l’utilisation de modèles d’apprentissage profond pour classifier des images de déchets.",
    "Classes":"Classes","Can":"Canette","Organic":"Organique","Plastic":"Plastique","Textile":"Textile","Glass":"Verre",
    "Approach":"Approche","Building a dataset from public sources and local images from Moroni, applying transfer learning, and evaluating on local data.":"Constitution d’un jeu de données à partir de sources publiques et d’images locales de Moroni, application du transfert d’apprentissage et évaluation sur des données locales.",
    "Reported result: 0.8647 accuracy and 0.8608 macro-F1 for the selected model on the local test set.":"Résultats rapportés : précision de 0,8647 et F1 macro de 0,8608 pour le modèle retenu sur le jeu de test local.",
    "View thesis":"Voir le mémoire","COLLABORATIVE PROJECT":"PROJET COLLABORATIF","Fish image and video analysis":"Analyse d’images et de vidéos de poissons",
    "Work on detecting, tracking and classifying fish species in underwater images and videos.":"Travaux sur la détection, le suivi et la classification d’espèces de poissons dans des images et vidéos sous-marines.",
    "28 species studied.":"28 espèces étudiées.","Pipeline using DINOv2, YOLOv8n, BoT-SORT and ONNX.":"Pipeline utilisant DINOv2, YOLOv8n, BoT-SORT et ONNX.",
    "Reported DINOv2 result: 96% accuracy and 0.955 F1 score.":"Résultats rapportés avec DINOv2 : précision de 96 % et score F1 de 0,955.",
    "EXPERIMENTAL WORK":"TRAVAUX EXPÉRIMENTAUX","MCCL — Mixed-Curvature Continual Learning":"MCCL — Apprentissage continu à courbure mixte",
    "An experimental benchmark for incremental image classification and the study of continual-learning strategies.":"Un banc d’essai expérimental pour la classification incrémentale d’images et l’étude de stratégies d’apprentissage continu.",
    "The project explores a JEPA-style encoder, latent representations and memory mechanisms to mitigate forgetting across tasks.":"Le projet explore un encodeur de type JEPA, les représentations latentes et des mécanismes de mémoire afin de limiter l’oubli entre les tâches.",
    "GitHub repository":"Dépôt GitHub","RESEARCH OUTPUT":"PRODUCTION SCIENTIFIQUE",
    "Published article and research documents related to my academic work.":"Article publié et documents de recherche liés à mon parcours académique.",
    "PUBLISHED ARTICLE":"ARTICLE PUBLIÉ","Read article via DOI":"Lire l’article via DOI","DOCUMENTS":"DOCUMENTS",
    "Academic work":"Travaux académiques","Application to household and similar waste classification in Moroni":"Application à la classification des déchets ménagers et assimilés à Moroni",
    "COMMUNICATIONS":"COMMUNICATIONS","Scientific talks and presentations.":"Communications et présentations scientifiques.",
    "CONFERENCE PRESENTATION":"PRÉSENTATION EN CONFÉRENCE",
    "Lightweight Deep Learning and Transfer Learning for Household Waste Classification: A Case Study in Moroni":"Apprentissage profond léger et transfert d’apprentissage pour la classification des déchets ménagers : étude de cas à Moroni",
    "No documented teaching activities":"Aucune activité d’enseignement documentée",
    "This section will be updated if teaching or supervision activities can be presented with verified information.":"Cette section sera mise à jour lorsque des activités d’enseignement ou d’encadrement pourront être présentées avec des informations vérifiées.",
    "Teaching":"Enseignement","Get in touch":"Me contacter",
    "For questions about my work or potential scientific collaborations.":"Pour toute question concernant mes travaux ou une éventuelle collaboration scientifique.",
    "Contact details":"Coordonnées","E-mail":"E-mail","Location":"Localisation",
    "Contact form":"Formulaire de contact","Name":"Nom","Email address":"Adresse e-mail","Subject":"Objet","Message":"Message","Send message":"Envoyer le message",
    "Thank you for your message":"Merci pour votre message",
    "Your message has been submitted through the contact form.":"Votre message a été envoyé via le formulaire de contact.",
    "Thank you for getting in touch. I will review your message and respond as soon as possible.":"Merci de m’avoir contacté. Je prendrai connaissance de votre message et vous répondrai dès que possible.",
    "Back to home":"Retour à l’accueil","Message sent":"Message envoyé",
    "For reflections and notes on machine learning and research.":"Réflexions et notes sur l’apprentissage automatique et la recherche.",
    "Research notes":"Notes de recherche","Reflections and notes on machine learning and research.":"Réflexions et notes sur l’apprentissage automatique et la recherche.",
    "No posts yet":"Aucune publication pour le moment",
    "This section will host research notes and updates when they are ready to be published.":"Cette rubrique accueillera des notes de recherche et des actualités lorsqu’elles seront prêtes à être publiées.",
    "Contact me":"Me contacter","Moroni, Union of the Comoros":"Moroni, Union des Comores"
  };

  const pages = [
    ['index.html', 'Home'], ['about.html', 'Profile'], ['research.html', 'Research'],
    ['projects.html', 'Projects'], ['publications.html', 'Publications'],
    ['presentations.html', 'Presentations'], ['teaching.html', 'Teaching'],
    ['blog.html', 'Notes'], ['contact.html', 'Contact']
  ];
  const currentPage = document.body.dataset.page;
  const header = document.querySelector('#site-header');
  const footer = document.querySelector('#site-footer');
  const storageKey = 'soirfane-site-language';

  function getLanguage() {
    try { return localStorage.getItem(storageKey) || 'en'; }
    catch (_) { return 'en'; }
  }
  function translatePage(language) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const original = node.nodeValue;
      const trimmed = original.trim();
      if (translations[trimmed]) {
        node.nodeValue = original.replace(trimmed, language === 'fr' ? translations[trimmed] : reverse[translations[trimmed]] || trimmed);
      }
    }
    document.documentElement.lang = language;
    const title = document.querySelector('title');
    if (title && language === 'fr') title.textContent = title.textContent.replace('Home','Accueil').replace('Profile','Profil').replace('Research','Recherche').replace('Projects','Projets').replace('Publications','Publications').replace('Presentations','Présentations').replace('Teaching','Enseignement').replace('Notes','Notes').replace('Contact','Contact').replace('Message sent','Message envoyé');
    if (title && language === 'en') title.textContent = title.textContent.replace('Accueil','Home').replace('Profil','Profile').replace('Recherche','Research').replace('Projets','Projects').replace('Enseignement','Teaching').replace('Message envoyé','Message sent');
  }
  const reverse = Object.fromEntries(Object.entries(translations).map(([en,fr]) => [fr,en]));

  function icon(name) {
    if (name === 'menu') return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    if (name === 'close') return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>';
  }

  if (header) {
    header.innerHTML = `
      <header class="site-header"><div class="container header-inner">
        <a class="brand" href="index.html" aria-label="Abdallah Houmadi SOIRFANE — Home">Abdallah Houmadi <span>SOIRFANE</span></a>
        <div class="header-controls">
          <button class="language-button" type="button" aria-label="Switch language">${icon('globe')}<span class="language-code">FR</span></button>
          <button class="menu-button" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open menu">${icon('menu')}</button>
        </div>
        <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
          ${pages.map(([href,label]) => `<a href="${href}" ${currentPage === href.replace('.html','') ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
        </nav>
      </div></header>`;
    const menuButton = header.querySelector('.menu-button');
    const navigation = header.querySelector('.primary-nav');
    const langButton = header.querySelector('.language-button');
    let language = getLanguage();
    const applyLanguage = (lang) => {
      language = lang;
      try { localStorage.setItem(storageKey, lang); } catch (_) {}
      langButton.querySelector('.language-code').textContent = lang === 'en' ? 'FR' : 'EN';
      langButton.setAttribute('aria-label', lang === 'en' ? 'Passer en français' : 'Switch to English');
      navigation.querySelectorAll('a').forEach((a, i) => a.textContent = lang === 'fr' ? translations[pages[i][1]] : pages[i][1]);
      translatePage(lang);
      menuButton.setAttribute('aria-label', lang === 'en' ? 'Open menu' : 'Ouvrir le menu');
    };
    langButton.addEventListener('click', () => applyLanguage(language === 'en' ? 'fr' : 'en'));
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      navigation.classList.toggle('is-open', !open);
      menuButton.innerHTML = icon(open ? 'menu' : 'close');
      menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    });
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        navigation.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.innerHTML = icon('menu');
      }
    });
    applyLanguage(language);
  }

  if (footer) {
    footer.innerHTML = `<footer class="site-footer"><div class="container footer-inner">
      <p>© ${new Date().getFullYear()} Abdallah Houmadi SOIRFANE</p>
      <p><span class="footer-location">Moroni, Union of the Comoros</span> · <a href="mailto:soirfaneabdallahhoumadi863@gmail.com">Contact me</a></p>
    </div></footer>`;
    if (getLanguage() === 'fr') {
      footer.querySelector('.footer-location').textContent = 'Moroni, Union des Comores';
      footer.querySelector('a').textContent = 'Me contacter';
    }
  }
})();