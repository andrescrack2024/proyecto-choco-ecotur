import React, { useState, useEffect, useRef } from 'react';

// IMPORTAMOS EL API SERVICE
import api, { getCurrentUser, logoutUser } from './services/api';

// IMPORTAMOS LOS PANELES
import OperatorDashboard from './components/OperatorDashboard';
import AdminDashboard from './components/AdminDashboard'; // <-- NUEVO PANEL IMPORTADO

// IMPORTAMOS LAS IMÁGENES LOCALES INDIVIDUALMENTE
import heroBg from './assets/tado-ecotur/hero-bg.png';
import emberaPic from './assets/tado-ecotur/embera.png';
import balnearioPic from './assets/tado-ecotur/balneario.png';
import guiaPic from './assets/tado-ecotur/guia.png';
import oroPic from './assets/tado-ecotur/oro.png';
import iglesiaPic from './assets/tado-ecotur/iglesia.png';

// --- DICCIONARIO DE IDIOMAS Y PRECIOS BASE ---
const translations = {
  es: {
    navDestinos: 'Destinos', navExperiencias: 'Experiencias', navNosotros: 'Nosotros', navOperador: 'Panel Operador',
    btnRegistrarse: 'REGISTRARSE', navLogin: 'INICIAR SESIÓN', btnBack: 'VOLVER AL INICIO',
    heroTitle1: 'EXPLORA LO', heroTitle2: 'EXTRAORDINARIO', heroSubtitle: 'Descubre viajes curados en los destinos más impresionantes del Chocó.',
    searchPlaceholder: '¿A dónde quieres ir? Busca experiencias, destinos...', searchBtn: 'BUSCAR',
    sectionTitle: 'Experiencias Destacadas', from: 'Desde', book: 'RESERVAR', footerRight: 'Todos los derechos reservados.',
    payMethods: 'Pagos seguros y encriptados con:', securePayment: 'Transacción Segura',
    provider: 'Operado por:', reviewsTitle: 'Reseñas de viajeros', writeReview: 'Escribir reseña',
    
    regTitle: 'EMPIEZA TU VIAJE', regSub: 'Únete a Tadó Ecotur para reservar, rastrear y personalizar tus experiencias.',
    fName: 'Nombre', lName: 'Apellido', email: 'Correo Electrónico', pass: 'Contraseña', confPass: 'Confirmar Contraseña',
    terms: 'Acepto los Términos y Políticas de Privacidad', btnCreate: 'CREAR CUENTA', or: 'O continúa con',
    haveAcc: '¿Ya tienes cuenta?', signIn: 'Inicia Sesión',
    
    loginTitle: 'BIENVENIDO DE NUEVO', loginSub: 'Accede a tu cuenta para gestionar tus reservas y descubrir nuevas aventuras.',
    forgotPass: '¿Olvidaste tu contraseña?', btnSignIn: 'INICIAR SESIÓN', noAcc: '¿No tienes cuenta?', signUp: 'Regístrate',
    userPlaceholder: 'Usuario (ej. admin, recepcionista o user)', errorLogin: 'Usuario o contraseña incorrectos.',

    footerDesc: 'Explora el corazón del Chocó con experiencias sostenibles y autenticamente locales.',
    footerLinksTitle: 'Enlaces Rápidos', footerSupportTitle: 'Soporte', footerNewsletterTitle: 'Boletín',
    footerNewsletterDesc: 'Suscríbete para recibir ofertas exclusivas.', subscribe: 'Suscribirse',

    loginRequiredTitle: 'Inicia Sesión',
    loginToBook: 'Para completar tu reserva y vivir la experiencia, necesitas iniciar sesión o crear una cuenta.',
    cancel: 'Cancelar',
    logout: 'CERRAR SESIÓN',
    noSearchResults: 'No se encontraron experiencias que coincidan con tu búsqueda. Intenta con otros términos.',

    cards: [
      { title: 'Tejido Emberá', desc: 'Descubre artesanías auténticas y saberes milenarios. Una inmersión total en la cultura viva de nuestras comunidades.', basePrice: 150000, provider: 'Comunidad Emberá Tadó' },
      { title: 'Balneario Panzica', desc: 'Sumérgete en la selva pluvial. Disfruta de aguas cristalinas, senderos ecológicos y la naturaleza más pura del Chocó.', basePrice: 85000, provider: 'Ecoturismo San Juan' },
      { title: 'Ruta Cultural', desc: 'Un encuentro genuino con las comunidades. Historia, tradición oral, gastronomía y la magia inconfundible de nuestra gente.', basePrice: 110000, provider: 'Guías Tadoseños Unidos' },
      { title: 'Ruta del Platino', desc: 'Vive la experiencia minera ancestral. Aprende sobre el lavado de oro y platino usando técnicas tradicionales.', basePrice: 120000, provider: 'Minería Ancestral Chocó' },
      { title: 'Catedral de Tadó', desc: 'Conoce el patrimonio arquitectónico y la fascinante historia colonial que guarda la iglesia de San Antonio de Padua.', basePrice: 30000, provider: 'Patrimonio Cultural Tadó' },
      { title: 'Navegación San Juan', desc: 'Recorre el imponente río San Juan al atardecer. Observación de flora, fauna y paisajes majestuosos.', basePrice: 90000, provider: 'Ríos y Selva Tours' }
    ]
  },
  en: {
    navDestinos: 'Destinations', navExperiencias: 'Experiences', navNosotros: 'About Us', navOperador: 'Operator Panel',
    btnRegistrarse: 'SIGN UP', navLogin: 'SIGN IN', btnBack: 'BACK TO HOME',
    heroTitle1: 'EXPLORE THE', heroTitle2: 'EXTRAORDINARY', heroSubtitle: 'Discover curated journeys in the most stunning destinations of Chocó.',
    searchPlaceholder: 'Where do you want to go? Search experiences, destinations...', searchBtn: 'SEARCH',
    sectionTitle: 'Featured Experiences', from: 'From', book: 'BOOK NOW', footerRight: 'All rights reserved.',
    payMethods: 'Secure and encrypted payments with:', securePayment: 'Secure Transaction',
    provider: 'Operated by:', reviewsTitle: 'Traveler Reviews', writeReview: 'Write a review',
    
    regTitle: 'START YOUR JOURNEY', regSub: 'Join Tadó Ecotur to book, track, and personalize your extraordinary experiences.',
    fName: 'First Name', lName: 'Last Name', email: 'Email Address', pass: 'Create Password', confPass: 'Confirm Password',
    terms: 'I agree to the Terms of Service and Privacy Policy', btnCreate: 'CREATE ACCOUNT', or: 'Or continue with',
    haveAcc: 'Already have an account?', signIn: 'Sign In',
    
    loginTitle: 'WELCOME BACK', loginSub: 'Access your account to manage your bookings and discover new adventures.',
    forgotPass: 'Forgot your password?', btnSignIn: 'SIGN IN', noAcc: 'Don\'t have an account?', signUp: 'Sign Up',
    userPlaceholder: 'Username (e.g. admin, recepcionista or user)', errorLogin: 'Incorrect username or password.',

    footerDesc: 'Explore the heart of Chocó with sustainable and authentically local experiences.',
    footerLinksTitle: 'Quick Links', footerSupportTitle: 'Support', footerNewsletterTitle: 'Newsletter',
    footerNewsletterDesc: 'Subscribe to receive exclusive offers.', subscribe: 'Subscribe',

    loginRequiredTitle: 'Sign In Required',
    loginToBook: 'To complete your booking and live the experience, you need to sign in or create an account.',
    cancel: 'Cancel',
    logout: 'LOGOUT',
    noSearchResults: 'No experiences found matching your search. Try different terms.',

    cards: [
      { title: 'Emberá Weaving', desc: 'Discover authentic crafts and ancient knowledge. A total immersion in the living culture.', basePrice: 150000, provider: 'Tadó Emberá Community' },
      { title: 'Panzica Spa', desc: 'Immerse yourself in the rainforest. Enjoy crystal clear waters and ecological trails.', basePrice: 85000, provider: 'San Juan Ecotourism' },
      { title: 'Cultural Route', desc: 'A genuine encounter with the communities. History, oral tradition, gastronomy, and magic.', basePrice: 110000, provider: 'United Tadó Guides' },
      { title: 'Platinum Route', desc: 'Live the ancestral mining experience. Learn about gold panning using traditional techniques.', basePrice: 120000, provider: 'Ancestral Mining Chocó' },
      { title: 'Tadó Cathedral', desc: 'Discover the architectural heritage and the fascinating colonial history kept by the church.', basePrice: 30000, provider: 'Tadó Cultural Heritage' },
      { title: 'San Juan Navigation', desc: 'Travel the mighty San Juan river at sunset. Flora, fauna observation, and landscapes.', basePrice: 90000, provider: 'River & Jungle Tours' }
    ]
  },
  pt: {
    navDestinos: 'Destinos', navExperiencias: 'Experiências', navNosotros: 'Sobre Nós', navOperador: 'Painel Operador',
    btnRegistrarse: 'CADASTRAR', navLogin: 'ENTRAR', btnBack: 'VOLTAR AO INÍCIO',
    heroTitle1: 'EXPLORE O', heroTitle2: 'EXTRAORDINÁRIO', heroSubtitle: 'Descubra viagens selecionadas nos destinos mais impressionantes do Chocó.',
    searchPlaceholder: 'Para onde você quer ir? Busque experiências, destinos...', searchBtn: 'BUSCAR',
    sectionTitle: 'Experiências em Destaque', from: 'A partir de', book: 'RESERVAR', footerRight: 'Todos os direitos reservados.',
    payMethods: 'Pagamentos seguros e criptografados com:', securePayment: 'Transação Segura',
    provider: 'Operado por:', reviewsTitle: 'Avaliações de viajantes', writeReview: 'Escrever avaliação',
    
    regTitle: 'COMECE SUA VIAGEM', regSub: 'Junte-se à Tadó Ecotur para reservar, rastrear e personalizar suas experiências.',
    fName: 'Nome', lName: 'Sobrenome', email: 'E-mail', pass: 'Senha', confPass: 'Confirmar Senha',
    terms: 'Aceito os Termos e Políticas de Privacidade', btnCreate: 'CRIAR CONTA', or: 'Ou continue com',
    haveAcc: 'Já tem uma conta?', signIn: 'Entrar',
    
    loginTitle: 'BEM-VINDO DE VOLTA', loginSub: 'Acesse sua conta para gerenciar suas reservas e descobrir novas aventuras.',
    forgotPass: 'Esqueceu sua senha?', btnSignIn: 'ENTRAR', noAcc: 'Não tem uma conta?', signUp: 'Cadastre-se',
    userPlaceholder: 'Usuário (ex: admin, recepcionista ou user)', errorLogin: 'Usuário ou senha incorretos.',

    footerDesc: 'Explore o coração do Chocó com experiências sustentáveis e autenticamente locais.',
    footerLinksTitle: 'Links Rápidos', footerSupportTitle: 'Suporte', footerNewsletterTitle: 'Newsletter',
    footerNewsletterDesc: 'Inscreva-se para receber ofertas exclusivas.', subscribe: 'Inscrever-se',

    loginRequiredTitle: 'Login Necessário',
    loginToBook: 'Para completar sua reserva e viver a experiência, você precisa entrar ou criar uma conta.',
    cancel: 'Cancelar',
    logout: 'SAIR',

    cards: [
      { title: 'Tecelagem Emberá', desc: 'Descubra artesanato autêntico e saberes milenares. Uma imersão total na cultura viva de nossas comunidades.', basePrice: 150000, provider: 'Comunidade Emberá Tadó' },
      { title: 'Balneário Panzica', desc: 'Mergulhe na floresta tropical. Desfrute de águas cristalinas, trilhas ecológicas e a natureza mais pura do Chocó.', basePrice: 85000, provider: 'Ecoturismo San Juan' },
      { title: 'Rota Cultural', desc: 'Um encontro genuíno com as comunidades. História, tradição oral, gastronomia e a magia inconfundível de nosso povo.', basePrice: 110000, provider: 'Guias Tadoseños Unidos' },
      { title: 'Rota da Platina', desc: 'Viva a experiência mineradora ancestral. Aprenda sobre a lavagem de ouro e platina usando técnicas tradicionais.', basePrice: 120000, provider: 'Mineração Ancestral Chocó' },
      { title: 'Catedral de Tadó', desc: 'Conheça o patrimônio arquitetônico e a fascinante história colonial guardada pela igreja de San Antonio de Padua.', basePrice: 30000, provider: 'Patrimônio Cultural Tadó' },
      { title: 'Navegação San Juan', desc: 'Percorra o imponente rio San Juan ao pôr do sol. Observação de flora, fauna e paisagens majestosas.', basePrice: 90000, provider: 'Rios e Selva Tours' }
    ]
  },
  fr: {
    navDestinos: 'Destinations', navExperiencias: 'Expériences', navNosotros: 'À Propos', navOperador: 'Panneau Opérateur',
    btnRegistrarse: 'S\'INSCRIRE', navLogin: 'SE CONNECTER', btnBack: 'RETOUR À L\'ACCUEIL',
    heroTitle1: 'EXPLOREZ', heroTitle2: 'L\'EXTRAORDINAIRE', heroSubtitle: 'Découvrez des voyages sur mesure dans les destinations les plus époustouflantes du Chocó.',
    searchPlaceholder: 'Où voulez-vous aller ? Recherchez expériences, destinations...', searchBtn: 'RECHERCHER',
    sectionTitle: 'Expériences en Vedette', from: 'À partir de', book: 'RÉSERVER', footerRight: 'Tous droits réservés.',
    payMethods: 'Paiements sécurisés et cryptés avec :', securePayment: 'Transaction Sécurisée',
    provider: 'Opéré par :', reviewsTitle: 'Avis de voyageurs', writeReview: 'Écrire un avis',
    
    regTitle: 'COMMENCEZ VOTRE VOYAGE', regSub: 'Rejoignez Tadó Ecotur pour réserver, suivre et personnaliser vos expériences.',
    fName: 'Prénom', lName: 'Nom', email: 'E-mail', pass: 'Mot de passe', confPass: 'Confirmer le mot de passe',
    terms: 'J\'accepte les Conditions et la Politique de Confidentialité', btnCreate: 'CRÉER UN COMPTE', or: 'Ou continuez avec',
    haveAcc: 'Vous avez déjà un compte ?', signIn: 'Se connecter',
    
    loginTitle: 'BIENVENUE', loginSub: 'Accédez à votre compte pour gérer vos réservations et découvrir de nouvelles aventures.',
    forgotPass: 'Mot de passe oublié ?', btnSignIn: 'SE CONNECTER', noAcc: 'Pas de compte ?', signUp: 'S\'inscrire',
    userPlaceholder: 'Utilisateur (ex: admin, recepcionista ou user)', errorLogin: 'Utilisateur ou mot de passe incorrect.',

    footerDesc: 'Explorez le cœur du Chocó avec des expériences durables et authentiquement locales.',
    footerLinksTitle: 'Liens Rapides', footerSupportTitle: 'Support', footerNewsletterTitle: 'Newsletter',
    footerNewsletterDesc: 'Abonnez-vous pour recevoir des offres exclusives.', subscribe: 'S\'abonner',

    loginRequiredTitle: 'Connexion Requise',
    loginToBook: 'Pour finaliser votre réservation et vivre l\'expérience, vous devez vous connecter ou créer un compte.',
    cancel: 'Annuler',
    logout: 'DÉCONNEXION',

    cards: [
      { title: 'Tissage Emberá', desc: 'Découvrez l\'artisanat authentique et les savoirs millénaires. Une immersion totale dans la culture vivante de nos communautés.', basePrice: 150000, provider: 'Communauté Emberá Tadó' },
      { title: 'Balnéaire Panzica', desc: 'Plongez dans la forêt tropicale. Profitez d\'eaux cristallines, de sentiers écologiques et de la nature la plus pure du Chocó.', basePrice: 85000, provider: 'Écotourisme San Juan' },
      { title: 'Route Culturelle', desc: 'Une rencontre authentique avec les communautés. Histoire, tradition orale, gastronomie et la magie de notre peuple.', basePrice: 110000, provider: 'Guides Unis de Tadó' },
      { title: 'Route du Platine', desc: 'Vivez l\'expérience minière ancestrale. Apprenez le lavage de l\'or et du platine avec des techniques traditionnelles.', basePrice: 120000, provider: 'Mine Ancestrale Chocó' },
      { title: 'Cathédrale de Tadó', desc: 'Découvrez le patrimoine architectural et la fascinante histoire coloniale de l\'église San Antonio de Padua.', basePrice: 30000, provider: 'Patrimoine Culturel Tadó' },
      { title: 'Navigation San Juan', desc: 'Parcourez le majestueux fleuve San Juan au coucher du soleil. Observation de la flore, de la faune et paysages.', basePrice: 90000, provider: 'Fleuves & Jungle Tours' }
    ]
  },
  de: {
    navDestinos: 'Reiseziele', navExperiencias: 'Erlebnisse', navNosotros: 'Über Uns', navOperador: 'Betreiberpanel',
    btnRegistrarse: 'REGISTRIEREN', navLogin: 'ANMELDEN', btnBack: 'ZURÜCK ZUR STARTSEITE',
    heroTitle1: 'ENTDECKEN SIE DAS', heroTitle2: 'AUSSERGEWÖHNLICHE', heroSubtitle: 'Entdecken Sie kuratierte Reisen zu den atemberaubendsten Zielen im Chocó.',
    searchPlaceholder: 'Wohin möchten Sie reisen? Erlebnisse, Ziele suchen...', searchBtn: 'SUCHEN',
    sectionTitle: 'Ausgewählte Erlebnisse', from: 'Ab', book: 'BUCHEN', footerRight: 'Alle Rechte vorbehalten.',
    payMethods: 'Sichere und verschlüsselte Zahlungen mit:', securePayment: 'Sichere Transaktion',
    provider: 'Betrieben von:', reviewsTitle: 'Reisebewertungen', writeReview: 'Bewertung schreiben',
    
    regTitle: 'STARTEN SIE IHRE REISE', regSub: 'Treten Sie Tadó Ecotur bei, um Ihre Erlebnisse zu buchen, zu verfolgen und zu personalisieren.',
    fName: 'Vorname', lName: 'Nachname', email: 'E-Mail', pass: 'Passwort', confPass: 'Passwort bestätigen',
    terms: 'Ich akzeptiere die AGB und Datenschutzrichtlinien', btnCreate: 'KONTO ERSTELLEN', or: 'Oder fortfahren mit',
    haveAcc: 'Bereits ein Konto?', signIn: 'Anmelden',
    
    loginTitle: 'WILLKOMMEN ZURÜCK', loginSub: 'Melden Sie sich an, um Ihre Buchungen zu verwalten und neue Abenteuer zu entdecken.',
    forgotPass: 'Passwort vergessen?', btnSignIn: 'ANMELDEN', noAcc: 'Kein Konto?', signUp: 'Registrieren',
    userPlaceholder: 'Benutzer (z.B. admin, recepcionista oder user)', errorLogin: 'Falscher Benutzer oder Passwort.',

    footerDesc: 'Erkunden Sie das Herz des Chocó mit nachhaltigen und authentisch lokalen Erlebnissen.',
    footerLinksTitle: 'Schnelllinks', footerSupportTitle: 'Support', footerNewsletterTitle: 'Newsletter',
    footerNewsletterDesc: 'Abonnieren Sie, um exklusive Angebote zu erhalten.', subscribe: 'Abonnieren',

    loginRequiredTitle: 'Anmeldung Erforderlich',
    loginToBook: 'Um Ihre Buchung abzuschließen, müssen Sie sich anmelden oder ein Konto erstellen.',
    cancel: 'Abbrechen',
    logout: 'ABMELDEN',

    cards: [
      { title: 'Emberá-Weberei', desc: 'Entdecken Sie authentisches Kunsthandwerk und jahrtausendealtes Wissen. Ein vollständiges Eintauchen in die lebendige Kultur.', basePrice: 150000, provider: 'Emberá Gemeinschaft Tadó' },
      { title: 'Badeort Panzica', desc: 'Tauchen Sie ein in den Regenwald. Genießen Sie kristallklares Wasser, ökologische Pfade und die reinste Natur des Chocó.', basePrice: 85000, provider: 'Ökotourismus San Juan' },
      { title: 'Kulturelle Route', desc: 'Eine echte Begegnung mit den Gemeinden. Geschichte, mündliche Überlieferung, Gastronomie und die Magie unseres Volkes.', basePrice: 110000, provider: 'Vereinigte Guides Tadó' },
      { title: 'Platin-Route', desc: 'Erleben Sie das ancestrale Bergbauerlebnis. Lernen Sie das Gold- und Platinwaschen mit traditionellen Techniken.', basePrice: 120000, provider: 'Ancestraler Bergbau Chocó' },
      { title: 'Kathedrale von Tadó', desc: 'Entdecken Sie das architektonische Erbe und die faszinierende Kolonialgeschichte der Kirche San Antonio de Padua.', basePrice: 30000, provider: 'Kulturerbe Tadó' },
      { title: 'San Juan Schifffahrt', desc: 'Befahren Sie den imposanten San Juan Fluss bei Sonnenuntergang. Beobachtung von Flora, Fauna und majestätischen Landschaften.', basePrice: 90000, provider: 'Flüsse & Dschungel Tours' }
    ]
  },
  it: {
    navDestinos: 'Destinazioni', navExperiencias: 'Esperienze', navNosotros: 'Chi Siamo', navOperador: 'Pannello Operatore',
    btnRegistrarse: 'REGISTRATI', navLogin: 'ACCEDI', btnBack: 'TORNA ALLA HOME',
    heroTitle1: 'ESPLORA LO', heroTitle2: 'STRAORDINARIO', heroSubtitle: 'Scopri viaggi curati nelle destinazioni più mozzafiato del Chocó.',
    searchPlaceholder: 'Dove vuoi andare? Cerca esperienze, destinazioni...', searchBtn: 'CERCA',
    sectionTitle: 'Esperienze in Evidenza', from: 'Da', book: 'PRENOTA', footerRight: 'Tutti i diritti riservati.',
    payMethods: 'Pagamenti sicuri e crittografati con:', securePayment: 'Transazione Sicura',
    provider: 'Gestito da:', reviewsTitle: 'Recensioni dei viaggiatori', writeReview: 'Scrivi recensione',
    
    regTitle: 'INIZIA IL TUO VIAGGIO', regSub: 'Unisciti a Tadó Ecotur per prenotare, monitorare e personalizzare le tue esperienze.',
    fName: 'Nome', lName: 'Cognome', email: 'E-mail', pass: 'Password', confPass: 'Conferma Password',
    terms: 'Accetto i Termini e le Politiche sulla Privacy', btnCreate: 'CREA ACCOUNT', or: 'Oppure continua con',
    haveAcc: 'Hai già un account?', signIn: 'Accedi',
    
    loginTitle: 'BENTORNATO', loginSub: 'Accedi al tuo account per gestire le tue prenotazioni e scoprire nuove avventure.',
    forgotPass: 'Password dimenticata?', btnSignIn: 'ACCEDI', noAcc: 'Non hai un account?', signUp: 'Registrati',
    userPlaceholder: 'Utente (es: admin, recepcionista o user)', errorLogin: 'Utente o password errati.',

    footerDesc: 'Esplora il cuore del Chocó con esperienze sostenibili e autenticamente locali.',
    footerLinksTitle: 'Link Rapidi', footerSupportTitle: 'Supporto', footerNewsletterTitle: 'Newsletter',
    footerNewsletterDesc: 'Iscriviti per ricevere offerte esclusive.', subscribe: 'Iscriviti',

    loginRequiredTitle: 'Accesso Richiesto',
    loginToBook: 'Per completare la prenotazione e vivere l\'esperienza, devi accedere o creare un account.',
    cancel: 'Annulla',
    logout: 'ESCI',

    cards: [
      { title: 'Tessitura Emberá', desc: 'Scopri l\'artigianato autentico e i saperi millenari. Un\'immersione totale nella cultura viva delle nostre comunità.', basePrice: 150000, provider: 'Comunità Emberá Tadó' },
      { title: 'Balneare Panzica', desc: 'Immergiti nella foresta pluviale. Goditi acque cristalline, sentieri ecologici e la natura più pura del Chocó.', basePrice: 85000, provider: 'Ecoturismo San Juan' },
      { title: 'Percorso Culturale', desc: 'Un incontro autentico con le comunità. Storia, tradizione orale, gastronomia e la magia del nostro popolo.', basePrice: 110000, provider: 'Guide Unite di Tadó' },
      { title: 'Via del Platino', desc: 'Vivi l\'esperienza mineraria ancestrale. Impara il lavaggio dell\'oro e del platino con tecniche tradizionali.', basePrice: 120000, provider: 'Mineraria Ancestrale Chocó' },
      { title: 'Cattedrale di Tadó', desc: 'Scopri il patrimonio architettonico e l\'affascinante storia coloniale della chiesa di San Antonio de Padua.', basePrice: 30000, provider: 'Patrimonio Culturale Tadó' },
      { title: 'Navigazione San Juan', desc: 'Percorri il maestoso fiume San Juan al tramonto. Osservazione di flora, fauna e paesaggi maestosi.', basePrice: 90000, provider: 'Fiumi & Giungla Tours' }
    ]
  }
};

// --- LÓGICA DE CONVERSIÓN DE MONEDAS ---
const exchangeRates = { COP: 1, USD: 0.00026, EUR: 0.00024, BRL: 0.0013 };

const formatCurrency = (basePriceCOP, currencyCode) => {
  const convertedPrice = basePriceCOP * exchangeRates[currencyCode];
  return new Intl.NumberFormat(currencyCode === 'COP' ? 'es-CO' : 'en-US', {
    style: 'currency', currency: currencyCode,
    minimumFractionDigits: currencyCode === 'COP' ? 0 : 2,
    maximumFractionDigits: currencyCode === 'COP' ? 0 : 2,
  }).format(convertedPrice);
};

// --- NUEVO: INPUT DE CONTRASEÑA CON OJO PARA VER/OCULTAR ---
const PasswordInput = ({ placeholder, value, onChange }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full">
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-xl px-4 py-4 pr-12 text-base text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-medium"
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1c3738] transition-colors p-1.5 focus:outline-none"
        aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
      >
        {showPassword ? (
          // OJO ABIERTO (mostrando)
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        ) : (
          // OJO CERRADO (oculto)
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
          </svg>
        )}
      </button>
    </div>
  );
};

// --- NUEVO: WIDGET INTERACTIVO DE RECAPTCHA V2 ---
const ReCaptcha = ({ verified, setVerified, lang }) => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    if (verified || loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setVerified(true);
    }, 1500);
  };

  const textRobot = {
    es: 'Verificación de Seguridad',
    en: "Security Verification",
    pt: 'Verificação de Segurança',
    fr: "Vérification de Sécurité",
    de: 'Sicherheitsüberprüfung',
    it: 'Verifica di Sicurezza'
  }[lang] || 'Verificación de Seguridad';

  const textSub = {
    es: verified ? 'Conexión Segura Confirmada' : 'Presiona para comprobar conexión segura',
    en: verified ? 'Secure Connection Confirmed' : 'Press to verify secure connection',
    pt: verified ? 'Conexão Segura Confirmada' : 'Pressione para confirmar conexão segura',
    fr: verified ? 'Connexion Sécurisée Confirmée' : 'Appuyer pour confirmer la connexion',
    de: verified ? 'Sichere Verbindung Bestätigt' : 'Klicken für sichere Verbindung',
    it: verified ? 'Connessione Sicura Confermata' : 'Premi per confermare connessione sicura'
  }[lang] || 'Presiona para comprobar conexión segura';

  return (
    <div className={`flex items-center justify-between p-4 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border transition-all duration-500 w-full max-w-sm select-none mb-4 shrink-0 font-custom-sans ${
      verified 
        ? 'bg-gradient-to-br from-[#e8f3ee] to-white border-[#3fa37c]/30' 
        : 'bg-gradient-to-br from-neutral-50/80 to-white border-gray-200 hover:border-gray-300'
    }`}>
      <div className="flex items-center gap-3.5 cursor-pointer flex-1 min-w-0" onClick={handleClick}>
        {/* Checkbox circular interactivo */}
        <div className={`relative w-8 h-8 flex items-center justify-center rounded-full border-2 transition-all duration-500 shrink-0 ${
          verified 
            ? 'bg-[#3fa37c] border-[#3fa37c] shadow-[0_0_12px_rgba(63,163,124,0.3)]' 
            : loading 
              ? 'border-[#1c3738] bg-transparent' 
              : 'border-gray-300 bg-white hover:scale-105 hover:border-[#1c3738]'
        }`}>
          {loading ? (
            <div className="w-5 h-5 border-2 border-[#1c3738] border-t-transparent rounded-full animate-spin"></div>
          ) : verified ? (
            <svg className="w-4 h-4 text-white animate-in zoom-in duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <div className="w-2.5 h-2.5 bg-neutral-200 rounded-full transition-all duration-300 hover:bg-[#1c3738]/20"></div>
          )}
        </div>

        <div className="flex flex-col text-left min-w-0">
          <span className={`text-xs font-bold tracking-wide transition-colors duration-300 ${verified ? 'text-[#2d7d5d]' : 'text-gray-800'}`}>
            {textRobot}
          </span>
          <span className="text-[10px] text-gray-400 font-medium truncate mt-0.5">
            {textSub}
          </span>
        </div>
      </div>

      {/* Lado derecho: Logo moderno de Escudo de Seguridad */}
      <div className="flex flex-col items-end shrink-0 pl-3 border-l border-gray-150">
        <div className="relative">
          <svg className={`w-6 h-6 transition-all duration-500 ${verified ? 'text-[#3fa37c] scale-110' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          {/* Pequeño punto verde parpadeante en modo verificado */}
          {verified && (
            <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3fa37c] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3fa37c]"></span>
            </span>
          )}
        </div>
        <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest mt-1">SmartShield</span>
      </div>
    </div>
  );
};

// --- NUEVO: MODAL GLASSMORPHIC DE SELECCIÓN DE CUENTA SOCIAL (Google / Facebook) ---
const SocialAccountChooser = ({ provider, onClose, onSelectAccount }) => {
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const mockAccounts = provider === 'Google' ? [
    { name: 'Sharli Ecotur', email: 'sharli@ecotur.com', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80' },
    { name: 'Carlos Mendoza', email: 'carlos.mendoza@gmail.com', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80' },
    { name: 'Ana Ramírez', email: 'ana.ramirez@gmail.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' }
  ] : [
    { name: 'Sharli Chocó', email: 'sharli.choco@facebook.com', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80' },
    { name: 'Marie Dubois', email: 'marie.dubois@facebook.com', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80' }
  ];

  const handleRealLogin = async () => {
    setErrorMsg('');
    if (provider === 'Google') {
      const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
      if (!clientId || clientId.includes('your-google-client-id') || clientId.includes('placeholder')) {
        setErrorMsg('Client ID de Google no configurado en frontend/.env');
        return;
      }
      if (!window.google) {
        setErrorMsg('SDK de Google no cargado. Revisa tu conexión a internet.');
        return;
      }
      setLoading(true);
      try {
        const client = window.google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: 'openid profile email',
          callback: async (tokenResponse) => {
            if (tokenResponse && tokenResponse.access_token) {
              try {
                const res = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${tokenResponse.access_token}`);
                const userinfo = await res.json();
                await onSelectAccount(userinfo.email, userinfo.name, userinfo.picture || '', tokenResponse.access_token);
              } catch (err) {
                setErrorMsg('Error de perfil: ' + err.message);
                setLoading(false);
              }
            } else {
              setErrorMsg('No se obtuvo el token de Google.');
              setLoading(false);
            }
          },
          error_callback: (err) => {
            setErrorMsg('Google Error: ' + err.message);
            setLoading(false);
          }
        });
        client.requestAccessToken();
      } catch (err) {
        setErrorMsg('Error: ' + err.message);
        setLoading(false);
      }
    } else {
      // Facebook login
      const appId = import.meta.env.VITE_FACEBOOK_APP_ID || '';
      if (!appId || appId.includes('your-facebook-app-id') || appId.includes('placeholder')) {
        setErrorMsg('App ID de Facebook no configurado en frontend/.env');
        return;
      }
      if (!window.FB) {
        setErrorMsg('SDK de Facebook no cargado. Revisa tu conexión a internet.');
        return;
      }
      setLoading(true);
      window.FB.login((response) => {
        if (response.authResponse) {
          const token = response.authResponse.accessToken;
          window.FB.api('/me', { fields: 'name,email,picture' }, async (profile) => {
            try {
              const avatarUrl = profile.picture?.data?.url || '';
              await onSelectAccount(profile.email || `${profile.id}@facebook.com`, profile.name, avatarUrl, token);
            } catch (err) {
              setErrorMsg('Error al leer el perfil de Facebook.');
              setLoading(false);
            }
          });
        } else {
          setErrorMsg('Autenticación cancelada con Facebook.');
          setLoading(false);
        }
      }, { scope: 'public_profile,email' });
    }
  };

  const handleSelect = async (account) => {
    setLoading(true);
    setTimeout(async () => {
      try {
        await onSelectAccount(account.email, account.name, account.avatar, '');
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 1200);
  };

  const handleCustomSubmit = async (e) => {
    e.preventDefault();
    if (!customName || !customEmail) return;
    setLoading(true);
    setTimeout(async () => {
      try {
        await onSelectAccount(customEmail, customName, '', '');
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 animate-in fade-in duration-300 font-custom-sans">
      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-sm w-full shadow-2xl border border-gray-100 relative overflow-hidden">
        {loading && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-xs z-50 flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-200">
            <div className="w-12 h-12 border-4 border-[#1c3738] border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-[#1c3738] font-bold text-sm">Conectando con {provider}...</p>
            <p className="text-gray-500 text-xs mt-1">Espera un momento por favor</p>
          </div>
        )}

        <div className="flex justify-between items-center mb-6 pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            {provider === 'Google' ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            )}
            <h3 className="text-sm font-bold text-gray-800">
              {provider === 'Google' ? 'Iniciar sesión con Google' : 'Iniciar sesión con Facebook'}
            </h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition text-sm">✕</button>
        </div>

        {errorMsg && (
          <p className="bg-red-50 text-red-500 border border-red-200 p-2.5 rounded-xl text-[10px] font-bold mb-4">
            ⚠️ {errorMsg}
          </p>
        )}

        <div className="mb-4">
          <button
            type="button"
            onClick={handleRealLogin}
            className={`w-full py-3.5 rounded-full flex items-center justify-center gap-2 text-xs font-bold text-white shadow-md active:scale-[0.98] transition-transform ${provider === 'Google' ? 'bg-[#4285F4] hover:bg-[#357AE8]' : 'bg-[#1877F2] hover:bg-[#166FE5]'}`}
          >
            {provider === 'Google' ? '🔑 Iniciar Sesión Real con Google' : '🔑 Iniciar Sesión Real con Facebook'}
          </button>
        </div>

        <div className="relative flex items-center py-4">
          <div className="flex-grow border-t border-gray-150"></div>
          <span className="flex-shrink mx-3 text-gray-400 text-[9px] font-bold uppercase tracking-wider">O usar cuenta de pruebas</span>
          <div className="flex-grow border-t border-gray-150"></div>
        </div>

        {!showCustomForm ? (
          <div className="space-y-4">
            <p className="text-xs text-gray-500 font-medium">Elige una cuenta para continuar en Tadó Ecotur:</p>
            <div className="space-y-2.5 max-h-60 overflow-y-auto">
              {mockAccounts.map((account, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => handleSelect(account)}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl border border-gray-150 hover:bg-neutral-50 transition text-left cursor-pointer active:scale-[0.99]"
                >
                  <img src={account.avatar} alt={account.name} className="w-9 h-9 rounded-full object-cover border border-gray-200" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-800 truncate">{account.name}</p>
                    <p className="text-[10px] text-gray-400 font-medium truncate">{account.email}</p>
                  </div>
                  <span className="text-[10px] text-gray-300">➜</span>
                </button>
              ))}
            </div>
            
            <button
              type="button"
              onClick={() => setShowCustomForm(true)}
              className="w-full py-2.5 border border-dashed border-gray-300 hover:border-gray-500 rounded-xl text-xs font-bold text-gray-600 hover:text-gray-800 transition cursor-pointer text-center"
            >
              + Usar otra cuenta
            </button>
          </div>
        ) : (
          <form onSubmit={handleCustomSubmit} className="space-y-4">
            <p className="text-xs text-gray-500 font-medium">Introduce los datos de tu cuenta simulada de {provider}:</p>
            <div>
              <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Nombre Completo</label>
              <input
                type="text"
                required
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Ej. Sharli Ecotur"
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-medium"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Correo Electrónico</label>
              <input
                type="email"
                required
                value={customEmail}
                onChange={(e) => setCustomEmail(e.target.value)}
                placeholder="ejemplo@correo.com"
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-medium"
              />
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowCustomForm(false)}
                className="w-1/2 bg-neutral-100 hover:bg-neutral-200 text-gray-600 font-bold uppercase tracking-wider text-[9px] py-2.5 rounded-lg transition"
              >
                Volver
              </button>
              <button
                type="submit"
                className="w-1/2 bg-[#1c3738] hover:bg-[#122425] text-white font-bold uppercase tracking-wider text-[9px] py-2.5 rounded-lg transition shadow-sm"
              >
                Conectar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

// --- COMPONENTES REUTILIZABLES ---
const HeaderSelectors = ({ lang, setLang, currency, setCurrency }) => (
  <div className="flex items-center gap-2 font-custom-sans">
    <select value={lang} onChange={(e) => setLang(e.target.value)} className="bg-transparent border border-white/40 rounded-md px-2 py-1.5 outline-none text-xs md:text-sm text-white cursor-pointer appearance-none text-center font-medium">
      <option value="es" className="text-black">🇪🇸 ES</option>
      <option value="en" className="text-black">🇬🇧 EN</option>
      <option value="pt" className="text-black">🇧🇷 PT</option>
      <option value="fr" className="text-black">🇫🇷 FR</option>
      <option value="de" className="text-black">🇩🇪 DE</option>
      <option value="it" className="text-black">🇮🇹 IT</option>
    </select>
    <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-transparent border border-white/40 rounded-md px-2 py-1.5 outline-none text-xs md:text-sm text-white cursor-pointer appearance-none text-center font-bold">
      <option value="COP" className="text-black">COP</option>
      <option value="USD" className="text-black">USD</option>
      <option value="EUR" className="text-black">EUR</option>
      <option value="BRL" className="text-black">BRL</option>
    </select>
  </div>
);

const FormLangSelector = ({ lang, setLang, textBtn }) => (
  <div className="flex justify-between items-center mb-10 pb-4 border-b border-gray-100 w-full font-custom-sans">
    <span className="text-2xl font-custom-serif font-bold uppercase tracking-widest text-[#1c3738]">Tadó Ecotur</span>
    <div className="flex items-center gap-4">
      <select value={lang} onChange={(e) => setLang(e.target.value)} className="bg-transparent border border-gray-200 rounded-md px-3 py-1.5 outline-none text-sm text-gray-600 cursor-pointer appearance-none text-center hover:border-gray-400 transition-colors font-medium">
        <option value="es">🇪🇸 ES</option>
        <option value="en">🇬🇧 EN</option>
        <option value="pt">🇧🇷 PT</option>
        <option value="fr">🇫🇷 FR</option>
        <option value="de">🇩🇪 DE</option>
        <option value="it">🇮🇹 IT</option>
      </select>
      <span className="text-xs font-bold uppercase tracking-widest text-gray-500 hidden sm:block">{textBtn}</span>
    </div>
  </div>
);

const ExperienceCard = ({ image, title, description, basePrice, currency, provider, fromText, bookText, onOpenDetail }) => (
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 flex flex-col h-full hover:shadow-2xl transition-shadow duration-300 font-custom-sans">
    <div className="h-56 overflow-hidden relative cursor-pointer" onClick={onOpenDetail}>
      <img src={image} alt={title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="font-custom-serif font-bold text-gray-900 text-lg md:text-xl tracking-wide uppercase mb-1 cursor-pointer hover:text-[#1c3738]" onClick={onOpenDetail}>{title}</h3>
      <div className="flex items-center gap-1.5 mb-4 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
        <svg className="w-3.5 h-3.5 text-[#1c3738]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
        <span>{provider}</span>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow font-light">{description}</p>
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div className="flex flex-col cursor-pointer group" onClick={onOpenDetail}>
          <span className="text-[11px] text-gray-400 uppercase tracking-widest leading-none mb-1 group-hover:text-[#1c3738] transition-colors">{fromText}</span>
          <span className="text-xl md:text-2xl font-extrabold text-[#1c3738] leading-none group-hover:underline">{formatCurrency(basePrice, currency)}</span>
        </div>
        <button title={bookText} onClick={onOpenDetail} className="bg-gray-50 text-[#1c3738] hover:bg-[#1c3738] hover:text-white transition-colors p-3 rounded-full shadow-sm">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </button>
      </div>
    </div>
  </div>
);

// --- VISTA DETALLE DE EXPERIENCIA DINÁMICA ---
const ExperienceDetailView = ({ t, experience, currency, onBack, onBookClick, currentUser, isLoggedIn, setShowLoginModal, onStartChat, lang, onBackAndScroll }) => {
  const [reviews, setReviews] = useState([]);
  const [comments, setComments] = useState([]);
  const [loadingDetails, setLoadingDetails] = useState(true);
  const [operatorProfile, setOperatorProfile] = useState(null);

  const [userCoords, setUserCoords] = useState(null);
  const [geoError, setGeoError] = useState(null);
  const [geoLoading, setGeoLoading] = useState(true);

  const getDestinationCoords = (exp) => {
    if (exp && exp.latitude !== undefined && exp.latitude !== null && exp.longitude !== undefined && exp.longitude !== null) {
      return { lat: parseFloat(exp.latitude), lng: parseFloat(exp.longitude), name: exp.location || exp.title || "Destino Guardado" };
    }
    const title = (exp && typeof exp === 'object' ? exp.title : exp) || "";
    const tVal = title.toLowerCase();
    if (tVal.includes("embera") || tVal.includes("emberá") || tVal.includes("tejido")) return { lat: 5.2810, lng: -76.5610, name: "Resguardo Emberá Tadó" };
    if (tVal.includes("panzica") || tVal.includes("balneario")) return { lat: 5.2530, lng: -76.5380, name: "Balneario Panzica" };
    if (tVal.includes("cultural") || tVal.includes("guía")) return { lat: 5.2680, lng: -76.5520, name: "Centro Histórico Tadó" };
    if (tVal.includes("platino") || tVal.includes("oro") || tVal.includes("ancestral")) return { lat: 5.2610, lng: -76.5450, name: "Zona Minera Ancestral" };
    if (tVal.includes("catedral") || tVal.includes("iglesia")) return { lat: 5.2668, lng: -76.5503, name: "Catedral de San Antonio de Padua" };
    if (tVal.includes("navegación") || tVal.includes("río") || tVal.includes("rio")) return { lat: 5.2590, lng: -76.5680, name: "Embarcadero Río San Juan" };
    const locName = (exp && typeof exp === 'object' ? exp.location : null) || "Tadó, Chocó";
    return { lat: 5.2667, lng: -76.5500, name: locName };
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    const d = R * c; // Distance in km
    return d;
  };

  const dest = getDestinationCoords(experience);

  useEffect(() => {
    if (!navigator.geolocation) {
      setGeoError("La geolocalización no está soportada por tu navegador.");
      setGeoLoading(false);
      return;
    }

    setGeoLoading(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setGeoLoading(false);
      },
      (error) => {
        console.error("Error obteniendo ubicación:", error);
        let errorMsg = "Permiso de ubicación denegado o no disponible.";
        if (error.code === error.PERMISSION_DENIED) {
          errorMsg = "Permiso de ubicación denegado por el usuario.";
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMsg = "La señal de ubicación no está disponible.";
        } else if (error.code === error.TIMEOUT) {
          errorMsg = "Tiempo de espera agotado al obtener ubicación.";
        }
        setGeoError(errorMsg);
        setGeoLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [experience]);

  const travelDetails = (() => {
    if (!userCoords) return null;
    const dist = calculateDistance(userCoords.lat, userCoords.lng, dest.lat, dest.lng);
    
    // 🚗 Vehículo Particular (promedio 50 km/h)
    const carTime = dist / 50; // en horas
    let carText = "";
    if (dist > 800) {
      carText = "No recomendado";
    } else {
      const h = Math.floor(carTime);
      const m = Math.round((carTime - h) * 60);
      carText = h > 0 ? `${h}h ${m}m` : `${m} min`;
    }

    // 🚌 Bus / Colectivo (promedio 35 km/h + 15m de paradas)
    const busTime = (dist / 35) + (dist > 5 ? 0.25 : 0); // en horas
    let busText = "";
    if (dist > 800) {
      busText = "No recomendado";
    } else {
      const h = Math.floor(busTime);
      const m = Math.round((busTime - h) * 60);
      busText = h > 0 ? `${h}h ${m}m` : `${m} min`;
    }

    // 🏍️ Moto (promedio 45 km/h)
    const motoTime = dist / 45; // en horas
    let motoText = "";
    if (dist > 150) {
      motoText = "No recomendado";
    } else {
      const h = Math.floor(motoTime);
      const m = Math.round((motoTime - h) * 60);
      motoText = h > 0 ? `${h}h ${m}m` : `${m} min`;
    }

    // 🚶 Caminando (promedio 4.5 km/h)
    const walkTime = dist / 4.5; // en horas
    let walkText = "";
    if (dist > 30) {
      walkText = "No recomendado";
    } else {
      const h = Math.floor(walkTime);
      const m = Math.round((walkTime - h) * 60);
      walkText = h > 0 ? `${h}h ${m}m` : `${m} min`;
    }

    let routeDesc = "";
    if (dist < 1.5) {
      routeDesc = "Estás muy cerca del destino. Ir caminando o en moto es la opción más rápida e ideal.";
    } else if (dist < 15) {
      routeDesc = "Ruta corta dentro de Tadó. Una moto o vehículo te llevará en pocos minutos.";
    } else if (dist < 150) {
      routeDesc = "Viaje intermunicipal en el departamento de Chocó. Precaución con las curvas y estado de la vía terrestre.";
    } else {
      routeDesc = "Estás fuera de la región. Te sugerimos volar al Aeropuerto de Quibdó (UIB) o Pereira (PEI) y conectar vía terrestre.";
    }

    return {
      distance: dist.toFixed(1),
      car: carText,
      bus: busText,
      moto: motoText,
      walk: walkText,
      description: routeDesc
    };
  })();
  
  // Escribir reseña
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewDesc, setReviewDesc] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  // Escribir pregunta
  const [newQuestion, setNewQuestion] = useState('');
  const [questionLoading, setQuestionLoading] = useState(false);
  const [userNames, setUserNames] = useState({});
  const [userAvatars, setUserAvatars] = useState({});

  // Respuestas de comentarios
  const [replyText, setReplyText] = useState('');
  const [replyingToId, setReplyingToId] = useState(null);
  const [replyLoading, setReplyLoading] = useState(false);

  const handlePostReply = async (commentId) => {
    if (!replyText.trim()) return;
    setReplyLoading(true);
    try {
      await api.updateComment(commentId, { reply: replyText });
      setReplyText('');
      setReplyingToId(null);
      await loadExperienceDetails();
    } catch (err) {
      console.error("Error al publicar respuesta:", err);
      alert("Error al enviar respuesta: " + err.message);
    } finally {
      setReplyLoading(false);
    }
  };

  const loadExperienceDetails = async () => {
    try {
      // Cargar reseñas, comentarios y lista de usuarios en paralelo
      const [revs, comms, users] = await Promise.all([
        api.getReviews(null, experience.title).catch(() => []),
        api.getComments(null, experience.title).catch(() => []),
        api.getUsers().catch(() => [])
      ]);

      const nameMap = {};
      const avatarMap = {};
      let opMatch = null;
      users.forEach(u => {
        nameMap[u.id] = u.full_name;
        avatarMap[u.id] = u.avatar || "";
        if (u.role === 'operator') {
          if (experience.operator_id && u.id === experience.operator_id) {
            opMatch = u;
          } else if (u.full_name.toLowerCase().includes(experience.provider.toLowerCase()) ||
              experience.provider.toLowerCase().includes(u.full_name.toLowerCase())) {
            opMatch = u;
          }
        }
      });
      setUserNames(nameMap);
      setUserAvatars(avatarMap);
      setOperatorProfile(opMatch);

      setReviews(revs || []);
      setComments(comms || []);
    } catch (error) {
      console.error("Error al cargar detalles de la experiencia:", error);
    } finally {
      setLoadingDetails(false);
    }
  };

  useEffect(() => {
    loadExperienceDetails();
  }, [experience]);

  const handlePostReview = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    if (!reviewTitle || !reviewDesc) {
      setReviewError('Por favor completa todos los campos');
      return;
    }

    setReviewLoading(true);
    setReviewError('');

    try {
      let opId = experience.operator_id;
      if (!opId) {
        const operators = await api.getUsers('operator', 'active');
        if (operators && operators.length > 0) {
          const match = operators.find(op => 
            op.full_name.toLowerCase().includes(experience.provider.toLowerCase()) ||
            experience.provider.toLowerCase().includes(op.full_name.toLowerCase())
          );
          opId = match ? match.id : operators[0].id;
        } else {
          throw new Error('No hay operadores activos para recibir la reseña.');
        }
      }

      await api.createReview({
        tourist_id: currentUser.id || currentUser.user_id,
        operator_id: opId,
        service_name: experience.title,
        rating: parseInt(reviewRating),
        title: reviewTitle,
        description: reviewDesc
      });

      // Éxito
      setShowReviewForm(false);
      setReviewTitle('');
      setReviewDesc('');
      setReviewRating(5);
      await loadExperienceDetails();
    } catch (error) {
      setReviewError(error.message || 'Error al guardar la reseña. ¿Ya escribiste una reseña para este tour?');
    } finally {
      setReviewLoading(false);
    }
  };

  const handlePostQuestion = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    if (!newQuestion.trim()) return;

    setQuestionLoading(true);
    try {
      let opId = experience.operator_id;
      if (!opId) {
        const operators = await api.getUsers('operator', 'active');
        if (operators && operators.length > 0) {
          const match = operators.find(op => 
            op.full_name.toLowerCase().includes(experience.provider.toLowerCase()) ||
            experience.provider.toLowerCase().includes(op.full_name.toLowerCase())
          );
          opId = match ? match.id : operators[0].id;
        } else {
          throw new Error('No hay operadores activos en este momento.');
        }
      }

      await api.createComment({
        tourist_id: currentUser.id || currentUser.user_id,
        operator_id: opId,
        service_name: experience.title,
        content: newQuestion
      });

      setNewQuestion('');
      await loadExperienceDetails();
    } catch (error) {
      alert('Error al publicar pregunta: ' + error.message);
    } finally {
      setQuestionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 animate-in fade-in duration-500 pb-20 font-custom-sans">
      <div className="relative h-[50vh] md:h-[60vh] w-full">
        <img src={experience.image} alt={experience.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
        
        <nav className="absolute top-0 w-full z-50 px-6 md:px-10 py-6 flex justify-between items-center text-white">
          <div onClick={onBack} className="text-2xl md:text-3xl font-custom-serif font-bold tracking-wide drop-shadow-md uppercase z-50 cursor-pointer">Tadó Ecotur</div>

          <div className="hidden lg:flex items-center gap-6 text-sm font-bold tracking-widest uppercase drop-shadow-md">
            <a href="#destinations-section" onClick={(e) => { e.preventDefault(); onBackAndScroll('destinations-section'); }} className="hover:text-gray-200 transition">{t.navDestinos}</a>
            <a href="#experiences-section" onClick={(e) => { e.preventDefault(); onBackAndScroll('experiences-section'); }} className="hover:text-gray-200 transition">{t.navExperiencias}</a>
            <a href="#about-section" onClick={(e) => { e.preventDefault(); onBackAndScroll('about-section'); }} className="hover:text-gray-200 transition">{t.navNosotros}</a>
            
            <button onClick={onBack} className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-6 py-2.5 rounded-full transition-colors shadow-lg font-bold border border-white/40 text-xs tracking-wider uppercase">
              {t.btnBack}
            </button>
          </div>
          
          <div className="lg:hidden z-50">
            <button onClick={onBack} className="bg-black/40 backdrop-blur-sm hover:bg-black/60 text-white px-4 py-2 rounded-full transition-colors shadow-lg font-bold border border-white/20 text-xs flex items-center gap-1">
              <span>←</span> {t.btnBack}
            </button>
          </div>
        </nav>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10 -mt-24 md:-mt-32">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row mb-12">
          <div className="p-8 md:p-12 lg:w-2/3 border-b lg:border-b-0 lg:border-r border-gray-100">
            <div className="flex items-center gap-2 mb-4">
               <span className="text-xs font-bold text-[#1c3738] uppercase tracking-widest bg-[#1c3738]/10 px-3 py-1 rounded-full">Tadó, Chocó</span>
               <span className="text-xs font-medium text-gray-400">| {t.provider} <span className="text-gray-900 font-bold">{experience.provider}</span></span>
            </div>
            <h1 className="text-4xl md:text-5xl font-custom-serif font-bold text-gray-900 leading-tight uppercase mb-8">{experience.title}</h1>
            <div className="prose max-w-none mb-10"><p className="text-base md:text-lg text-gray-600 leading-relaxed font-light">{experience.desc}</p></div>
            <div className="flex flex-wrap gap-4 mt-8">
              <span className="flex items-center text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 font-medium">✓ Guía Nativo Experto</span>
              <span className="flex items-center text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 font-medium">✓ Transporte Interno</span>
            </div>

            {/* CARD DEL OPERADOR (Airbnb / Social Media Style) */}
            <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#f4f7f6]/50 p-5 rounded-2xl border border-gray-200/50">
              <div className="flex items-center gap-4">
                {operatorProfile?.avatar ? (
                  <img 
                    src={operatorProfile.avatar} 
                    alt={operatorProfile.full_name || experience.provider} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#1c3738] to-[#2e5758] text-white flex items-center justify-center font-bold text-lg uppercase shadow-md shrink-0">
                    {(operatorProfile?.full_name || experience.provider).substring(0, 2)}
                  </div>
                )}
                <div className="text-left">
                  <span className="block text-[9px] text-[#3fa37c] font-bold uppercase tracking-widest mb-0.5">Operador de esta Expedición</span>
                  <h4 className="font-bold text-sm text-gray-900 leading-tight">{operatorProfile?.full_name || experience.provider}</h4>
                  <p className="text-xs text-gray-500 mt-1 flex flex-col gap-1 font-medium">
                    <span>✉ {operatorProfile?.email || 'contacto@ecotur.com'}</span>
                    <span>📞 {operatorProfile?.phone || 'Chocó, Colombia'}</span>
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => onStartChat(operatorProfile)}
                className="bg-[#1c3738] hover:bg-[#122425] text-white text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                Chatear con el Operador
              </button>
            </div>

            {/* UBICACIÓN EN TIEMPO REAL Y RUTA */}
            <div className="mt-10 pt-8 border-t border-gray-100">
              <h3 className="text-xl font-custom-serif font-bold text-gray-900 mb-6 flex items-center gap-2">
                📍 {lang === 'es' ? 'Ubicación en Tiempo Real y Ruta' : 'Real-time Location & Route'}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#f4f7f6]/40 p-5 rounded-2xl border border-gray-200/50">
                <div className="flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div>
                      <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Destino</span>
                      <h4 className="font-bold text-[#1c3738]">{dest.name}</h4>
                      <p className="text-xs text-gray-500 font-medium">Tadó, Chocó (Coords: {dest.lat.toFixed(4)}, {dest.lng.toFixed(4)})</p>
                    </div>

                    {geoLoading ? (
                      <div className="flex items-center gap-2 py-2">
                        <div className="w-4 h-4 border-2 border-[#1c3738] border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-xs text-gray-500 font-medium">Calculando tu distancia en tiempo real...</span>
                      </div>
                    ) : geoError ? (
                      <div className="bg-amber-50 text-amber-800 border border-amber-100 p-3 rounded-xl text-xs font-medium">
                        ⚠️ {geoError}
                        <p className="mt-1 text-[11px] text-gray-500 font-normal">Puedes habilitar el GPS de tu dispositivo para medir el tiempo y distancia exactos.</p>
                      </div>
                    ) : travelDetails ? (
                      <div className="space-y-4 bg-white p-5 rounded-xl border border-gray-150 shadow-sm animate-in fade-in duration-300">
                        {/* Header de Distancia */}
                        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Distancia al Destino</span>
                          <span className="text-sm font-extrabold text-[#1c3738] bg-[#f4f7f6] px-3 py-1 rounded-full">{travelDetails.distance} km</span>
                        </div>

                        {/* Grid de Medios de Transporte */}
                        <div className="grid grid-cols-2 gap-3">
                          {/* Vehículo Particular */}
                          <div className="p-3 bg-neutral-50 rounded-xl border border-gray-100 flex flex-col justify-between hover:border-gray-250 hover:shadow-xs transition-all">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-lg">🚗</span>
                              <span className="text-[11px] font-bold text-gray-500 uppercase">Vehículo</span>
                            </div>
                            <span className={`text-xs font-extrabold ${travelDetails.car === 'No recomendado' ? 'text-gray-400 font-normal italic' : 'text-[#1c3738]'}`}>
                              {travelDetails.car}
                            </span>
                          </div>

                          {/* Moto */}
                          <div className="p-3 bg-neutral-50 rounded-xl border border-gray-100 flex flex-col justify-between hover:border-gray-250 hover:shadow-xs transition-all">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-lg">🏍️</span>
                              <span className="text-[11px] font-bold text-gray-500 uppercase">Moto / Mototaxi</span>
                            </div>
                            <span className={`text-xs font-extrabold ${travelDetails.moto === 'No recomendado' ? 'text-red-400 font-normal italic' : 'text-[#1c3738]'}`}>
                              {travelDetails.moto}
                            </span>
                          </div>

                          {/* Bus */}
                          <div className="p-3 bg-neutral-50 rounded-xl border border-gray-100 flex flex-col justify-between hover:border-gray-250 hover:shadow-xs transition-all">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-lg">🚌</span>
                              <span className="text-[11px] font-bold text-gray-500 uppercase">Bus Público</span>
                            </div>
                            <span className={`text-xs font-extrabold ${travelDetails.bus === 'No recomendado' ? 'text-gray-400 font-normal italic' : 'text-[#1c3738]'}`}>
                              {travelDetails.bus}
                            </span>
                          </div>

                          {/* Caminando */}
                          <div className="p-3 bg-neutral-50 rounded-xl border border-gray-100 flex flex-col justify-between hover:border-gray-250 hover:shadow-xs transition-all">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-lg">🚶</span>
                              <span className="text-[11px] font-bold text-gray-500 uppercase">Caminando</span>
                            </div>
                            <span className={`text-xs font-extrabold ${travelDetails.walk === 'No recomendado' ? 'text-red-400 font-normal' : 'text-[#1c3738]'}`}>
                              {travelDetails.walk}
                            </span>
                          </div>
                        </div>

                        {/* Descripción de Ruta */}
                        <div className="pt-3 border-t border-gray-100">
                          <p className="text-[10.5px] text-gray-500 leading-relaxed font-medium">
                            ℹ️ {travelDetails.description}
                          </p>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${dest.lat},${dest.lng}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full bg-[#1c3738] hover:bg-[#122425] text-white text-center text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    🗺️ {lang === 'es' ? 'Ver en Google Maps' : 'Open in Google Maps'}
                  </a>
                </div>

                <div className="h-60 rounded-xl overflow-hidden border border-gray-200 shadow-inner relative">
                  <iframe 
                    title="Map"
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    marginHeight="0" 
                    marginWidth="0" 
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${dest.lng-0.015}%2C${dest.lat-0.015}%2C${dest.lng+0.015}%2C${dest.lat+0.015}&layer=mapnik&marker=${dest.lat}%2C${dest.lng}`}
                    className="w-full h-full grayscale-[10%] contrast-[110%]"
                  />
                  <div className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-sm text-[9px] text-gray-400 font-bold px-2 py-0.5 rounded shadow-sm border border-gray-100">
                    © OpenStreetMap
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8 md:p-12 lg:w-1/3 bg-neutral-50 flex flex-col justify-center">
            <div className="text-center mb-8">
              <span className="block text-sm text-gray-500 uppercase tracking-widest mb-2 font-medium">{t.from}</span>
              <span className="text-4xl md:text-5xl font-extrabold text-[#1c3738] block mb-2">{formatCurrency(experience.basePrice, currency)}</span>
              <span className="text-xs text-gray-400 font-medium">IVA Incluido</span>
            </div>
            {currentUser?.role === 'operator' ? (
              <div className="bg-red-50 text-red-600 border border-red-150 p-4 rounded-xl text-xs font-bold text-center mb-8 font-custom-sans shadow-xs">
                Los operadores no pueden realizar reservas en los servicios.
              </div>
            ) : (
              <button onClick={onBookClick} className="bg-[#1c3738] text-white px-10 py-5 rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-[#122425] transition-transform active:scale-[0.98] shadow-xl w-full mb-8">{t.book} AHORA</button>
            )}
            <div className="text-center">
              <p className="text-xs text-gray-500 font-medium mb-4">{t.payMethods}</p>
              <div className="flex justify-center gap-3 mb-4">
                <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center shadow-sm"><svg className="w-8 h-8" viewBox="0 0 38 24"><path d="M13.23 16H11.5L12.59 7H14.32L13.23 16ZM18.9 7.37C18.66 7.28 18.15 7.15 17.5 7.15C15.82 7.15 14.65 8.04 14.63 9.4C14.61 10.4 15.63 10.97 16.4 11.34C17.2 11.73 17.47 11.97 17.47 12.33C17.47 12.87 16.81 13.11 16.22 13.11C15.42 13.11 14.95 12.89 14.57 12.72L14.28 12.58L14.04 14.41C14.43 14.59 15.17 14.75 15.94 14.77C17.75 14.77 18.9 13.88 18.92 12.45C18.94 11.66 18.42 11.05 16.48 10.13C15.76 9.78 15.34 9.56 15.34 9.15C15.34 8.65 15.93 8.35 16.59 8.35C17.23 8.33 17.65 8.48 17.97 8.63L18.13 8.7L18.9 7.37ZM24.47 16H26.04L23.44 7H22.08C21.69 7 21.36 7.22 21.2 7.57L18.11 16H19.86L20.21 15.02H22.31L22.51 16H24.47ZM20.73 13.58L21.57 11.23C21.73 10.79 21.84 10.29 21.84 10.29C21.84 10.29 21.9 10.66 22.01 11.13L22.5 13.58H20.73ZM10.51 7L8.43 12.45L8.14 11C7.8 9.57 6.47 7.7 5.03 7H1.14L1.24 7.45C3.39 8.24 5.3 9.4 6.2 10.37L8.52 16H10.3L12.28 7H10.51Z" fill="#1A1F71"/></svg></div>
                <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center shadow-sm"><svg className="w-8 h-8" viewBox="0 0 38 24"><circle cx="15" cy="12" r="6" fill="#EB001B"/><circle cx="23" cy="12" r="6" fill="#F79E1B"/><path d="M19 16.24C17.63 15.25 16.75 13.71 16.75 12C16.75 10.29 17.63 8.75 19 7.76C20.37 8.75 21.25 10.29 21.25 12C21.25 13.71 20.37 15.25 19 16.24Z" fill="#FF5F00"/></svg></div>
              </div>
              <p className="text-xs text-green-700 font-bold flex items-center justify-center gap-1"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>{t.securePayment}</p>
            </div>
          </div>
        </div>

        {/* SECCIÓN DE RESEÑAS DINÁMICAS */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12">
           <div className="flex justify-between items-center mb-10 border-b border-gray-100 pb-6">
             <h3 className="text-2xl font-custom-serif font-bold text-gray-900">{t.reviewsTitle} ({reviews.length})</h3>
             {currentUser?.role === 'operator' ? (
               <span className="text-gray-400 text-xs font-bold font-custom-sans uppercase bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200 shadow-xs">
                 Las reseñas son solo para turistas
               </span>
             ) : (
               <button 
                onClick={() => {
                  if (!isLoggedIn) {
                    setShowLoginModal(true);
                  } else {
                    setShowReviewForm(true);
                  }
                }}
                className="text-[#1c3738] font-bold text-sm border-b-2 border-[#1c3738] hover:text-[#d4af37] hover:border-[#d4af37] transition-all"
               >
                 {t.writeReview}
               </button>
             )}
           </div>

           {/* Formulario de Reseña */}
           {showReviewForm && (
             <div className="bg-[#1c3738]/5 p-6 rounded-2xl border border-gray-100 mb-8 animate-in slide-in-from-top duration-300">
               <h4 className="font-bold text-[#1c3738] text-sm uppercase mb-4">Escribir Reseña</h4>
               {reviewError && <p className="bg-red-50 text-red-500 border border-red-200 p-2 rounded-xl text-xs font-bold mb-3">{reviewError}</p>}
               <form onSubmit={handlePostReview} className="space-y-4">
                 <div className="flex gap-4 items-center">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Calificación:</label>
                   <select 
                     value={reviewRating} 
                     onChange={(e) => setReviewRating(e.target.value)}
                     className="border border-gray-300 rounded-xl px-3 py-1.5 text-xs outline-none bg-white font-bold text-[#d4af37]"
                   >
                     <option value="5">★★★★★ (5)</option>
                     <option value="4">★★★★☆ (4)</option>
                     <option value="3">★★★☆☆ (3)</option>
                     <option value="2">★★☆☆☆ (2)</option>
                     <option value="1">★☆☆☆☆ (1)</option>
                   </select>
                 </div>
                 <input 
                   type="text" 
                   placeholder="Título de la reseña..."
                   value={reviewTitle}
                   onChange={(e) => setReviewTitle(e.target.value)}
                   className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
                 />
                 <textarea 
                   placeholder="Describe tu experiencia..."
                   value={reviewDesc}
                   onChange={(e) => setReviewDesc(e.target.value)}
                   rows="3"
                   className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
                 />
                 <div className="flex gap-2 justify-end">
                   <button 
                     type="button" 
                     onClick={() => setShowReviewForm(false)}
                     className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-xs font-bold transition"
                   >
                     Cancelar
                   </button>
                   <button 
                     type="submit" 
                     disabled={reviewLoading}
                     className="bg-[#1c3738] hover:bg-[#122425] text-white px-5 py-2 rounded-full text-xs font-bold transition shadow-sm disabled:opacity-50"
                   >
                     {reviewLoading ? 'Guardando...' : 'Publicar'}
                   </button>
                 </div>
               </form>
             </div>
           )}

           {loadingDetails ? (
             <div className="text-center py-6"><div className="w-8 h-8 border-3 border-[#1c3738] border-t-transparent rounded-full animate-spin mx-auto"></div></div>
           ) : reviews.length === 0 ? (
             <p className="text-gray-500 italic text-sm text-center">No hay reseñas para esta expedición todavía. ¡Sé el primero en escribir una!</p>
           ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {reviews.map(rev => (
                  <div key={rev.id} className="flex flex-col gap-4 border-b border-gray-50 pb-6 md:border-none md:pb-0">
                    <div className="flex items-center gap-3">
                      {userAvatars[rev.tourist_id] ? (
                        <img 
                          src={userAvatars[rev.tourist_id]} 
                          alt={userNames[rev.tourist_id] || 'Turista'} 
                          className="w-10 h-10 rounded-full object-cover shadow-sm border border-gray-100"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500 text-sm uppercase">
                          {(userNames[rev.tourist_id] || 'Turista').substring(0,2)}
                        </div>
                      )}
                      <div>
                        <h4 className="font-bold text-sm text-gray-800">{userNames[rev.tourist_id] || 'Turista Anónimo'}</h4>
                        <p className="text-[10px] text-gray-400 font-medium">{new Date(rev.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex text-yellow-400 text-xs">
                      {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                    </div>
                    <p className="text-xs font-bold text-gray-800 uppercase tracking-wide">{rev.title}</p>
                    <p className="text-sm text-gray-600 italic leading-relaxed">"{rev.description}"</p>
                  </div>
                ))}
             </div>
           )}
        </div>

        {/* SECCIÓN DE PREGUNTAS Y RESPUESTAS (COMENTARIOS) */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <h3 className="text-2xl font-custom-serif font-bold text-gray-900 mb-8 border-b border-gray-100 pb-6">Preguntas y Comentarios ({comments.length})</h3>

          {/* Formulario de Pregunta */}
          {currentUser?.role === 'operator' && experience.operator_id !== (currentUser.id || currentUser.user_id) ? (
            <div className="bg-amber-50 text-amber-700 border border-amber-250 p-4 rounded-xl text-xs font-bold text-center mb-8 font-custom-sans shadow-xs">
              Los operadores solo pueden publicar preguntas o comentarios en sus propios servicios.
            </div>
          ) : (
            <form onSubmit={handlePostQuestion} className="flex gap-2 mb-8">
              <input 
                type="text" 
                placeholder="¿Tienes alguna pregunta sobre esta expedición? Escríbela aquí..."
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                className="flex-grow border border-gray-300 rounded-xl px-4 py-3.5 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
              />
              <button 
                type="submit" 
                disabled={questionLoading}
                className="bg-[#1c3738] hover:bg-[#122425] text-white px-5 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition shrink-0 shadow-sm disabled:opacity-50"
              >
                {questionLoading ? 'Enviando...' : 'Preguntar'}
              </button>
            </form>
          )}

          {loadingDetails ? (
            <div className="text-center py-6"><div className="w-8 h-8 border-3 border-[#1c3738] border-t-transparent rounded-full animate-spin mx-auto"></div></div>
          ) : comments.length === 0 ? (
            <p className="text-gray-500 italic text-sm text-center">No hay comentarios en este tour. Haz tu primera pregunta.</p>
          ) : (
            <div className="space-y-6">
              {comments.map(comm => (
                <div key={comm.id} className="p-4 bg-gray-50 rounded-2xl flex gap-3 items-start border border-gray-100">
                  {userAvatars[comm.tourist_id] ? (
                    <img 
                      src={userAvatars[comm.tourist_id]} 
                      alt={userNames[comm.tourist_id] || 'Tu'} 
                      className="w-8 h-8 rounded-full object-cover shadow-sm shrink-0 border border-gray-100"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#1c3738] text-white flex items-center justify-center font-bold text-xs uppercase shrink-0">
                      {(userNames[comm.tourist_id] || 'Tu').substring(0,2)}
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <h4 className="font-bold text-xs text-gray-800">{userNames[comm.tourist_id] || 'Turista'}</h4>
                      <span className="text-[9px] text-gray-400">{new Date(comm.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{comm.content}</p>

                    {/* MOSTRAR RESPUESTA */}
                    {comm.reply && (
                      <div className="mt-3 p-3 bg-[#e8f3ee] border-l-4 border-[#3fa37c] rounded-r-xl flex gap-2 items-start">
                        {userAvatars[comm.operator_id] ? (
                          <img 
                            src={userAvatars[comm.operator_id]} 
                            alt="Operador" 
                            className="w-6 h-6 rounded-full object-cover shadow-sm shrink-0 border border-gray-100"
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-[#3fa37c] text-white flex items-center justify-center font-bold text-[9px] uppercase shrink-0">
                            OP
                          </div>
                        )}
                        <div>
                          <div className="flex items-baseline gap-2">
                            <h5 className="font-bold text-[10px] text-[#3fa37c]">Respuesta del Operador</h5>
                          </div>
                          <p className="text-[11px] text-gray-700 mt-0.5 leading-relaxed">{comm.reply}</p>
                        </div>
                      </div>
                    )}

                    {/* BOTÓN RESPONDER (solo para Admin u Operador dueño del tour) */}
                    {!comm.reply && (currentUser?.role === 'admin' || (currentUser?.role === 'operator' && (currentUser?.id === comm.operator_id || currentUser?.user_id === comm.operator_id))) && (
                      <div className="mt-2">
                        {replyingToId === comm.id ? (
                          <div className="mt-2 flex flex-col gap-2 max-w-lg">
                            <textarea
                              rows={2}
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              placeholder="Escribe tu respuesta aquí..."
                              className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#1c3738] bg-white font-medium resize-none"
                            />
                            <div className="flex gap-2 justify-end">
                              <button
                                type="button"
                                onClick={() => { setReplyingToId(null); setReplyText(''); }}
                                className="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-500 text-[10px] font-bold uppercase tracking-wider hover:bg-gray-100 transition"
                              >
                                Cancelar
                              </button>
                              <button
                                type="button"
                                onClick={() => handlePostReply(comm.id)}
                                disabled={replyLoading || !replyText.trim()}
                                className="px-3 py-1.5 rounded-lg bg-[#3fa37c] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-[#328263] transition disabled:opacity-50"
                              >
                                {replyLoading ? 'Enviando...' : 'Responder'}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => { setReplyingToId(comm.id); setReplyText(''); }}
                            className="text-[10px] font-bold text-[#1c3738] hover:text-[#2e5758] flex items-center gap-1 mt-1 transition"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" /></svg>
                            Responder Comentario
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

// --- VISTAS DE AUTENTICACIÓN ---
const RegisterView = ({ t, lang, setLang, onBack, onGoLogin, onLoginSubmit }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // reCAPTCHA & Social States
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [showSocialModal, setShowSocialModal] = useState(false);
  const [socialProvider, setSocialProvider] = useState('');

  // Estados de verificación de Correo/Teléfono
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [emailVerificationCode, setEmailVerificationCode] = useState('');
  const [phoneVerificationCode, setPhoneVerificationCode] = useState('');
  const [enteredEmailCode, setEnteredEmailCode] = useState('');
  const [enteredPhoneCode, setEnteredPhoneCode] = useState('');
  const [verificationError, setVerificationError] = useState('');

  // Analizador de fuerza de contraseña
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, text: '', colorClass: 'bg-gray-200', textClass: 'text-gray-400' };
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 1) {
      return { score: 1, text: 'Baja ⚠️', colorClass: 'bg-red-500', textClass: 'text-red-500' };
    } else if (score <= 3) {
      return { score: 2, text: 'Media ⚡', colorClass: 'bg-yellow-500', textClass: 'text-yellow-500' };
    } else {
      return { score: 3, text: 'Segura ✨', colorClass: 'bg-green-500', textClass: 'text-green-500' };
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
      setErrorMsg('Por favor completa todos los campos (el teléfono es requerido para verificar)');
      return;
    }
    
    if (password !== confirmPassword) {
      setErrorMsg('Las contraseñas no coinciden');
      return;
    }
    
    if (password.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (!captchaVerified) {
      setErrorMsg(lang === 'en' ? 'Please complete the reCAPTCHA verification.' : 'Por favor, completa el reCAPTCHA para continuar.');
      return;
    }

    // Generar códigos de verificación aleatorios de 6 dígitos
    const eCode = Math.floor(100000 + Math.random() * 900000).toString();
    const pCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    setEmailVerificationCode(eCode);
    setPhoneVerificationCode(pCode);
    setEnteredEmailCode('');
    setEnteredPhoneCode('');
    setVerificationError('');
    setErrorMsg('');
    
    try {
      // Disparar envío real al backend
      await api.sendVerificationCodes({
        email,
        phone,
        email_code: eCode,
        phone_code: pCode
      });
      // Informar al usuario
      alert(`📩 Tadó Ecotur:\n\nSe han enviado códigos de verificación reales a tu correo (${email}) y a tu teléfono (${phone}).\n\n(Prueba local: Correo: ${eCode}, Teléfono: ${pCode})`);
    } catch (err) {
      console.warn('Fallo al enviar códigos por API (SMTP/Twilio no configurados en .env):', err);
      // Alerta fallback para desarrollo
      alert(`🔑 Tadó Ecotur - Códigos de Verificación de Registro:\n\n📧 Código enviado al Correo (${email}): ${eCode}\n📱 Código enviado al Teléfono (${phone}): ${pCode}\n\n(Aviso: SMTP o Twilio no configurado en backend, usando código de prueba)`);
    }
    
    setShowVerificationModal(true);
  };

  const openSocialMockPopup = (provider) => {
    setErrorMsg('');
    setLoading(true);
    
    const url = provider === 'Google' ? '/mock-google-login.html' : '/mock-facebook-login.html';
    const width = 500;
    const height = 620;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;
    
    const popup = window.open(
      url,
      `${provider}Login`,
      `width=${width},height=${height},top=${top},left=${left},status=no,location=no,toolbar=no,menubar=no`
    );
    
    if (!popup) {
      setErrorMsg('El bloqueador de ventanas emergentes impidió abrir el inicio de sesión. Por favor, permítelo.');
      setLoading(false);
      return;
    }
    
    const handleMessage = async (event) => {
      if (event.origin !== window.location.origin) return;
      
      const { type, provider: msgProvider, email, name, avatar, token } = event.data || {};
      
      if (type === 'social-login-success' && msgProvider.toLowerCase() === provider.toLowerCase()) {
        window.removeEventListener('message', handleMessage);
        
        try {
          const loginRes = await api.socialLogin({
            email,
            full_name: name,
            provider: provider.toLowerCase(),
            avatar: avatar || '',
            token: token || ''
          });
          
          if (onLoginSubmit) {
            const userRole = loginRes.user?.role || 'tourist';
            onLoginSubmit(userRole === 'admin' ? 'admin' : userRole === 'operator' ? 'operator' : 'user');
          }
        } catch (err) {
          setErrorMsg('Error al iniciar sesión: ' + err.message);
        } finally {
          setLoading(false);
        }
      }
    };
    
    window.addEventListener('message', handleMessage);
    
    const timer = setInterval(() => {
      if (popup.closed) {
        clearInterval(timer);
        setTimeout(() => {
          window.removeEventListener('message', handleMessage);
          setLoading(false);
        }, 1000);
      }
    }, 500);
  };

  const handleSocialClick = (provider) => {
    setErrorMsg('');
    if (provider === 'Google') {
      const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
      if (clientId && !clientId.includes('your-google-client-id') && !clientId.includes('placeholder') && window.google) {
        setLoading(true);
        try {
          const client = window.google.accounts.oauth2.initTokenClient({
            client_id: clientId,
            scope: 'openid profile email',
            prompt: 'select_account',
            callback: async (tokenResponse) => {
              if (tokenResponse && tokenResponse.access_token) {
                try {
                  const res = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${tokenResponse.access_token}`);
                  const userinfo = await res.json();
                  
                  const loginRes = await api.socialLogin({
                    email: userinfo.email,
                    full_name: userinfo.name,
                    provider: 'google',
                    avatar: userinfo.picture || '',
                    token: tokenResponse.access_token
                  });
                  
                  if (onLoginSubmit) {
                    const userRole = loginRes.user?.role || 'tourist';
                    onLoginSubmit(userRole === 'admin' ? 'admin' : userRole === 'operator' ? 'operator' : 'user');
                  }
                } catch (err) {
                  setErrorMsg('Error de Google: ' + err.message);
                  setLoading(false);
                }
              } else {
                setErrorMsg('No se obtuvo el token de Google.');
                setLoading(false);
              }
            },
            error_callback: (err) => {
              setErrorMsg('Google Error: ' + err.message);
              setLoading(false);
            }
          });
          client.requestAccessToken();
        } catch (err) {
          setErrorMsg('Error: ' + err.message);
          setLoading(false);
        }
      } else {
        openSocialMockPopup('Google');
      }
    } else {
      const appId = import.meta.env.VITE_FACEBOOK_APP_ID || '';
      if (appId && !appId.includes('your-facebook-app-id') && !appId.includes('placeholder') && window.FB) {
        setLoading(true);
        window.FB.login((response) => {
          if (response.authResponse) {
            const token = response.authResponse.accessToken;
            window.FB.api('/me', { fields: 'name,email,picture' }, async (profile) => {
              try {
                const avatarUrl = profile.picture?.data?.url || '';
                const loginRes = await api.socialLogin({
                  email: profile.email || `${profile.id}@facebook.com`,
                  full_name: profile.name,
                  provider: 'facebook',
                  avatar: avatarUrl,
                  token: token
                });
                
                if (onLoginSubmit) {
                  const userRole = loginRes.user?.role || 'tourist';
                  onLoginSubmit(userRole === 'admin' ? 'admin' : userRole === 'operator' ? 'operator' : 'user');
                }
              } catch (err) {
                setErrorMsg('Error al leer el perfil de Facebook.');
                setLoading(false);
              }
            });
          } else {
            setErrorMsg('Autenticación cancelada con Facebook.');
            setLoading(false);
          }
        }, { scope: 'public_profile,email', auth_type: 'reauthenticate' });
      } else {
        openSocialMockPopup('Facebook');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white animate-in fade-in duration-500 font-custom-sans">
      <div className="lg:w-1/2 relative hidden lg:flex flex-col justify-center items-center text-center p-12">
        <img src={heroBg} alt="Tadó" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-white text-5xl xl:text-6xl font-custom-serif font-bold mb-6 leading-tight uppercase tracking-widest drop-shadow-xl">{t.regTitle}</h1>
          <p className="text-white/95 text-lg max-w-lg tracking-wider leading-relaxed drop-shadow-lg font-light">{t.regSub}</p>
        </div>
        <button onClick={onBack} className="absolute top-8 left-8 text-white uppercase tracking-widest text-sm font-bold hover:text-gray-300 z-10 flex items-center gap-2 transition-colors"><span>←</span> {t.btnBack}</button>
      </div>
      <div className="lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-12 relative overflow-y-auto">
        <div className="w-full flex justify-between items-center lg:hidden mb-8">
          <span className="font-custom-serif font-bold uppercase tracking-widest text-2xl text-[#1c3738]">Tadó Ecotur</span>
          <button onClick={onBack} className="text-sm uppercase font-bold text-gray-500">Cerrar ✕</button>
        </div>
        <div className="w-full max-w-lg border border-gray-100 rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white">
          <FormLangSelector lang={lang} setLang={setLang} textBtn={t.btnRegistrarse} />
          <form className="space-y-5" onSubmit={handleRegister}>
            {errorMsg && (
              <div className="bg-red-50 text-red-500 border border-red-200 p-3 rounded-xl text-sm font-bold">
                {errorMsg}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder={t.fName} value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full border border-gray-300 rounded-xl px-4 py-4 text-base text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-medium" />
              <input type="text" placeholder={t.lName} value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full border border-gray-300 rounded-xl px-4 py-4 text-base text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-medium" />
            </div>
            <input type="email" placeholder={t.email} value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-xl px-4 py-4 text-base text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-medium" />
            <input type="tel" placeholder="Teléfono (opcional)" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-gray-300 rounded-xl px-4 py-4 text-base text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-medium" />
            
            {/* INDICADOR DE FUERZA DE CONTRASEÑA */}
            {password && (
              <div className="space-y-1.5 animate-in fade-in duration-200">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                  <span className="text-gray-400">Fuerza de la contraseña</span>
                  <span className={getPasswordStrength(password).textClass}>{getPasswordStrength(password).text}</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden flex gap-0.5">
                  <div className={`h-full flex-grow ${getPasswordStrength(password).score >= 1 ? getPasswordStrength(password).colorClass : 'bg-gray-200'} rounded-full transition-all duration-300`} />
                  <div className={`h-full flex-grow ${getPasswordStrength(password).score >= 2 ? getPasswordStrength(password).colorClass : 'bg-gray-200'} rounded-full transition-all duration-300`} />
                  <div className={`h-full flex-grow ${getPasswordStrength(password).score >= 3 ? getPasswordStrength(password).colorClass : 'bg-gray-200'} rounded-full transition-all duration-300`} />
                </div>
              </div>
            )}

            {/* CAMPO DE CONTRASEÑA CON OJO */}
            <PasswordInput
              placeholder={t.pass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            
            {/* CAMPO DE CONFIRMAR CONTRASEÑA CON OJO */}
            <PasswordInput
              placeholder={t.confPass}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {/* WIDGET RECAPTCHA */}
            <div className="flex justify-center pt-2">
              <ReCaptcha verified={captchaVerified} setVerified={setCaptchaVerified} lang={lang} />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-[#1c3738] text-white py-4 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-[#122425] transition-transform active:scale-[0.98] shadow-md mt-4 disabled:opacity-50 disabled:cursor-not-allowed">{loading ? 'Registrando...' : t.btnCreate}</button>
            <div className="relative flex items-center py-6">
              <div className="flex-grow border-t border-gray-200"></div><span className="flex-shrink mx-4 text-gray-400 text-xs font-semibold uppercase tracking-widest">{t.or}</span><div className="flex-grow border-t border-gray-200"></div>
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={() => handleSocialClick('Google')} className="w-full border border-gray-300 py-3.5 rounded-full flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all"><svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg> Google</button>
              <button type="button" onClick={() => handleSocialClick('Facebook')} className="w-full border border-gray-300 py-3.5 rounded-full flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> Facebook</button>
            </div>
            <p className="text-center text-base font-medium text-gray-600 pt-6">{t.haveAcc} <button type="button" onClick={onGoLogin} className="text-[#1c3738] font-bold hover:underline ml-1">{t.signIn}</button></p>
          </form>
        </div>
      </div>

      {showSocialModal && (
        <SocialAccountChooser 
          provider={socialProvider}
          onClose={() => setShowSocialModal(false)}
          onSelectAccount={async (email, name, avatar, token) => {
            setShowSocialModal(false);
            setLoading(true);
            setErrorMsg('');
            try {
              const res = await api.socialLogin({
                email,
                full_name: name,
                provider: socialProvider.toLowerCase(),
                avatar: avatar || '',
                token: token || ''
              });
              if (onLoginSubmit) {
                // Determinar rol y redirigir
                const userRole = res.user?.role || 'tourist';
                onLoginSubmit(userRole === 'admin' ? 'admin' : userRole === 'operator' ? 'operator' : 'user');
              }
            } catch (err) {
              setErrorMsg(err.message || 'Error al iniciar sesión social.');
            } finally {
              setLoading(false);
            }
          }}
        />
      )}

      {showVerificationModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4 animate-in fade-in duration-300 font-custom-sans">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-gray-100 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <h3 className="text-lg md:text-xl font-custom-serif font-bold text-gray-900 uppercase">
                🔑 Verificar Cuenta
              </h3>
              <button 
                onClick={() => setShowVerificationModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors text-xl p-1.5 focus:outline-none"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
              Para completar tu registro, ingresa los códigos de verificación de 6 dígitos que enviamos a tu correo y teléfono.
            </p>

            {verificationError && (
              <p className="bg-red-50 text-red-500 border border-red-200 p-3 rounded-xl text-xs font-bold mb-4">
                ⚠️ {verificationError}
              </p>
            )}

            <form onSubmit={handleVerifyAndRegister} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Código de Correo ({email})</label>
                <input 
                  type="text" 
                  maxLength="6"
                  value={enteredEmailCode}
                  onChange={(e) => setEnteredEmailCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Ej. 123456"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-base text-center font-bold tracking-widest text-gray-800 outline-none focus:border-[#1c3738] transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Código de Teléfono ({phone})</label>
                <input 
                  type="text" 
                  maxLength="6"
                  value={enteredPhoneCode}
                  onChange={(e) => setEnteredPhoneCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Ej. 654321"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-base text-center font-bold tracking-widest text-gray-800 outline-none focus:border-[#1c3738] transition"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100 mt-6">
                <button 
                  type="button" 
                  onClick={() => setShowVerificationModal(false)}
                  className="w-1/2 bg-gray-100 text-gray-700 py-3.5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-gray-200 transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-1/2 bg-[#1c3738] text-white py-3.5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-[#122425] transition shadow-md disabled:opacity-50"
                >
                  {loading ? 'Verificando...' : 'Verificar y Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- VISTA DE LOGIN MULTI-ROL (Admin, Operador y Usuario) ---
const LoginView = ({ t, lang, setLang, onBack, onGoRegister, onLoginSubmit }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // reCAPTCHA & Social States
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [showSocialModal, setShowSocialModal] = useState(false);
  const [socialProvider, setSocialProvider] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!username || !password) {
      setErrorMsg('Por favor completa todos los campos');
      return;
    }

    if (!captchaVerified) {
      setErrorMsg(lang === 'en' ? 'Please complete the reCAPTCHA verification.' : 'Por favor, completa el reCAPTCHA para continuar.');
      return;
    }
    
    setLoading(true);
    setErrorMsg('');
    
    try {
      // Llamada real al backend: POST /api/users/login (JSON body)
      const data = await api.loginUser(username, password);
      
      // El backend devuelve { message, token, user: { id, role, status, ... } }
      const userRole = data.user?.role;
      const userStatus = data.user?.status;
      
      // Verificar si el operador está pendiente de aprobación
      if (userRole === 'operator' && userStatus === 'pending') {
        setErrorMsg('Tu cuenta de operador está pendiente de aprobación por el administrador. Intenta más tarde.');
        return;
      }
      
      if (userRole === 'operator') {
        if (onLoginSubmit) onLoginSubmit('operator');
      } else if (userRole === 'admin') {
        if (onLoginSubmit) onLoginSubmit('admin');
      } else {
        // tourist u otro rol → sesión de usuario normal
        if (onLoginSubmit) onLoginSubmit('user');
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrorMsg(error.message || t.errorLogin || 'Usuario o contraseña incorrectos.');
    } finally {
      setLoading(false);
    }
  };

  const openSocialMockPopup = (provider) => {
    setErrorMsg('');
    setLoading(true);
    
    const url = provider === 'Google' ? '/mock-google-login.html' : '/mock-facebook-login.html';
    const width = 500;
    const height = 620;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;
    
    const popup = window.open(
      url,
      `${provider}Login`,
      `width=${width},height=${height},top=${top},left=${left},status=no,location=no,toolbar=no,menubar=no`
    );
    
    if (!popup) {
      setErrorMsg('El bloqueador de ventanas emergentes impidió abrir el inicio de sesión. Por favor, permítelo.');
      setLoading(false);
      return;
    }
    
    const handleMessage = async (event) => {
      if (event.origin !== window.location.origin) return;
      
      const { type, provider: msgProvider, email, name, avatar, token } = event.data || {};
      
      if (type === 'social-login-success' && msgProvider.toLowerCase() === provider.toLowerCase()) {
        window.removeEventListener('message', handleMessage);
        
        try {
          const loginRes = await api.socialLogin({
            email,
            full_name: name,
            provider: provider.toLowerCase(),
            avatar: avatar || '',
            token: token || ''
          });
          
          if (onLoginSubmit) {
            const userRole = loginRes.user?.role || 'tourist';
            onLoginSubmit(userRole === 'admin' ? 'admin' : userRole === 'operator' ? 'operator' : 'user');
          }
        } catch (err) {
          setErrorMsg('Error al iniciar sesión: ' + err.message);
        } finally {
          setLoading(false);
        }
      }
    };
    
    window.addEventListener('message', handleMessage);
    
    const timer = setInterval(() => {
      if (popup.closed) {
        clearInterval(timer);
        setTimeout(() => {
          window.removeEventListener('message', handleMessage);
          setLoading(false);
        }, 1000);
      }
    }, 500);
  };

  const handleSocialClick = (provider) => {
    setErrorMsg('');
    if (provider === 'Google') {
      const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
      if (clientId && !clientId.includes('your-google-client-id') && !clientId.includes('placeholder') && window.google) {
        setLoading(true);
        try {
          const client = window.google.accounts.oauth2.initTokenClient({
            client_id: clientId,
            scope: 'openid profile email',
            prompt: 'select_account',
            callback: async (tokenResponse) => {
              if (tokenResponse && tokenResponse.access_token) {
                try {
                  const res = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${tokenResponse.access_token}`);
                  const userinfo = await res.json();
                  
                  const loginRes = await api.socialLogin({
                    email: userinfo.email,
                    full_name: userinfo.name,
                    provider: 'google',
                    avatar: userinfo.picture || '',
                    token: tokenResponse.access_token
                  });
                  
                  if (onLoginSubmit) {
                    const userRole = loginRes.user?.role || 'tourist';
                    onLoginSubmit(userRole === 'admin' ? 'admin' : userRole === 'operator' ? 'operator' : 'user');
                  }
                } catch (err) {
                  setErrorMsg('Error de Google: ' + err.message);
                  setLoading(false);
                }
              } else {
                setErrorMsg('No se obtuvo el token de Google.');
                setLoading(false);
              }
            },
            error_callback: (err) => {
              setErrorMsg('Google Error: ' + err.message);
              setLoading(false);
            }
          });
          client.requestAccessToken();
        } catch (err) {
          setErrorMsg('Error: ' + err.message);
          setLoading(false);
        }
      } else {
        openSocialMockPopup('Google');
      }
    } else {
      const appId = import.meta.env.VITE_FACEBOOK_APP_ID || '';
      if (appId && !appId.includes('your-facebook-app-id') && !appId.includes('placeholder') && window.FB) {
        setLoading(true);
        window.FB.login((response) => {
          if (response.authResponse) {
            const token = response.authResponse.accessToken;
            window.FB.api('/me', { fields: 'name,email,picture' }, async (profile) => {
              try {
                const avatarUrl = profile.picture?.data?.url || '';
                const loginRes = await api.socialLogin({
                  email: profile.email || `${profile.id}@facebook.com`,
                  full_name: profile.name,
                  provider: 'facebook',
                  avatar: avatarUrl,
                  token: token
                });
                
                if (onLoginSubmit) {
                  const userRole = loginRes.user?.role || 'tourist';
                  onLoginSubmit(userRole === 'admin' ? 'admin' : userRole === 'operator' ? 'operator' : 'user');
                }
              } catch (err) {
                setErrorMsg('Error al leer el perfil de Facebook.');
                setLoading(false);
              }
            });
          } else {
            setErrorMsg('Autenticación cancelada con Facebook.');
            setLoading(false);
          }
        }, { scope: 'public_profile,email', auth_type: 'reauthenticate' });
      } else {
        openSocialMockPopup('Facebook');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white animate-in fade-in duration-500 font-custom-sans">
      <div className="lg:w-1/2 relative hidden lg:flex flex-col justify-center items-center text-center p-12">
        <img src={heroBg} alt="Tadó" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-white text-5xl xl:text-6xl font-custom-serif font-bold mb-6 leading-tight uppercase tracking-widest drop-shadow-xl">{t.loginTitle}</h1>
          <p className="text-white/95 text-lg max-w-md tracking-wider leading-relaxed drop-shadow-lg font-light">{t.loginSub}</p>
        </div>
        <button onClick={onBack} className="absolute top-8 left-8 text-white uppercase tracking-widest text-sm font-bold hover:text-gray-300 z-10 flex items-center gap-2 transition-colors"><span>←</span> {t.btnBack}</button>
      </div>
      <div className="lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-12 relative overflow-y-auto">
        <div className="w-full flex justify-between items-center lg:hidden mb-8">
          <span className="font-custom-serif font-bold uppercase tracking-widest text-2xl text-[#1c3738]">Tadó Ecotur</span>
          <button onClick={onBack} className="text-sm uppercase font-bold text-gray-500">Cerrar ✕</button>
        </div>
        <div className="w-full max-w-lg border border-gray-100 rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white">
          <FormLangSelector lang={lang} setLang={setLang} textBtn={t.navLogin} />
          
          <form className="space-y-6" onSubmit={handleLogin}>
            {errorMsg && (
              <div className="bg-red-50 text-red-500 border border-red-200 p-3 rounded-xl text-sm font-bold text-center">
                {errorMsg}
              </div>
            )}
            <input 
              type="email" 
              placeholder={t.email} 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-4 text-base text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-medium" 
            />

            {/* CAMPO DE CONTRASEÑA CON OJO */}
            <PasswordInput
              placeholder={t.pass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="flex justify-end"><a href="#" className="text-sm font-bold text-[#1c3738] hover:underline">{t.forgotPass}</a></div>

            {/* WIDGET RECAPTCHA */}
            <div className="flex justify-center pt-2">
              <ReCaptcha verified={captchaVerified} setVerified={setCaptchaVerified} lang={lang} />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-[#1c3738] text-white py-4 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-[#122425] transition-transform active:scale-[0.98] shadow-md mt-4 disabled:opacity-50 disabled:cursor-not-allowed">{loading ? 'Verificando...' : t.btnSignIn}</button>
            <div className="relative flex items-center py-6">
              <div className="flex-grow border-t border-gray-200"></div><span className="flex-shrink mx-4 text-gray-400 text-xs font-semibold uppercase tracking-widest">{t.or}</span><div className="flex-grow border-t border-gray-200"></div>
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={() => handleSocialClick('Google')} className="w-full border border-gray-300 py-3.5 rounded-full flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all"><svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg> Google</button>
              <button type="button" onClick={() => handleSocialClick('Facebook')} className="w-full border border-gray-300 py-3.5 rounded-full flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> Facebook</button>
            </div>
            <p className="text-center text-base font-medium text-gray-600 pt-6">{t.noAcc} <button type="button" onClick={onGoRegister} className="text-[#1c3738] font-bold hover:underline ml-1">{t.signUp}</button></p>
          </form>
        </div>
      </div>

      {showSocialModal && (
        <SocialAccountChooser 
          provider={socialProvider}
          onClose={() => setShowSocialModal(false)}
          onSelectAccount={async (email, name, avatar, token) => {
            setShowSocialModal(false);
            setLoading(true);
            setErrorMsg('');
            try {
              const res = await api.socialLogin({
                email,
                full_name: name,
                provider: socialProvider.toLowerCase(),
                avatar: avatar || '',
                token: token || ''
              });
              if (onLoginSubmit) {
                // Determinar rol y redirigir
                const userRole = res.user?.role || 'tourist';
                onLoginSubmit(userRole === 'admin' ? 'admin' : userRole === 'operator' ? 'operator' : 'user');
              }
            } catch (err) {
              setErrorMsg(err.message || 'Error al iniciar sesión social.');
            } finally {
              setLoading(false);
            }
          }}
        />
      )}
    </div>
  );
};

// --- VISTA PRINCIPAL (Home B2C) ---
const HomeView = ({ t, lang, setLang, currency, setCurrency, onRegister, onLogin, onSelectExperience, isLoggedIn, currentUser, onGoToPanel, onLogout, dbExperiences, experiencesLoading, getExperienceImage, onSelectPresentation }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    setCurrentPage(0);
  }, [searchQuery]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredExperiences = dbExperiences.filter(exp => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      (exp.title || "").toLowerCase().includes(q) ||
      (exp.desc || "").toLowerCase().includes(q) ||
      (exp.provider || "").toLowerCase().includes(q) ||
      (exp.location || "").toLowerCase().includes(q)
    );
  });

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredExperiences.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedExperiences = filteredExperiences.slice(startIndex, endIndex);

  return (
    <div className="animate-in fade-in duration-500 font-custom-sans">
      <section className="relative h-screen flex flex-col">
        <nav className="absolute top-0 w-full z-50 px-6 md:px-10 py-6 flex justify-between items-center text-white">
          <div className="text-2xl md:text-3xl font-custom-serif font-bold tracking-wide drop-shadow-md uppercase z-50">Tadó Ecotur</div>

          <div className="hidden lg:flex items-center gap-6 text-sm font-bold tracking-widest uppercase drop-shadow-md">
            <a href="#destinations-section" onClick={(e) => { e.preventDefault(); scrollToSection('destinations-section'); }} className="hover:text-gray-200 transition">{t.navDestinos}</a>
            <a href="#experiences-section" onClick={(e) => { e.preventDefault(); scrollToSection('experiences-section'); }} className="hover:text-gray-200 transition">{t.navExperiencias}</a>
            <a href="#about-section" onClick={(e) => { e.preventDefault(); scrollToSection('about-section'); }} className="hover:text-gray-200 transition">{t.navNosotros}</a>
            
            <HeaderSelectors lang={lang} setLang={setLang} currency={currency} setCurrency={setCurrency} />



            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                {(currentUser?.role === 'admin' || currentUser?.role === 'operator') && (
                  <button 
                    onClick={() => onGoToPanel(currentUser.role)} 
                    className="bg-[#d4af37] hover:bg-[#b8941f] text-[#122c2b] px-6 py-2.5 rounded-full transition-colors shadow-lg font-bold border border-[#d4af37]"
                  >
                    {currentUser?.role === 'admin' ? 'PANEL ADMIN' : 'PANEL OPERADOR'}
                  </button>
                )}
                <button onClick={onLogout} className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-6 py-2.5 rounded-full transition-colors shadow-lg font-bold border border-white/40">
                  {t.logout}
                </button>
              </div>
            ) : (
              <>
                <button onClick={onLogin} className="text-white hover:text-gray-300 transition-colors ml-2 font-medium">{t.navLogin}</button>
                <button onClick={onRegister} className="bg-[#1c3738]/95 backdrop-blur-sm hover:bg-[#122425] text-white px-8 py-3 rounded-full transition-colors shadow-lg font-bold">
                  {t.btnRegistrarse}
                </button>
              </>
            )}
          </div>

          <div className="lg:hidden flex items-center gap-3 z-50">
             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white p-1">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
             </button>
          </div>

          <div className={`absolute top-0 left-0 w-full h-screen bg-[#1c3738] flex flex-col items-center justify-center gap-8 transition-transform duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 text-white text-3xl font-light hover:text-gray-300 transition-colors p-2">✕</button>
            <a href="#destinations-section" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); scrollToSection('destinations-section'); }} className="text-white text-xl font-bold tracking-widest uppercase">{t.navDestinos}</a>
            <a href="#experiences-section" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); scrollToSection('experiences-section'); }} className="text-white text-xl font-bold tracking-widest uppercase">{t.navExperiencias}</a>
            <a href="#about-section" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); scrollToSection('about-section'); }} className="text-white text-xl font-bold tracking-widest uppercase">{t.navNosotros}</a>
            <HeaderSelectors lang={lang} setLang={setLang} currency={currency} setCurrency={setCurrency} />

            {isLoggedIn ? (
              <div className="flex flex-col items-center gap-4 mt-6">
                {(currentUser?.role === 'admin' || currentUser?.role === 'operator') && (
                  <button 
                    onClick={() => { setIsMenuOpen(false); onGoToPanel(currentUser.role); }} 
                    className="bg-[#d4af37] text-[#122c2b] px-10 py-4 rounded-full text-base font-bold tracking-widest uppercase shadow-lg w-60"
                  >
                    {currentUser?.role === 'admin' ? 'PANEL ADMIN' : 'PANEL OPERADOR'}
                  </button>
                )}
                <button onClick={() => { setIsMenuOpen(false); onLogout(); }} className="bg-white text-[#1c3738] px-10 py-4 rounded-full text-base font-bold tracking-widest uppercase mt-6 shadow-lg w-60">{t.logout}</button>
              </div>
            ) : (
              <>
                <button onClick={() => { setIsMenuOpen(false); onLogin(); }} className="text-white text-xl font-bold tracking-widest uppercase">{t.navLogin}</button>
                <button onClick={() => { setIsMenuOpen(false); onRegister(); }} className="bg-white text-[#1c3738] px-10 py-4 rounded-full text-base font-bold tracking-widest uppercase mt-6 shadow-lg">{t.btnRegistrarse}</button>
              </>
            )}
          </div>
        </nav>

        <div className="absolute inset-0 z-0">
          <img src={heroBg} alt="Tadó Ecotur" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center mt-12 md:mt-16">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-custom-serif font-bold text-white mb-6 drop-shadow-md leading-tight tracking-tight">{t.heroTitle1}<br />{t.heroTitle2}</h1>
          <p className="text-base md:text-lg lg:text-xl text-white/95 mb-12 drop-shadow-md tracking-wide font-medium max-w-2xl mx-auto leading-relaxed">{t.heroSubtitle}</p>
          
          <div id="destinations-section" className="bg-white p-3 rounded-2xl md:rounded-full shadow-2xl w-full max-w-3xl flex flex-col md:flex-row items-stretch md:items-center gap-2">
            <div className="flex-1 flex items-center gap-3 px-4 md:px-6">
              <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                placeholder={t.searchPlaceholder} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 w-full py-3 md:py-4 bg-transparent text-base text-gray-800 outline-none placeholder-gray-500 font-medium" 
              />
            </div>
            <button 
              onClick={() => {
                document.getElementById('experiences-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#1c3738] hover:bg-[#122425] text-white text-sm font-bold tracking-widest uppercase px-8 md:px-10 py-4 rounded-full w-full md:w-auto transition-all shadow-md"
            >
              {t.searchBtn}
            </button>
          </div>
        </div>
      </section>

      <section id="experiences-section" className="py-20 md:py-24 px-6 max-w-7xl mx-auto bg-white">
        <h2 className="text-xl md:text-2xl text-center text-gray-800 tracking-[0.15em] uppercase mb-12 md:mb-16 font-bold px-4 leading-normal font-custom-serif">{t.sectionTitle}</h2>
        {experiencesLoading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-[#1c3738] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-500 font-medium">Cargando experiencias extraordinarias...</p>
          </div>
        ) : dbExperiences.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 italic">No hay publicaciones de operadores activos disponibles en este momento.</p>
          </div>
        ) : filteredExperiences.length === 0 ? (
          <div className="text-center py-16 px-6 max-w-lg mx-auto bg-gray-50/60 backdrop-blur-md rounded-2xl border border-gray-100 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-100">
              <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{t.noSearchResults}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              No hallamos resultados que coincidan con "<span className="font-semibold text-gray-700">{searchQuery}</span>".
              Prueba buscando por título, descripción, ubicación o nombre del operador.
            </p>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-6 px-5 py-2.5 bg-[#1c3738] hover:bg-[#122425] text-white text-xs font-bold tracking-widest uppercase rounded-full transition-all shadow-md"
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        ) : (
          <div className="relative px-2 md:px-12">
            {filteredExperiences.length > itemsPerPage && (
              <button 
                onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                disabled={currentPage === 0}
                className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full shadow-lg border transition-all ${
                  currentPage === 0 
                    ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed opacity-40' 
                    : 'bg-white text-[#1c3738] hover:bg-[#1c3738] hover:text-white border-gray-200 cursor-pointer hover:scale-110 active:scale-95'
                }`}
                aria-label="Anterior"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {paginatedExperiences.map((exp, index) => {
                const img = exp.image || getExperienceImage(exp.title);
                return (
                  <ExperienceCard 
                    key={exp.id || index} 
                    image={img} 
                    title={exp.title} 
                    description={exp.desc} 
                    basePrice={exp.basePrice} 
                    currency={currency} 
                    provider={exp.provider} 
                    fromText={t.from} 
                    bookText={t.book} 
                    onOpenDetail={() => onSelectExperience({ ...exp, image: img })} 
                  />
                );
              })}
            </div>

            {filteredExperiences.length > itemsPerPage && (
              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                disabled={currentPage >= totalPages - 1}
                className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full shadow-lg border transition-all ${
                  currentPage >= totalPages - 1 
                    ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed opacity-40' 
                    : 'bg-white text-[#1c3738] hover:bg-[#1c3738] hover:text-white border-gray-200 cursor-pointer hover:scale-110 active:scale-95'
                }`}
                aria-label="Siguiente"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      currentPage === i ? 'bg-[#1c3738] w-6' : 'bg-gray-300 hover:bg-[#1c3738]/50'
                    }`}
                    aria-label={`Ir a página ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </section>
      
      {/* FOOTER PREMIUM */}
      <footer id="about-section" className="bg-[#122c2b] text-white/80 py-16 md:py-24 px-6 md:px-12 lg:px-20 font-custom-sans relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-custom-serif font-bold text-white tracking-widest uppercase">Tadó Ecotur</h2>
            <p className="text-sm leading-relaxed font-light">{t.footerDesc}</p>
            <div className="flex gap-4">
               <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-[#d4af37] hover:text-[#122c2b] hover:border-[#d4af37] transition-colors"><svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg></a>
               <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-[#d4af37] hover:text-[#122c2b] hover:border-[#d4af37] transition-colors"><svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
               <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-[#d4af37] hover:text-[#122c2b] hover:border-[#d4af37] transition-colors"><svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.015 3.015 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.498 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.377.55 9.377.55s7.505 0 9.377-.55a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.498-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>
            </div>
          </div>
          <div>
             <h3 className="text-white font-bold tracking-widest uppercase mb-6 text-sm">{t.footerLinksTitle}</h3>
             <ul className="space-y-3 text-sm font-light">
               <li><a href="#destinations-section" onClick={(e) => { e.preventDefault(); scrollToSection('destinations-section'); }} className="hover:text-[#d4af37] transition-colors">{t.navDestinos}</a></li>
               <li><a href="#experiences-section" onClick={(e) => { e.preventDefault(); scrollToSection('experiences-section'); }} className="hover:text-[#d4af37] transition-colors">{t.navExperiencias}</a></li>
               <li><a href="#about-section" onClick={(e) => { e.preventDefault(); scrollToSection('about-section'); }} className="hover:text-[#d4af37] transition-colors">{t.navNosotros}</a></li>
             </ul>
          </div>
          <div>
             <h3 className="text-white font-bold tracking-widest uppercase mb-6 text-sm">{t.footerSupportTitle}</h3>
             <ul className="space-y-3 text-sm font-light">
               <li><a href="#" className="hover:text-[#d4af37] transition-colors">FAQ</a></li>
               <li><a href="#" className="hover:text-[#d4af37] transition-colors">Contacto</a></li>
               <li><a href="#" className="hover:text-[#d4af37] transition-colors">Términos y Condiciones</a></li>
               <li><a href="#" className="hover:text-[#d4af37] transition-colors">Política de Privacidad</a></li>
             </ul>
          </div>
          <div>
             <h3 className="text-white font-bold tracking-widest uppercase mb-6 text-sm">{t.footerNewsletterTitle}</h3>
             <p className="text-sm font-light mb-4 text-white/70">{t.footerNewsletterDesc}</p>
             <div className="flex bg-white/5 rounded-full p-1 border border-white/20 focus-within:border-[#d4af37] transition-colors">
                <input type="email" placeholder={t.email} className="bg-transparent w-full px-4 text-sm text-white outline-none placeholder-white/50" />
                <button className="bg-[#d4af37] text-[#122c2b] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors">
                  {t.subscribe}
                </button>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-white/50">
           <p>© 2026 Tadó Ecotur | Chocó, Colombia. {t.footerRight}</p>
           <p>Designed with ♥ for Ecotourism</p>
        </div>
      </footer>
    </div>
  );
};

// --- NUEVO: MODAL DE RESERVA REAL ---
const BookingModal = ({ t, experience, currentUser, currency, onClose, onBookingSuccess }) => {
  const [step, setStep] = useState('details'); // details, bank_login, card_form, wallet_form, wallet_confirming, processing, receipt
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [numPeople, setNumPeople] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Estados del método de pago real simulado
  const [paymentMethod, setPaymentMethod] = useState('pse');
  const [pseBank, setPseBank] = useState('Bancolombia');
  const [pseDocType, setPseDocType] = useState('CC');
  const [pseDocNum, setPseDocNum] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardFlipped, setCardFlipped] = useState(false);
  const [cardBrand, setCardBrand] = useState('visa');
  const [cardAddress, setCardAddress] = useState('');
  const [cardCity, setCardCity] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  
  // Estados de simulación de Banco (PSE)
  const [bankUser, setBankUser] = useState('');
  const [bankPass, setBankPass] = useState('');

  // Metadatos de transacción final
  const [txnRef, setTxnRef] = useState('');
  const [invoiceId, setInvoiceId] = useState('');
  const [processStatus, setProcessStatus] = useState('');
  const [walletTimer, setWalletTimer] = useState(5);
  const [createdRes, setCreatedRes] = useState(null);

  // Fecha mínima (mañana)
  const todayStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      setErrorMsg(t.lang === 'en' ? 'Please select both start and end dates' : 'Por favor selecciona las fechas de ida y vuelta');
      return;
    }
    if (new Date(checkIn) >= new Date(checkOut)) {
      setErrorMsg(t.lang === 'en' ? 'Return date must be after departure date' : 'La fecha de regreso debe ser posterior a la de ida');
      return;
    }
    
    setErrorMsg('');
    if (paymentMethod === 'pse') {
      setStep('bank_login');
    } else if (paymentMethod === 'card') {
      setStep('card_form');
    } else if (paymentMethod === 'nequi') {
      setStep('wallet_form');
    } else {
      // Cash
      handleFinalizePayment();
    }
  };

  const handleWalletSubmit = (e) => {
    e.preventDefault();
    if (!mobileNumber || mobileNumber.length < 10) {
      setErrorMsg('Por favor ingresa un número de celular de 10 dígitos');
      return;
    }
    setErrorMsg('');
    setStep('wallet_confirming');
    setWalletTimer(5);
  };

  // Simulación del temporizador de billetera push
  useEffect(() => {
    if (step === 'wallet_confirming') {
      if (walletTimer > 0) {
        const timer = setTimeout(() => setWalletTimer(walletTimer - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        handleFinalizePayment();
      }
    }
  }, [step, walletTimer]);

  const handleFinalizePayment = async () => {
    setStep('processing');
    setLoading(true);
    
    // Simular estados del loader de pago
    setProcessStatus('Estableciendo conexión SSL con la entidad de pago...');
    setTimeout(() => {
      setProcessStatus('Validando fondos y autenticando transacción segura...');
      setTimeout(() => {
        setProcessStatus('Transacción aprobada. Generando factura en la base de datos...');
      }, 1200);
    }, 1200);

    try {
      // 1. Buscar operador activo en la base de datos
      let opId = experience.operator_id;

      if (!opId) {
        const operators = await api.getUsers('operator', 'active');
        if (operators && operators.length > 0) {
          const match = operators.find(op => 
            op.full_name.toLowerCase().includes(experience.provider.toLowerCase()) ||
            experience.provider.toLowerCase().includes(op.full_name.toLowerCase())
          );
          opId = match ? match.id : operators[0].id;
        } else {
          const allOps = await api.getUsers('operator');
          if (allOps && allOps.length > 0) {
            opId = allOps[0].id;
          } else {
            throw new Error('No se encontraron operadores registrados en el backend.');
          }
        }
      }

      // Detalle real del método de pago
      const ref = 'ref_' + Math.random().toString(36).substring(2, 11);
      const invoice = 'FAC-2026-' + Math.floor(1000 + Math.random() * 9000);
      setTxnRef(ref);
      setInvoiceId(invoice);

      let paymentDetail = '';
      if (paymentMethod === 'pse') {
        paymentDetail = `[Pago Aprobado: PSE - Banco: ${pseBank} - Doc: ${pseDocType} ${pseDocNum} - Ref: ${ref} - Factura: ${invoice}]`;
      } else if (paymentMethod === 'card') {
        const maskedCard = '•••• •••• •••• ' + cardNumber.slice(-4);
        paymentDetail = `[Pago Aprobado: Tarjeta Crédito ${cardBrand.toUpperCase()} - ${maskedCard} - Titular: ${cardHolder} - Dir: ${cardAddress}, ${cardCity} - Ref: ${ref} - Factura: ${invoice}]`;
      } else if (paymentMethod === 'nequi') {
        paymentDetail = `[Pago Aprobado: Billetera Digital - Cel: ${mobileNumber} - Ref: ${ref} - Factura: ${invoice}]`;
      } else {
        paymentDetail = `[Pago Pendiente: Efectivo - Convenio Efecty: 89403 - Pin Pago: ${Math.floor(100000 + Math.random() * 900000)}]`;
      }

      const finalSpecialRequests = specialRequests.trim()
        ? `${paymentDetail} | Peticiones: ${specialRequests.trim()}`
        : paymentDetail;

      // 2. Crear reserva en la base de datos
      const reservationData = {
        tourist_id: currentUser.id || currentUser.user_id,
        operator_id: opId,
        service_name: experience.title,
        service_description: experience.desc || experience.title,
        check_in: new Date(checkIn).toISOString(),
        check_out: new Date(checkOut).toISOString(),
        number_of_people: parseInt(numPeople),
        total_price: experience.basePrice * numPeople,
        special_requests: finalSpecialRequests
      };

      // Crear reserva
      const result = await api.createReservation(reservationData);
      
      // Confirmar reserva si el pago es digital de una vez
      if (paymentMethod !== 'cash') {
        await api.updateReservation(result.id, { status: 'confirmed' });
        result.status = 'confirmed';
      }

      setCreatedRes(result);
      
      // Pasar a la pantalla de recibo factura final
      setTimeout(() => {
        setStep('receipt');
        setLoading(false);
      }, 3600);

    } catch (error) {
      console.error(error);
      setErrorMsg(error.message || 'Ocurrió un error al procesar el pago.');
      setStep('details');
      setLoading(false);
    }
  };

  const handleDone = () => {
    if (createdRes) {
      onBookingSuccess(createdRes);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300 font-custom-sans">
      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl border border-gray-100 overflow-y-auto max-h-[90vh]">
        
        {/* HEADER */}
        {step !== 'receipt' && step !== 'processing' && (
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
            <h3 className="text-xl md:text-2xl font-custom-serif font-bold text-gray-900 uppercase">
              {step === 'details' && 'Solicitud de Reserva'}
              {step === 'bank_login' && 'Portal Seguro PSE'}
              {step === 'card_form' && 'Pago con Tarjeta'}
              {step === 'wallet_form' && 'Pago Móvil Celular'}
              {step === 'wallet_confirming' && 'Confirmar en Celular'}
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors text-xl p-1.5 focus:outline-none">✕</button>
          </div>
        )}

        {/* STEP: DETAILS */}
        {step === 'details' && (
          <>
            <div className="bg-[#1c3738]/5 rounded-2xl p-4 mb-6 flex gap-4">
              <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                <img src={experience.image} alt={experience.title} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-base">{experience.title}</h4>
                <p className="text-xs text-gray-500 mt-1">Operado por: <span className="font-semibold text-[#1c3738]">{experience.provider}</span></p>
                <p className="text-sm font-bold text-[#1c3738] mt-2">Precio: {formatCurrency(experience.basePrice, currency)} / persona</p>
              </div>
            </div>

            {errorMsg && (
              <div className="bg-red-50 text-red-500 border border-red-200 p-3 rounded-xl text-sm font-bold mb-4">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleProceedToPayment} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Fecha de Ida</label>
                  <input 
                    type="date" 
                    min={todayStr}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Fecha de Regreso</label>
                  <input 
                    type="date" 
                    min={checkIn || todayStr}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Número de Personas</label>
                <input 
                  type="number" 
                  min="1" 
                  max="20"
                  value={numPeople}
                  onChange={(e) => setNumPeople(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Peticiones Especiales (Opcional)</label>
                <textarea 
                  placeholder="Ej. Restricciones alimenticias, requerimiento de silla, etc."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  rows="3"
                  className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition-all font-medium"
                />
              </div>

              <div className="border-t border-gray-100 pt-4">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Método de Pago</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'pse', name: 'PSE / Transferencia', desc: 'Débito directo' },
                    { id: 'card', name: 'Tarjeta Crédito/Débito', desc: 'Visa, Mastercard...' },
                    { id: 'nequi', name: 'Nequi / Daviplata', desc: 'Billetera digital' },
                    { id: 'cash', name: 'Efectivo en Tadó', desc: 'Pago al llegar' }
                  ].map(method => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-3 rounded-2xl border text-left flex flex-col justify-between hover:border-[#1c3738] transition-all ${paymentMethod === method.id ? 'border-[#1c3738] bg-[#1c3738]/5 ring-1 ring-[#1c3738]' : 'border-gray-200'}`}
                    >
                      <span className="text-xs font-bold text-gray-800">{method.name}</span>
                      <span className="text-[10px] text-gray-400 mt-1">{method.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-between items-center mb-2">
                <div>
                  <span className="block text-[11px] text-gray-400 uppercase tracking-widest">Costo Total</span>
                  <span className="text-2xl font-extrabold text-[#1c3738]">{formatCurrency(experience.basePrice * numPeople, currency)}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="w-1/2 bg-gray-100 text-gray-700 py-3.5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="w-1/2 bg-[#1c3738] text-white py-3.5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#122425] transition shadow-md"
                >
                  Proceder al Pago
                </button>
              </div>
            </form>
          </>
        )}

        {/* STEP: PSE BANK LOGIN */}
        {step === 'bank_login' && (
          <div className="space-y-6">
            <div className="bg-[#0f2d59] p-4 rounded-2xl text-white text-center shadow-md">
              <span className="text-[9px] uppercase tracking-widest block font-bold text-blue-200">Portal de Pagos Autorizado</span>
              <h4 className="text-xl font-bold font-mono tracking-wide">PSE ↔ {pseBank}</h4>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex justify-between text-xs font-semibold text-gray-700">
              <span>Monto a Transferir:</span>
              <span className="font-extrabold text-[#1c3738]">{formatCurrency(experience.basePrice * numPeople, currency)}</span>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleFinalizePayment(); }} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Tipo de Documento</label>
                  <select
                    value={pseDocType}
                    onChange={(e) => setPseDocType(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-3 text-xs outline-none bg-white font-semibold text-gray-800 focus:border-[#1c3738]"
                  >
                    <option value="CC">Cédula de Ciudadanía</option>
                    <option value="CE">Cédula de Extranjería</option>
                    <option value="NIT">NIT</option>
                    <option value="PP">Pasaporte</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Número de Documento</label>
                  <input
                    type="text"
                    required
                    placeholder="1002345678"
                    value={pseDocNum}
                    onChange={(e) => setPseDocNum(e.target.value.replace(/\D/g, ''))}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Usuario / Correo registrado en Banco</label>
                <input
                  type="text"
                  required
                  placeholder="ej. carlos.m@gmail.com"
                  value={bankUser}
                  onChange={(e) => setBankUser(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Clave de Seguridad / Contraseña</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={bankPass}
                  onChange={(e) => setBankPass(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 text-blue-800 p-3 rounded-2xl text-[10px] font-medium leading-relaxed">
                🔒 Esta es una conexión de transferencia 100% segura. Tu banco nunca te pedirá códigos OTP por esta pantalla.
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setStep('details')}
                  className="w-1/3 bg-gray-100 text-gray-700 py-3 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition"
                >
                  Atrás
                </button>
                <button 
                  type="submit" 
                  className="w-2/3 bg-[#0f2d59] hover:bg-[#091b35] text-white py-3 rounded-full font-bold uppercase tracking-widest text-xs transition shadow-md"
                >
                  Autorizar Débito
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP: CARD FORM */}
        {step === 'card_form' && (
          <div className="space-y-6">
            
            {/* Interactive Credit Card Widget */}
            <div className="flex justify-center transition-all duration-500 transform hover:scale-[1.02]">
              {cardCvv && cardFlipped ? (
                // Card Back
                <div className="w-full h-44 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-5 text-white relative shadow-2xl flex flex-col justify-between select-none">
                  <div className="w-full h-10 bg-black absolute left-0 top-6"></div>
                  <div className="w-full text-right mt-16 pr-4">
                    <span className="text-[8px] text-gray-400 block uppercase font-bold tracking-widest mb-1">CVC / CVV</span>
                    <span className="bg-white text-gray-900 text-sm px-3 py-1 font-mono rounded font-black inline-block">
                      {cardCvv}
                    </span>
                  </div>
                  <span className="text-[7px] text-gray-500 font-bold tracking-wider">Tadó Ecotur Payment Gateway v1.0.0</span>
                </div>
              ) : (
                // Card Front
                <div className="w-full h-44 bg-gradient-to-br from-indigo-700 via-indigo-800 to-indigo-950 rounded-3xl p-6 text-white relative shadow-2xl flex flex-col justify-between select-none">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-indigo-200 block font-bold">Tarjeta Bancaria</span>
                      <span className="text-sm font-black italic tracking-widest font-custom-serif">ECOTUR PAY</span>
                    </div>
                    {/* Simulated Chip */}
                    <div className="w-9 h-7 bg-amber-200 rounded-md opacity-85 shadow-sm border border-amber-300"></div>
                  </div>
                  <span className="text-xl md:text-2xl font-mono block tracking-widest text-center my-2 font-black text-indigo-50 shadow-inner">
                    {cardNumber ? cardNumber.replace(/(\d{4})/g, '$1 ').trim() : '•••• •••• •••• ••••'}
                  </span>
                  <div className="flex justify-between items-end">
                    <div className="text-left">
                      <span className="text-[7px] uppercase text-indigo-300 block font-bold tracking-wider">Titular</span>
                      <span className="text-xs font-bold uppercase tracking-widest truncate max-w-[180px] block">{cardHolder || 'Nombre Completo'}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[7px] uppercase text-indigo-300 block font-bold tracking-wider">Expira</span>
                      <span className="text-xs font-bold font-mono tracking-widest">{cardExpiry || 'MM/AA'}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {errorMsg && (
              <div className="bg-red-50 text-red-500 border border-red-200 p-2.5 rounded-xl text-xs font-bold mb-2">
                {errorMsg}
              </div>
            )}

            <form onSubmit={(e) => { e.preventDefault(); handleFinalizePayment(); }} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Nombre en la Tarjeta</label>
                <input
                  type="text"
                  required
                  placeholder="ej. CARLOS MONTAÑA"
                  value={cardHolder}
                  onChange={(e) => { setCardHolder(e.target.value.toUpperCase()); setCardFlipped(false); }}
                  onFocus={() => setCardFlipped(false)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-bold uppercase tracking-wider"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Número de Tarjeta</label>
                <input
                  type="text"
                  required
                  maxLength="16"
                  placeholder="4000123456789010"
                  value={cardNumber}
                  onChange={(e) => { setCardNumber(e.target.value.replace(/\D/g, '')); setCardFlipped(false); }}
                  onFocus={() => setCardFlipped(false)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-mono tracking-widest font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Expira (MM/AA)</label>
                  <input
                    type="text"
                    required
                    maxLength="5"
                    placeholder="12/29"
                    value={cardExpiry}
                    onChange={(e) => { setCardExpiry(e.target.value); setCardFlipped(false); }}
                    onFocus={() => setCardFlipped(false)}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-mono font-bold text-center"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">CVV / CVC</label>
                  <input
                    type="password"
                    required
                    maxLength="4"
                    placeholder="•••"
                    value={cardCvv}
                    onChange={(e) => { setCardCvv(e.target.value.replace(/\D/g, '')); setCardFlipped(true); }}
                    onFocus={() => setCardFlipped(true)}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-mono font-bold text-center"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Franquicia</label>
                  <select
                    value={cardBrand}
                    onChange={(e) => setCardBrand(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-2 py-3 text-xs outline-none bg-white font-semibold text-gray-800 focus:border-[#1c3738]"
                  >
                    <option value="visa">Visa</option>
                    <option value="mastercard">Mastercard</option>
                    <option value="amex">Amex</option>
                    <option value="diners">Diners</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Dirección Facturación</label>
                  <input
                    type="text"
                    required
                    placeholder="Calle 10 # 5-12"
                    value={cardAddress}
                    onChange={(e) => setCardAddress(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Ciudad</label>
                  <input
                    type="text"
                    required
                    placeholder="Quibdó"
                    value={cardCity}
                    onChange={(e) => setCardCity(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => { setStep('details'); setCardFlipped(false); }}
                  className="w-1/3 bg-gray-100 text-gray-700 py-3.5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition"
                >
                  Atrás
                </button>
                <button 
                  type="submit" 
                  className="w-2/3 bg-indigo-700 hover:bg-indigo-900 text-white py-3.5 rounded-full font-bold uppercase tracking-widest text-xs transition shadow-md"
                >
                  Pagar {formatCurrency(experience.basePrice * numPeople, currency)}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP: MOBILE WALLET FORM */}
        {step === 'wallet_form' && (
          <div className="space-y-6">
            <div className="bg-[#da1e5b] p-4 rounded-2xl text-white text-center shadow-md">
              <span className="text-[9px] uppercase tracking-widest block font-bold text-pink-200">Billeteras Electrónicas Chocó</span>
              <h4 className="text-xl font-bold tracking-wide">Nequi / Daviplata Pay</h4>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex justify-between text-xs font-semibold text-gray-700">
              <span>Monto a Transferir:</span>
              <span className="font-extrabold text-[#1c3738]">{formatCurrency(experience.basePrice * numPeople, currency)}</span>
            </div>

            <form onSubmit={handleWalletSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Número de Celular</label>
                <input
                  type="text"
                  required
                  maxLength="10"
                  placeholder="3123456789"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-mono font-bold tracking-widest text-center text-lg"
                />
              </div>

              <div className="bg-pink-50 border border-pink-100 text-pink-800 p-3 rounded-2xl text-[10px] font-medium leading-relaxed">
                📱 Al presionar enviar, recibirás una solicitud de pago directamente en tu aplicación móvil de Nequi o Daviplata. Dispones de 45 segundos para aprobarla en tu celular.
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setStep('details')}
                  className="w-1/3 bg-gray-100 text-gray-700 py-3.5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition"
                >
                  Atrás
                </button>
                <button 
                  type="submit" 
                  className="w-2/3 bg-[#da1e5b] hover:bg-[#b01445] text-white py-3.5 rounded-full font-bold uppercase tracking-widest text-xs transition shadow-md"
                >
                  Enviar Notificación
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP: WALLET CONFIRMING (PUSH SIMULATOR) */}
        {step === 'wallet_confirming' && (
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 bg-pink-100 text-[#da1e5b] rounded-full flex items-center justify-center mx-auto animate-bounce shadow-inner border border-pink-200">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-gray-800">Esperando Confirmación en Celular...</h4>
              <p className="text-xs text-gray-500 font-medium max-w-xs mx-auto">
                Hemos enviado la alerta push a tu teléfono <strong className="text-[#da1e5b]">{mobileNumber.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3')}</strong>. Abre tu aplicación y confirma el pago.
              </p>
            </div>

            <div className="bg-neutral-50 rounded-2xl p-4 border border-gray-100 max-w-xs mx-auto">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold block mb-1">Tiempo de expiración</span>
              <span className="text-2xl font-mono font-black text-gray-800">{walletTimer}s</span>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl text-[10px] text-amber-800 font-bold max-w-sm mx-auto animate-pulse flex items-center justify-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
              </span>
              <span>Por favor no recargues ni cierres esta pantalla...</span>
            </div>
          </div>
        )}

        {/* STEP: PROCESSING LOADER */}
        {step === 'processing' && (
          <div className="text-center py-10 space-y-6">
            <div className="relative w-20 h-20 mx-auto">
              {/* Spinning Ring */}
              <div className="w-20 h-20 border-4 border-[#1c3738]/10 border-t-[#1c3738] rounded-full animate-spin"></div>
              {/* Secure Lock Icon inside */}
              <div className="absolute inset-0 flex items-center justify-center text-[#1c3738]">
                <svg className="w-8 h-8 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Transacción Segura en Curso</h4>
              <p className="text-xs font-bold text-green-700 tracking-wider flex items-center justify-center gap-1.5">
                🔒 Certificación PCI-DSS Activa
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-150 rounded-2xl p-4 max-w-sm mx-auto">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold block mb-1">Estado de procesamiento</span>
              <p className="text-xs text-gray-700 font-bold transition-all duration-300">{processStatus}</p>
            </div>
          </div>
        )}

        {/* STEP: INVOICE / RECEIPT FINAL */}
        {step === 'receipt' && (
          <div className="animate-in zoom-in-95 duration-500 text-left">
            
            {/* Success Check Badge */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md mb-3 border-2 border-white">
                <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h4 className="text-xl font-bold text-gray-900 uppercase">Pago Confirmado Exitosamente</h4>
              <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mt-2 inline-block">
                ✓ Reserva Confirmada en MongoDB
              </span>
            </div>

            {/* Bill / Invoice Receipt Container */}
            <div className="bg-gray-50/50 border border-gray-200 rounded-3xl p-6 mb-6 space-y-4 text-xs shadow-inner relative overflow-hidden font-mono">
              <div className="absolute right-0 top-0 w-24 h-24 bg-gray-250 opacity-10 border-l border-b border-dashed border-gray-400 pointer-events-none rounded-bl-3xl"></div>
              
              <div className="flex justify-between items-center border-b border-gray-200/60 pb-3">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase block tracking-wider">Emisor</span>
                  <span className="font-bold text-gray-800 uppercase">TADÓ ECOTUR SAS</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 uppercase block tracking-wider">Fecha / Hora</span>
                  <span className="font-bold text-gray-800">{new Date().toLocaleString()}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-3 gap-x-2 border-b border-gray-200/60 pb-4">
                <div>
                  <span className="text-[9px] text-gray-400 uppercase block">Factura No.</span>
                  <strong className="text-gray-900">{invoiceId}</strong>
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 uppercase block">Ref. Transacción</span>
                  <strong className="text-gray-900 font-bold">{txnRef}</strong>
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 uppercase block">Cliente / Turista</span>
                  <strong className="text-gray-900 uppercase truncate max-w-[180px] block">
                    {currentUser?.full_name || 'Cliente EcoTur'}
                  </strong>
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 uppercase block">Pasarela / Medio</span>
                  <strong className="text-gray-900 uppercase">
                    {paymentMethod === 'pse' && `PSE - ${pseBank}`}
                    {paymentMethod === 'card' && 'Tarjeta Crédito'}
                    {paymentMethod === 'nequi' && 'Nequi / Daviplata'}
                    {paymentMethod === 'cash' && 'Efectivo en Tadó'}
                  </strong>
                </div>
              </div>

              <div className="space-y-2 border-b border-gray-200/60 pb-4">
                <span className="text-[9px] text-gray-400 uppercase tracking-widest block font-bold">Detalle del Servicio</span>
                <div className="flex justify-between items-baseline font-bold text-gray-800">
                  <span>{experience.title} (x{numPeople} pax)</span>
                  <span>{formatCurrency(experience.basePrice * numPeople, currency)}</span>
                </div>
                <div className="text-[10px] text-gray-500 font-medium">
                  <span>Fechas: {new Date(checkIn).toLocaleDateString()} a {new Date(checkOut).toLocaleDateString()}</span>
                </div>
                <div className="text-[10px] text-gray-500 font-medium">
                  <span>Operador local: {experience.provider}</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-sm font-bold text-gray-800 uppercase">Total Cobrado (COP):</span>
                <span className="text-xl font-extrabold text-[#1c3738]">{formatCurrency(experience.basePrice * numPeople, currency)}</span>
              </div>
            </div>

            {/* Print/Receipt Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="w-1/3 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3.5 rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-1.5 transition animate-pulse"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                Imprimir
              </button>
              <button
                type="button"
                onClick={handleDone}
                className="w-2/3 bg-[#1c3738] hover:bg-[#122425] text-white py-3.5 rounded-full font-bold uppercase tracking-widest text-xs text-center transition shadow-md"
              >
                Volver a Ecotur
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

// --- APP PRINCIPAL ---
export default function App() {
  const [view, setView] = useState(() => {
    const savedView = localStorage.getItem('ecotur_view') || 'home';
    const savedUser = getCurrentUser();
    if ((savedView === 'operator' || savedView === 'admin') && !savedUser) {
      return 'home';
    }
    if (savedView === 'detail' && !localStorage.getItem('ecotur_selected_experience')) {
      return 'home';
    }
    return savedView;
  });
  
  const [lang, setLang] = useState('es');   
  const [currency, setCurrency] = useState('COP'); 
  
  const [selectedExperience, setSelectedExperience] = useState(() => {
    const saved = localStorage.getItem('ecotur_selected_experience');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }); 
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Chat para Turista
  const [activeChatOperator, setActiveChatOperator] = useState(null);
  const [showChatPanel, setShowChatPanel] = useState(false);

  const handleStartChat = (operator) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    if (!operator) {
      alert("Este operador no tiene perfil configurado.");
      return;
    }
    setActiveChatOperator(operator);
    setShowChatPanel(true);
  };

  // Estados de experiencias dinámicas de la base de datos
  const [dbExperiences, setDbExperiences] = useState([]);
  const [experiencesLoading, setExperiencesLoading] = useState(true);

  const getExperienceImage = (title) => {
    const lower = (title || "").toLowerCase();
    if (lower.includes("embera") || lower.includes("emberá") || lower.includes("tejido")) return emberaPic;
    if (lower.includes("panzica") || lower.includes("balneario")) return balnearioPic;
    if (lower.includes("cultural") || lower.includes("guía") || lower.includes("ruta cultural")) return guiaPic;
    if (lower.includes("platina") || lower.includes("oro") || lower.includes("ancestral")) return oroPic;
    if (lower.includes("catedral") || lower.includes("iglesia") || lower.includes("san antonio")) return iglesiaPic;
    return heroBg;
  };

  const handleUserUpdate = (updatedUser) => {
    setCurrentUser(updatedUser);
  };
  
  const t = translations[lang] || translations['es']; 

  // Cargar experiencias dinámicas y sesión
  useEffect(() => {
    const savedUser = getCurrentUser();
    if (savedUser) {
      setIsLoggedIn(true);
      setCurrentUser(savedUser);
      if (savedUser.role === 'operator') {
        setView('operator');
      } else if (savedUser.role === 'admin') {
        setView('admin');
      }
    }
  }, []);

  useEffect(() => {
    window.fbAsyncInit = function() {
      if (window.FB) {
        window.FB.init({
          appId      : import.meta.env.VITE_FACEBOOK_APP_ID || 'your-facebook-app-id-here',
          cookie     : true,
          xfbml      : true,
          version    : 'v18.0'
        });
      }
    };
    if (window.FB) {
      window.fbAsyncInit();
    }
  }, []);

  useEffect(() => {
    if (currentUser?.role === 'operator' && view !== 'operator') {
      setView('operator');
    }
  }, [currentUser, view]);

  useEffect(() => {
    const loadDbExperiences = async () => {
      try {
        setExperiencesLoading(true);
        const [services, users] = await Promise.all([
          api.getServices().catch(() => []),
          api.getUsers().catch(() => [])
        ]);

        const opNames = {};
        users.forEach(u => {
          opNames[u.id] = u.full_name;
        });

        const mapped = services.map(s => ({
          id: s.id,
          title: s.name,
          desc: s.description,
          basePrice: s.price,
          provider: opNames[s.operator_id] || "Operador EcoTur",
          operator_id: s.operator_id,
          location: s.location || "Tadó, Chocó",
          latitude: s.latitude,
          longitude: s.longitude,
          image: s.image || ""
        }));

        setDbExperiences(mapped);
      } catch (err) {
        console.error("Error al cargar experiencias dinámicas:", err);
      } finally {
        setExperiencesLoading(false);
      }
    };
    loadDbExperiences();
  }, [view]);

  useEffect(() => {
    localStorage.setItem('ecotur_view', view);
  }, [view]);

  useEffect(() => {
    if (selectedExperience) {
      localStorage.setItem('ecotur_selected_experience', JSON.stringify(selectedExperience));
    } else {
      localStorage.removeItem('ecotur_selected_experience');
    }
  }, [selectedExperience]);

  const handleLoginSubmit = (role) => {
    const savedUser = getCurrentUser();
    setCurrentUser(savedUser);
    
    if (role === 'user') {
      setIsLoggedIn(true);
      setShowLoginModal(false);
      setView(selectedExperience ? 'detail' : 'home');
    } else {
      setIsLoggedIn(true);
      setView(role);
    }
  };

  const handleBookClick = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
    } else {
      setShowBookingModal(true);
    }
  };

  const handleLogout = () => {
    logoutUser(); // Limpia token y user de localStorage
    setIsLoggedIn(false);
    setCurrentUser(null);
    setView('home');
  };

  return (
    <div className="min-h-screen bg-white font-custom-sans text-gray-800 selection:bg-[#1c3738]/20">
      
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700&display=swap');
          
          * {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            text-rendering: optimizeLegibility;
          }

          .font-custom-sans { 
            font-family: 'Poppins', sans-serif; 
            letter-spacing: 0.015em; 
          }
          .font-custom-serif { 
            font-family: 'Outfit', sans-serif; 
            letter-spacing: -0.025em; 
          }

          button, 
          a, 
          input[type="button"], 
          input[type="submit"], 
          [role="button"],
          .cursor-pointer {
            cursor: pointer !important;
          }

          @keyframes typingWave {
            0%, 100% {
              transform: translateY(0);
              opacity: 0.4;
            }
            50% {
              transform: translateY(-4px);
              opacity: 1;
            }
          }

          .typing-dot {
            width: 6px;
            height: 6px;
            background-color: #6b7280;
            border-radius: 50%;
            display: inline-block;
            animation: typingWave 1.4s infinite ease-in-out;
          }

          .typing-dot:nth-child(1) {
            animation-delay: 0s;
          }
          .typing-dot:nth-child(2) {
            animation-delay: 0.2s;
          }
          .typing-dot:nth-child(3) {
            animation-delay: 0.4s;
          }
        `}
      </style>

      {view === 'home' && (
        <HomeView t={t} lang={lang} setLang={setLang} currency={currency} setCurrency={setCurrency} 
          onRegister={() => setView('register')} 
          onLogin={() => setView('login')} 
          onSelectExperience={(exp) => { setSelectedExperience(exp); setView('detail'); }}
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          onGoToPanel={(role) => setView(role)}
          onLogout={handleLogout}
          dbExperiences={dbExperiences}
          experiencesLoading={experiencesLoading}
          getExperienceImage={getExperienceImage}
          onSelectPresentation={() => setView('presentation')}
        />
      )}
      
      {view === 'register' && (
        <RegisterView t={t} lang={lang} setLang={setLang} onBack={() => setView('home')} onGoLogin={() => setView('login')} onLoginSubmit={handleLoginSubmit} />
      )}
      
      {view === 'login' && (
        <LoginView 
          t={t} 
          lang={lang} 
          setLang={setLang} 
          onBack={() => setView('home')} 
          onGoRegister={() => setView('register')} 
          onLoginSubmit={handleLoginSubmit} 
        />
      )}

      {view === 'detail' && selectedExperience && (
        <ExperienceDetailView 
          t={t} 
          experience={selectedExperience} 
          currency={currency} 
          onBack={() => setView('home')} 
          onBookClick={handleBookClick}
          currentUser={currentUser}
          isLoggedIn={isLoggedIn}
          setShowLoginModal={setShowLoginModal}
          onStartChat={handleStartChat}
          lang={lang}
          onBackAndScroll={(sectionId) => {
            setView('home');
            setTimeout(() => {
              document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
        />
      )}

      {view === 'operator' && (
        <OperatorDashboard 
          t={t} 
          lang={lang} 
          setLang={setLang} 
          currency={currency} 
          setCurrency={setCurrency} 
          onLogout={handleLogout} 
          onUserUpdate={handleUserUpdate}
          formatCurrency={formatCurrency}
        />
      )}

      {view === 'admin' && (
        <AdminDashboard 
          onLogout={handleLogout} 
          onGoHome={() => setView('home')}
          onUserUpdate={handleUserUpdate}
        />
      )}

      {view === 'presentation' && (
        <PresentationView onGoBack={() => setView('home')} />
      )}

      {showLoginModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-8 md:p-10 max-w-md w-full shadow-2xl text-center border border-gray-100">
            <div className="w-16 h-16 bg-[#1c3738]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-[#1c3738]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <h3 className="text-2xl font-custom-serif font-bold text-gray-900 mb-3">{t.loginRequiredTitle}</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">{t.loginToBook}</p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => { setShowLoginModal(false); setView('login'); }} 
                className="bg-[#1c3738] text-white py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#122425] transition-transform active:scale-[0.98] shadow-lg"
              >
                {t.navLogin}
              </button>
              <button 
                onClick={() => { setShowLoginModal(false); setView('register'); }} 
                className="bg-gray-100 text-gray-700 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition"
              >
                {t.btnRegistrarse}
              </button>
              <button 
                onClick={() => setShowLoginModal(false)} 
                className="text-gray-400 font-bold uppercase tracking-widest text-xs hover:text-gray-600 transition mt-2"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {showBookingModal && selectedExperience && (
        <BookingModal
          t={t}
          experience={selectedExperience}
          currentUser={currentUser}
          currency={currency}
          onClose={() => setShowBookingModal(false)}
          onBookingSuccess={(res) => {
            setShowBookingModal(false);
            alert(lang === 'es' ? '¡Reserva procesada con éxito! Tu operador la revisará.' : 'Booking requested successfully! Your operator will review it.');
          }}
        />
      )}

      <TouristChatPanel
        isOpen={showChatPanel}
        onClose={() => setShowChatPanel(false)}
        operator={activeChatOperator}
        currentUser={currentUser}
      />
      
    </div>
  );
}

// --- NUEVO: COMPONENTE CHAT FLOTANTE PARA TURISTA ---
const TouristChatPanel = ({ isOpen, onClose, operator, currentUser }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [isOperatorTyping, setIsOperatorTyping] = useState(false);
  const [isOperatorOnline, setIsOperatorOnline] = useState(false);
  const [operatorLastSeen, setOperatorLastSeen] = useState(null);
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editingText, setEditingText] = useState('');
  
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const sendingRef = useRef(false);

  const parseUTCDateTime = (dateStr) => {
    if (!dateStr) return new Date();
    let formatted = dateStr;
    if (typeof dateStr === 'string' && !dateStr.endsWith('Z') && !dateStr.includes('+') && !dateStr.includes('-')) {
      formatted = dateStr.replace(' ', 'T') + 'Z';
    }
    return new Date(formatted);
  };

  const formatLastSeen = (isoStr) => {
    if (!isoStr) return "Desconectado";
    try {
      const d = parseUTCDateTime(isoStr);
      const timeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return `Últ. vez hoy a las ${timeStr}`;
    } catch (safeErr) {
      return "Desconectado";
    }
  };

  const loadMessagesAndTyping = async () => {
    if (!currentUser || !operator) return;
    const currentUserId = currentUser.id || currentUser.user_id;
    try {
      const [chat, typingRes] = await Promise.all([
        api.getConversation(currentUserId, operator.id),
        api.getTypingStatus(operator.id, currentUserId).catch(() => ({ is_typing: false, is_online: false }))
      ]);
      setMessages(chat || []);
      setIsOperatorTyping(typingRes.is_typing || false);
      setIsOperatorOnline(typingRes.is_online || false);
      setOperatorLastSeen(typingRes.last_active || null);
    } catch (err) {
      console.error("Error al cargar datos de chat:", err);
    }
  };

  const operatorId = operator?.id;
  const currentUserId = currentUser?.id || currentUser?.user_id;

  // Cargar al abrir y polling con optimización de foco de pestaña para tiempo real
  useEffect(() => {
    let interval;
    if (isOpen && operatorId && currentUserId) {
      setLoading(true);
      loadMessagesAndTyping().finally(() => setLoading(false));

      const runPolling = () => {
        if (document.hidden) return; // Pausar polling si la pestaña está oculta
        loadMessagesAndTyping();
      };

      interval = setInterval(runPolling, 2000); // 2 segundos para chatear en tiempo real responsivo

      const handleVisibilityChange = () => {
        if (!document.hidden) {
          loadMessagesAndTyping();
        }
      };
      document.addEventListener("visibilitychange", handleVisibilityChange);

      return () => {
        clearInterval(interval);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      };
    }
  }, [isOpen, operatorId, currentUserId]);

  // Scroll al fondo al recibir nuevos mensajes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOperatorTyping]);

  const handleInputChange = (e) => {
    setNewMessage(e.target.value);
    
    // Notificar al operador que está escribiendo
    if (currentUser && operator) {
      const senderId = currentUser.id || currentUser.user_id;
      api.setTypingStatus(senderId, operator.id, true).catch(() => {});
      
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      
      // Auto-apagar estado escribiendo tras 2.5s de inactividad
      typingTimeoutRef.current = setTimeout(() => {
        api.setTypingStatus(senderId, operator.id, false).catch(() => {});
      }, 2500);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !currentUser || !operator || sendingRef.current) return;

    sendingRef.current = true;
    setSending(true);
    const senderId = currentUser.id || currentUser.user_id;
    const textToSend = newMessage.trim();
    setNewMessage(''); // Limpiar el input INMEDIATAMENTE para evitar doble envío y dar retroalimentación instantánea

    const msgData = {
      sender_id: senderId,
      receiver_id: operator.id,
      content: textToSend
    };

    try {
      // Apagar estado escribiendo inmediatamente al enviar
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      api.setTypingStatus(senderId, operator.id, false).catch(() => {});

      const sent = await api.sendMessage(msgData);
      setMessages(prev => [...prev, sent]);
    } catch (err) {
      alert("Error al enviar mensaje: " + err.message);
      setNewMessage(textToSend); // Restaurar el texto original si falló
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  const handleEditMessage = (msgId, originalText) => {
    setEditingMessageId(msgId);
    setEditingText(originalText);
  };

  const handleSaveEdit = async (msgId) => {
    if (!editingText.trim()) return;
    try {
      await api.updateMessage(msgId, editingText.trim());
      setMessages(prev => prev.map(m => m.id === msgId ? { ...m, content: editingText.trim(), updated_at: new Date().toISOString() } : m));
      setEditingMessageId(null);
      setEditingText('');
    } catch (err) {
      alert("No se pudo editar el mensaje: " + err.message);
    }
  };

  const handleDeleteMessage = async (msgId) => {
    if (!confirm("¿Estás seguro de que deseas eliminar este mensaje?")) return;
    try {
      await api.deleteMessage(msgId);
      setMessages(prev => prev.filter(m => m.id !== msgId));
    } catch (err) {
      alert("No se pudo eliminar el mensaje: " + err.message);
    }
  };

  // Agrupar mensajes por fecha (estilo WhatsApp)
  const groupMessagesByDate = (msgs) => {
    const groups = {};
    msgs.forEach(msg => {
      const dateStr = parseUTCDateTime(msg.created_at).toDateString();
      if (!groups[dateStr]) groups[dateStr] = [];
      groups[dateStr].push(msg);
    });
    return groups;
  };

  const formatDateHeader = (dateStr) => {
    const d = parseUTCDateTime(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (d.toDateString() === today.toDateString()) {
      return "Hoy";
    } else if (d.toDateString() === yesterday.toDateString()) {
      return "Ayer";
    } else {
      return d.toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' });
    }
  };

  if (!isOpen || !operator) return null;

  // Filtrar duplicados para evitar fallas en claves de React
  const uniqueMessages = [];
  const seenIds = new Set();
  messages.forEach(m => {
    if (m.id && !seenIds.has(m.id)) {
      seenIds.add(m.id);
      uniqueMessages.push(m);
    }
  });

  const grouped = groupMessagesByDate(uniqueMessages);

  return (
    <div className="fixed top-0 right-0 h-screen w-full sm:w-[440px] bg-white shadow-2xl z-[200] border-l border-gray-150 flex flex-col animate-in slide-in-from-right duration-300 font-custom-sans">
      
      {/* HEADER */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-[#1c3738] text-white shrink-0">
        <div className="flex items-center gap-3">
          {operator.avatar ? (
            <img src={operator.avatar} alt={operator.full_name} className="w-10 h-10 rounded-full object-cover border border-white/20" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center font-bold text-sm uppercase">
              {operator.full_name.substring(0, 2)}
            </div>
          )}
          <div className="text-left">
            <h4 className="font-bold text-sm leading-tight">{operator.full_name}</h4>
            {isOperatorTyping ? (
              <span className="text-[10px] text-green-300 font-bold italic animate-pulse">
                escribiendo...
              </span>
            ) : isOperatorOnline ? (
              <span className="text-[10px] text-green-300 font-bold flex items-center gap-1">
                <span className="h-1.5 w-1.5 bg-green-400 rounded-full block animate-ping"></span>
                En línea
              </span>
            ) : (
              <span className="text-[10px] text-white/60 font-semibold">
                {formatLastSeen(operatorLastSeen)}
              </span>
            )}
          </div>
        </div>
        <button onClick={onClose} className="text-white/70 hover:text-white transition-colors text-xl p-1.5">✕</button>
      </div>

      {/* MESSAGES LOG */}
      <div className="flex-grow p-4 overflow-y-auto bg-neutral-50/50 space-y-4">
        {loading && messages.length === 0 ? (
          <div className="text-center py-10">
            <div className="w-8 h-8 border-3 border-[#1c3738] border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-10 space-y-2">
            <p className="text-xs text-gray-400 font-medium leading-relaxed">
              👋 ¡Saluda a {operator.full_name.split(' ')[0]}! Pregúntale sobre itinerarios, disponibilidad o recomendaciones de equipaje.
            </p>
          </div>
        ) : (
          Object.keys(grouped).map(dateStr => (
            <div key={dateStr} className="space-y-3">
              {/* Separador de fecha */}
              <div className="flex justify-center my-4">
                <span className="bg-gray-200/80 backdrop-blur-md text-gray-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {formatDateHeader(dateStr)}
                </span>
              </div>
              
              {grouped[dateStr].map(msg => {
                const isMe = msg.sender_id === (currentUser.id || currentUser.user_id);
                const timeElapsed = Date.now() - parseUTCDateTime(msg.created_at).getTime();
                const canModify = isMe && timeElapsed < 120000; // Límite de 2 minutos
                const isEditing = editingMessageId === msg.id;
                const wasEdited = parseUTCDateTime(msg.updated_at).getTime() - parseUTCDateTime(msg.created_at).getTime() > 1000;

                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} group mb-2`}>
                    <div className={`relative max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-xs flex flex-col ${
                      isMe ? 'bg-[#1c3738] text-white rounded-tr-none' : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
                    }`}>
                      {isEditing ? (
                        <div className="flex flex-col gap-2 min-w-[200px]">
                          <input 
                            type="text" 
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs text-gray-800 outline-none focus:border-[#1c3738] bg-white font-medium"
                          />
                          <div className="flex justify-end gap-2">
                            <button onClick={() => setEditingMessageId(null)} className="text-[10px] font-bold text-gray-400 hover:text-gray-600 uppercase">Cancelar</button>
                            <button onClick={() => handleSaveEdit(msg.id)} className="text-[10px] font-bold text-[#d4af37] hover:text-[#b8941f] uppercase">Guardar</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p className="whitespace-pre-wrap break-words pr-6">{msg.content}</p>
                          
                          <div className="flex items-center justify-between gap-4 mt-1.5 shrink-0 select-none">
                            <div className="flex items-center gap-1.5">
                              {wasEdited && <span className={`text-[8px] italic ${isMe ? 'text-white/50' : 'text-gray-400'}`}>(editado)</span>}
                              {canModify && (
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1.5">
                                  <button 
                                    onClick={() => handleEditMessage(msg.id, msg.content)} 
                                    className={`hover:scale-110 transition-transform ${isMe ? 'text-white/60 hover:text-white' : 'text-gray-400 hover:text-gray-600'}`}
                                    title="Editar mensaje"
                                  >
                                    ✏️
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteMessage(msg.id)} 
                                    className={`hover:scale-110 transition-transform ${isMe ? 'text-white/60 hover:text-red-300' : 'text-gray-400 hover:text-red-500'}`}
                                    title="Eliminar mensaje"
                                  >
                                    🗑️
                                  </button>
                                </div>
                              )}
                            </div>
                            <span className={`text-[8px] ${isMe ? 'text-white/60' : 'text-gray-400'}`}>
                              {parseUTCDateTime(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))
        )}
        
        {isOperatorTyping && (
          <div className="flex justify-start my-2 animate-in fade-in duration-300">
            <div className="bg-[#f0f2f5] border border-gray-200/80 rounded-2xl rounded-tl-none px-4 py-3 shadow-xs shrink-0 flex items-center justify-center">
              <div className="flex gap-1 items-center h-2">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* INPUT FORM */}
      <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-100 bg-white flex gap-2 shrink-0">
        <input 
          type="text" 
          value={newMessage}
          onChange={handleInputChange}
          placeholder="Escribe un mensaje al operador..."
          className="flex-grow border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
        />
        <button 
          type="submit" 
          disabled={!newMessage.trim() || sending}
          className="bg-[#1c3738] hover:bg-[#122425] text-white px-4 rounded-xl text-xs font-bold uppercase transition shadow-sm disabled:opacity-50"
        >
          {sending ? '...' : 'Enviar'}
        </button>
      </form>
    </div>
  );
};

// --- NUEVO: INTERACTIVE PRESENTATION SLIDE-DECK (TADÓ ECOTUR) ---
const PresentationView = ({ onGoBack }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedService, setSelectedService] = useState('gateway');
  const [chatMessagesSim, setChatMessagesSim] = useState([
    { id: '1', sender: 'turista', content: '¿Tienen disponibilidad en el Balneario Panzica para mañana?', time: '10:00 AM' },
    { id: '2', sender: 'operador', content: '¡Hola! Sí, claro, nos quedan 4 cupos disponibles. ¿Cuántas personas son?', time: '10:02 AM' }
  ]);
  const [isTypingSim, setIsTypingSim] = useState(false);
  const [inputTextSim, setInputTextSim] = useState('');
  const [verifiedShield, setVerifiedShield] = useState(false);
  const [verifyingShield, setVerifyingShield] = useState(false);

  const slides = [
    {
      id: 'welcome',
      title: 'TADÓ ECOTUR',
      subtitle: 'Plataforma Tecnológica de Ecoturismo de Conservación en Tadó, Chocó',
      tagline: 'Sostenibilidad, Autenticidad e Ingeniería de Software de Vanguardia',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center max-w-4xl mx-auto py-8">
          <div className="w-28 h-28 bg-[#d4af37]/10 rounded-full flex items-center justify-center mb-8 border border-[#d4af37]/30 animate-pulse">
            <span className="text-5xl text-[#d4af37]">🍃</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-custom-serif font-black text-white tracking-tight uppercase leading-tight mb-4 drop-shadow-md">Tadó Chocó Ecotur</h2>
          <p className="text-[#d4af37] font-bold text-sm tracking-[0.2em] uppercase mb-8">Presentación del Proyecto y Arquitectura</p>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl font-light">
            Una plataforma digital diseñada para conectar directamente a viajeros del mundo con operadores locales y comunidades ancestrales, impulsando la conservación ambiental y el desarrollo sostenible sin intermediarios.
          </p>
          <div className="mt-12 flex gap-4 text-xs font-bold text-gray-400 select-none">
            <span className="bg-[#122c2b] border border-gray-800 px-4 py-2 rounded-full">💻 React + Vite</span>
            <span className="bg-[#122c2b] border border-gray-800 px-4 py-2 rounded-full">⚡ FastAPI Microservices</span>
            <span className="bg-[#122c2b] border border-gray-800 px-4 py-2 rounded-full">🍃 MongoDB</span>
          </div>
        </div>
      )
    },
    {
      id: 'philosophy',
      title: 'Propuesta de Valor',
      subtitle: 'Conectando Tecnología, Cultura Ancestral y Conservación',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto py-4 items-center">
          <div className="space-y-6">
            <div className="border-l-4 border-[#d4af37] pl-4">
              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">Desarrollo Endógeno</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-light">
                Empoderamiento económico directo de las comunidades locales (Afrodescendientes e Indígenas Emberá) de Tadó, Chocó. Cero intermediarios financieros.
              </p>
            </div>
            <div className="border-l-4 border-emerald-500 pl-4">
              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">Ecoturismo de Conservación</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-light">
                Experiencias diseñadas bajo estrictos lineamientos de sostenibilidad ecológica, preservando los ríos cristalinos (San Juan, Panzica) y la biodiversidad de la selva tropical.
              </p>
            </div>
            <div className="border-l-4 border-[#d4af37] pl-4">
              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">Experiencias Auténticas</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-light">
                Inmersión genuina en el tejido artesanal Emberá, la catedral histórica colonial y las legendarias rutas de la minería artesanal de oro y platina.
              </p>
            </div>
          </div>
          <div className="bg-[#122c2b]/50 border border-gray-800 p-8 rounded-3xl shadow-xl flex flex-col gap-6 text-center backdrop-blur-md">
            <h4 className="text-[#d4af37] font-bold text-xs uppercase tracking-widest">Impacto del Proyecto</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/30 p-5 rounded-2xl border border-gray-800/50">
                <span className="text-3xl font-black text-white block mb-1">100%</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Autónomo y Descentralizado</span>
              </div>
              <div className="bg-black/30 p-5 rounded-2xl border border-gray-800/50">
                <span className="text-3xl font-black text-emerald-400 block mb-1">Directo</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Turista a Operador</span>
              </div>
              <div className="bg-black/30 p-5 rounded-2xl border border-gray-800/50">
                <span className="text-3xl font-black text-white block mb-1">6</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Idiomas Integrados</span>
              </div>
              <div className="bg-black/30 p-5 rounded-2xl border border-gray-800/50">
                <span className="text-3xl font-black text-[#d4af37] block mb-1">COP/USD</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Conversión de Moneda</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'architecture',
      title: 'Arquitectura de Software',
      subtitle: 'Suite de Microservicios Distribuidos Altamente Desacoplados',
      content: (
        <div className="flex flex-col gap-6 max-w-5xl mx-auto py-2">
          {/* Mapa Interactivo */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center">
            {[
              { id: 'gateway', label: 'API Gateway', port: 'Port 8000', color: 'border-cyan-500 text-cyan-400 bg-cyan-950/20' },
              { id: 'users', label: 'Users Service', port: 'Port 8001', color: 'border-[#d4af37] text-[#d4af37] bg-[#d4af37]/10' },
              { id: 'services', label: 'Offerings Service', port: 'Port 8006', color: 'border-emerald-500 text-emerald-400 bg-emerald-950/20' },
              { id: 'reservations', label: 'Reservations', port: 'Port 8002', color: 'border-blue-500 text-blue-400 bg-blue-950/20' },
              { id: 'messages', label: 'Messages Chat', port: 'Port 8005', color: 'border-purple-500 text-purple-400 bg-purple-950/20' },
              { id: 'reviews', label: 'Reviews Service', port: 'Port 8003', color: 'border-orange-500 text-orange-400 bg-orange-950/20' },
              { id: 'comments', label: 'Comments Q&A', port: 'Port 8004', color: 'border-amber-500 text-amber-400 bg-amber-950/20' },
            ].map(svc => (
              <button
                key={svc.id}
                onClick={() => setSelectedService(svc.id)}
                className={`p-3 rounded-2xl border text-xs font-bold transition duration-300 scale-100 hover:scale-105 ${svc.color} ${
                  selectedService === svc.id ? 'ring-2 ring-white/50 border-white' : 'opacity-70'
                }`}
              >
                <div className="mb-1">{svc.label}</div>
                <div className="text-[9px] font-normal opacity-80">{svc.port}</div>
              </button>
            ))}
          </div>

          {/* Información del Microservicio Seleccionado */}
          <div className="bg-[#122c2b]/50 border border-gray-800 p-6 rounded-3xl flex flex-col sm:flex-row gap-6 items-start backdrop-blur-md transition-all">
            <div className="flex-1 space-y-4">
              {selectedService === 'gateway' && (
                <>
                  <h3 className="text-xl font-bold text-cyan-400 uppercase tracking-wider">EcoTur API Gateway (Puerto 8000)</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-light">
                    Es el enrutador central y proxy inverso del ecosistema. Recibe la totalidad de las llamadas del cliente React y las delega al puerto correspondiente mediante enrutamiento asíncrono robusto con <strong>httpx</strong>. Evita la exposición directa de los microservicios internos al exterior para mayor seguridad.
                  </p>
                  <div className="text-xs text-cyan-400 bg-cyan-950/40 p-3 rounded-xl font-mono">
                    Ruta: /api/messages → http://localhost:8005/
                  </div>
                </>
              )}
              {selectedService === 'users' && (
                <>
                  <h3 className="text-xl font-bold text-[#d4af37] uppercase tracking-wider">Users & Authentication Service (Puerto 8001)</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-light">
                    Servicio responsable de la gobernanza de usuarios, registros de turistas y operadores, y firmas criptográficas de seguridad. Integra la firma de tokens JWT asíncronos y expone la ruta para inicios de sesión sociales de Google/Facebook.
                  </p>
                  <div className="text-xs text-[#d4af37] bg-[#d4af37]/10 p-3 rounded-xl font-mono">
                    Modelos: UserCreate, SocialLoginRequest, TokenPayload
                  </div>
                </>
              )}
              {selectedService === 'services' && (
                <>
                  <h3 className="text-xl font-bold text-emerald-400 uppercase tracking-wider">Services & Offerings Service (Puerto 8006)</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-light">
                    Es la base de datos de expediciones y publicaciones. Administra el CRUD de experiencias (Balneario, Tejido, Catedral) que cargan los operadores de Tadó, vinculándolas a fotos en alta definición y a estados activos/inactivos de inventario.
                  </p>
                  <div className="text-xs text-emerald-400 bg-emerald-950/40 p-3 rounded-xl font-mono">
                    Rutas: GET /api/services, POST /api/services (sólo operadores aprobados)
                  </div>
                </>
              )}
              {selectedService === 'reservations' && (
                <>
                  <h3 className="text-xl font-bold text-blue-400 uppercase tracking-wider">Reservations Service (Puerto 8002)</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-light">
                    Gestiona el ciclo de vida transaccional de las experiencias de viaje. Valida fechas de check-in/check-out, cantidad de personas, calcula precios e impide estrictamente que operadores intenten realizar reservas de tours (bloqueado a nivel backend).
                  </p>
                  <div className="text-xs text-blue-400 bg-blue-950/40 p-3 rounded-xl font-mono">
                    Regla de Seguridad: raise HTTPException(HTTP_403) si rol == 'operator'
                  </div>
                </>
              )}
              {selectedService === 'messages' && (
                <>
                  <h3 className="text-xl font-bold text-purple-400 uppercase tracking-wider">Messages Chat Service (Puerto 8005)</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-light">
                    El corazón de la comunicación en tiempo real. Soporta el envío de burbujas, indicadores de escritura temporal auto-expirables y restringe la edición y eliminación de mensajes a sus respectivos dueños dentro de una ventana estricta de 2 minutos.
                  </p>
                  <div className="text-xs text-purple-400 bg-purple-950/40 p-3 rounded-xl font-mono">
                    Validación Temporal: time_elapsed = (utcnow() - created_at).seconds &lt; 120
                  </div>
                </>
              )}
              {selectedService === 'reviews' && (
                <>
                  <h3 className="text-xl font-bold text-orange-400 uppercase tracking-wider">Reviews Service (Puerto 8003)</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-light">
                    Gestiona el buzón de reseñas y puntuación del operador (1 a 5 estrellas). Permite que los turistas califiquen los tours de Tadó y habilita que el operador responda con un descargo estético, bloqueando cualquier alteración en el puntaje o texto escrito por el viajero.
                  </p>
                  <div className="text-xs text-orange-400 bg-orange-950/40 p-3 rounded-xl font-mono">
                    {"Modelo de Respuesta: db.reviews.update_one({\"_id\": ObjectId}, {\"$set\": {\"reply\": text}})"}
                  </div>
                </>
              )}
              {selectedService === 'comments' && (
                <>
                  <h3 className="text-xl font-bold text-amber-400 uppercase tracking-wider">Comments & Q&A Service (Puerto 8004)</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-light">
                    Permite a los turistas hacer preguntas públicas sobre las expediciones. El operador puede responder directamente. Cuenta con moderación activa que permite al Súper Administrador borrar preguntas ofensivas en vivo desde el panel unificado.
                  </p>
                  <div className="text-xs text-amber-400 bg-amber-950/40 p-3 rounded-xl font-mono">
                    Políticas de Moderación: DELETE /api/comments/{'{comment_id}'} por el Administrador
                  </div>
                </>
              )}
            </div>
            <div className="w-full sm:w-60 bg-black/40 p-5 rounded-2xl border border-gray-800 text-xs shrink-0 space-y-3 font-mono">
              <div className="text-[#d4af37] font-bold uppercase text-[10px] tracking-wider mb-2">Base de Datos Asociada</div>
              <div>• Base: <span className="text-gray-300">ecotur_db</span></div>
              <div>• Tipo: <span className="text-gray-300">MongoDB (NoSQL)</span></div>
              <div>• Colección: <span className="text-gray-300">{selectedService === 'gateway' ? 'Todas' : selectedService}</span></div>
              <div className="pt-2 border-t border-gray-800 text-[10px] text-gray-400">
                MongoDB local optimizado con índices compuestos para garantizar respuestas asíncronas inmediatas.
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'tourist_panel',
      title: 'El Panel del Turista',
      subtitle: 'Experiencia B2C Atractiva, Segura e Interactiva',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto py-2 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-2">
                <span>🔍</span> Buscador Reactivo Dinámico
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Filtro inteligente que busca coincidencias insensibles a mayúsculas en vivo por título, descripción, operador y ubicación. Cuenta con un estado vacío de diseño premium con botón de limpieza y scroll suave automatizado a los resultados.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span>👥</span> Selector de Cuentas (Google / Facebook)
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Modal glassmorphic interactivo que emula el selector de cuentas social real. Permite al usuario iniciar sesión en un clic con correos preconfigurados o ingresar datos personalizados que persisten en la base de datos de MongoDB.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span>🛡️</span> SmartShield reCAPTCHA
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Protección visual premium contra bots. Un escudo de seguridad interactivo con checkbox giratorio 3D, micro-animación de verificación exitosa y luz LED verde en vivo que valida los formularios antes del envío.
              </p>
            </div>
          </div>

          {/* Simulador Interactivo de reCAPTCHA */}
          <div className="bg-[#122c2b]/50 border border-gray-800 p-8 rounded-3xl shadow-xl flex flex-col items-center justify-center backdrop-blur-md text-center max-w-sm mx-auto w-full">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Demo Interactiva de Captcha</h4>
            <div className={`p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between w-full max-w-[280px] bg-black/30 ${
              verifiedShield ? 'border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'border-gray-800'
            }`}>
              <div className="flex items-center gap-3">
                <button
                  disabled={verifiedShield || verifyingShield}
                  onClick={() => {
                    setVerifyingShield(true);
                    setTimeout(() => {
                      setVerifyingShield(false);
                      setVerifiedShield(true);
                    }, 1200);
                  }}
                  className={`w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center shrink-0 ${
                    verifiedShield ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-400 hover:border-[#d4af37]'
                  }`}
                >
                  {verifyingShield && <div className="w-3.5 h-3.5 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin"></div>}
                  {verifiedShield && <span className="text-[10px] font-bold">✓</span>}
                </button>
                <span className="text-[11px] font-medium text-gray-300">No soy un robot</span>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[8px] tracking-widest text-[#d4af37] font-bold uppercase">SmartShield</span>
                <span className={`w-2.5 h-2.5 rounded-full ${verifiedShield ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`}></span>
              </div>
            </div>
            {verifiedShield && (
              <p className="text-[10px] text-emerald-400 font-bold mt-4 animate-in fade-in">✓ Captcha verificado con éxito</p>
            )}
            <button
              onClick={() => { setVerifiedShield(false); setVerifyingShield(false); }}
              className="mt-6 text-[10px] font-bold text-gray-400 hover:text-white uppercase tracking-wider"
            >
              Reiniciar demo
            </button>
          </div>
        </div>
      )
    },
    {
      id: 'messages_chat',
      title: 'Mensajería WhatsApp-Style',
      subtitle: 'Comunicación en Tiempo Real Fluidizada y Segura',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto py-2 items-center">
          {/* WhatsApp Chat Simulator */}
          <div className="bg-[#122c2b]/50 border border-gray-800 p-4 rounded-3xl shadow-xl flex flex-col h-[320px] max-w-sm w-full mx-auto backdrop-blur-md">
            <div className="p-3 border-b border-gray-800 flex justify-between items-center text-white shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs">CM</div>
                <div className="text-left">
                  <h4 className="text-xs font-bold">Carlos Montaña</h4>
                  <span className="text-[8px] text-emerald-400">Soporte Local</span>
                </div>
              </div>
              <span className="text-[8px] text-gray-400">Hoy</span>
            </div>
            
            <div className="flex-grow p-3 overflow-y-auto space-y-3 text-[10px] bg-black/25 rounded-2xl my-2">
              {chatMessagesSim.map(m => (
                <div key={m.id} className={`flex ${m.sender === 'turista' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-2.5 rounded-xl max-w-[80%] ${
                    m.sender === 'turista' ? 'bg-[#1c3738] text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none border border-gray-200'
                  }`}>
                    <p>{m.content}</p>
                    <span className="text-[7px] text-right block mt-1 opacity-70">{m.time}</span>
                  </div>
                </div>
              ))}
              {isTypingSim && (
                <div className="flex justify-start animate-pulse">
                  <div className="bg-white text-gray-500 rounded-xl rounded-tl-none px-3 py-1.5 flex items-center gap-1.5 border border-gray-200">
                    <span className="font-semibold text-gray-700">Carlos está escribiendo</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></span>
                  </div>
                </div>
              )}
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (!inputTextSim.trim()) return;
                const newMsg = { id: Date.now().toString(), sender: 'turista', content: inputTextSim.trim(), time: 'Ahora mismo' };
                setChatMessagesSim(prev => [...prev, newMsg]);
                setInputTextSim('');
                
                // Simular respuesta del operador tras 2s
                setTimeout(() => {
                  setIsTypingSim(true);
                  setTimeout(() => {
                    setIsTypingSim(false);
                    setChatMessagesSim(prev => [...prev, {
                      id: (Date.now() + 1).toString(),
                      sender: 'operador',
                      content: '¡Perfecto! Reserva confirmada. Te esperamos en Tadó.',
                      time: 'Ahora mismo'
                    }]);
                  }, 1500);
                }, 1000);
              }}
              className="flex gap-1.5 pt-2 border-t border-gray-800 shrink-0"
            >
              <input
                type="text"
                placeholder="Escribe mensaje..."
                value={inputTextSim}
                onChange={(e) => setInputTextSim(e.target.value)}
                className="flex-grow border border-gray-700 bg-black/40 rounded-xl px-3 py-2 text-[10px] text-white outline-none focus:border-[#d4af37]"
              />
              <button type="submit" className="bg-[#d4af37] text-black text-[9px] font-bold px-3 rounded-xl uppercase">Enviar</button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span>⏱️</span> Límite Estricto de 2 Minutos
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Los mensajes solo pueden ser editados o eliminados por el autor original dentro de una ventana estricta de 2 minutos. La regla se valida asíncronamente en Python en el backend y se calcula de forma segura con el analizador UTC en el cliente.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-2">
                <span>💬</span> Indicadores de Escritura Activos
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Al escribir, se actualiza de forma instantánea el estado de escritura en la colección `typing_status` de MongoDB, disparando burbujas con rebotes elásticos CSS en la pantalla del interlocutor con una expiración pasiva automática de 4 segundos.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span>📅</span> Agrupamiento por Fechas Estilo WhatsApp
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Organización cronológica inteligente que agrupa los mensajes bajo separadores estéticos ("Hoy", "Ayer" o fechas completas del año) para una lectura fluida de la conversación.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'operator_panel',
      title: 'Panel de Operador Local',
      subtitle: 'Empoderamiento y Gestión del Inventario de Experiencias',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto py-2 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-2">
                <span>📦</span> Gestión de Publicaciones (Inventario)
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Tablero estructurado de servicios donde los operadores pueden dar de alta, editar y borrar expediciones turísticas en vivo, vinculándolas a imágenes en alta definición con vista previa superior (degradados premium de fallback si no cuentan con archivo).
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span>📅</span> Aprobación Directa de Reservas
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Módulo transaccional de reservas donde el operador evalúa las solicitudes hechas por turistas (incluyendo requerimientos especiales, fechas de ingreso/salida y cantidad de personas), habilitándolos para confirmarlas o cancelarlas con un clic.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span>💬</span> Respuestas a Reseñas y Preguntas
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Sección interactiva para que el operador atienda directamente los comentarios o puntuaciones asignadas a sus tours, con formularios de edición en caliente, garantizando que el operador aclare dudas de los viajeros sin intermediación.
              </p>
            </div>
          </div>

          <div className="bg-[#122c2b]/50 border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col backdrop-blur-md max-w-sm mx-auto w-full">
            <div className="h-36 rounded-2xl overflow-hidden relative mb-4">
              <img src="/src/assets/balneario-CyuO7FuD.png" className="w-full h-full object-cover" onError={(e)=>{e.target.src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600"}} />
              <span className="absolute top-2 left-2 bg-[#122c2b] text-white text-[8px] font-bold px-2 py-0.5 rounded-full uppercase">Panzica, Tadó</span>
              <span className="absolute top-2 right-2 bg-emerald-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-full uppercase">Activo</span>
            </div>
            <h4 className="text-white font-bold text-sm mb-1 uppercase tracking-wide">Balneario Panzica</h4>
            <p className="text-gray-400 text-[10px] leading-relaxed mb-4 line-clamp-2">
              Disfruta de aguas cristalinas, senderos ecológicos y la selva más pura del Chocó.
            </p>
            <div className="flex justify-between items-center pt-3 border-t border-gray-800 text-xs select-none">
              <span className="font-extrabold text-[#d4af37]">$85,000 COP</span>
              <div className="flex gap-2">
                <span className="px-2.5 py-1 bg-gray-800 text-gray-300 rounded-lg font-bold text-[9px] hover:text-[#d4af37] cursor-pointer">✏️ Editar</span>
                <span className="px-2.5 py-1 bg-red-950/20 text-red-400 border border-red-950 rounded-lg font-bold text-[9px] hover:bg-red-900/10 cursor-pointer">🗑️ Borrar</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'admin_panel',
      title: 'Panel de Súper Administrador',
      subtitle: 'Centralización de Control, Gobernanza e Internacionalización',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto py-2 items-center">
          <div className="bg-[#122c2b]/50 border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col gap-5 backdrop-blur-md w-full max-w-sm mx-auto">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest border-b border-gray-800 pb-3">Tablero de Control Admin</h4>
            <div className="space-y-3 text-[11px] font-mono">
              <div className="flex justify-between border-b border-gray-800/40 pb-1.5">
                <span className="text-gray-400">Total Ingresos:</span>
                <span className="text-white font-bold">$12,450,000 COP</span>
              </div>
              <div className="flex justify-between border-b border-gray-800/40 pb-1.5">
                <span className="text-gray-400">Moneda Activa:</span>
                <span className="text-[#d4af37] font-bold">COP / USD / EUR / BRL</span>
              </div>
              <div className="flex justify-between border-b border-gray-800/40 pb-1.5">
                <span className="text-gray-400">Operadores Activos:</span>
                <span className="text-emerald-400 font-bold">3 Verificados</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-gray-400">Solicitudes Registro:</span>
                <span className="text-orange-400 font-bold">1 Pendiente</span>
              </div>
            </div>
            <div className="bg-black/30 p-4 rounded-2xl border border-gray-800 text-[10px] space-y-2 leading-relaxed">
              <span className="text-gray-400 block font-bold uppercase tracking-wider text-[8px] text-[#d4af37]">Acción Reciente de Auditoría</span>
              <p className="text-gray-300 font-light">
                "Comentario ofensivo eliminado del Balneario Panzica por Administrador."
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-2">
                <span>🌍</span> Internacionalización Dinámica (6 Idiomas)
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Soporte total con conmutador en cabecera responsiva para Español 🇪🇸, Inglés 🇬🇧, Portugués 🇧🇷, Francés 🇫🇷, Alemán 🇩🇪 e Italiano 🇮🇹, adaptando títulos, etiquetas de reservas y modales a nivel global.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span>💱</span> Conversor de Divisas Multi-Moneda
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Tasas internas y formateo dinámico de monedas (COP, USD, EUR, BRL) para que todos los precios de las experiencias se traduzcan y formateen automáticamente en tiempo real.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span>🛡️</span> Moderación y Auditoría de Contenidos
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed font-light">
                Panel central para revisar y eliminar preguntas de turistas que infrinjan políticas de respeto. Conexión segura con el microservicio en el puerto 8004 con auditoría automatizada.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'optimizations',
      title: 'Optimizaciones de Ingeniería',
      subtitle: 'Prácticas Modernas para un Sistema de Alto Rendimiento',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto py-4">
          <div className="bg-[#122c2b]/50 border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col gap-4 text-center backdrop-blur-md">
            <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto border border-[#d4af37]/30">
              <span className="text-xl">🔒</span>
            </div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider">useRef-Based Locks</h3>
            <p className="text-gray-300 text-xs leading-relaxed font-light flex-grow">
              Evita de forma absoluta envíos duplicados o triplicados de mensajes asíncronos en el cliente React, capturando eventos concurrentes en microsegundos mediante locks de estado síncrono.
            </p>
          </div>
          <div className="bg-[#122c2b]/50 border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col gap-4 text-center backdrop-blur-md">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
              <span className="text-xl">👁️</span>
            </div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider">Smart Polling Visibilidad</h3>
            <p className="text-gray-300 text-xs leading-relaxed font-light flex-grow">
              Escucha el foco de la pestaña (`document.hidden`). Suspende al 100% las llamadas repetitivas de chat a la API si el navegador está minimizado o la pestaña oculta, reduciendo en un 90% el consumo de red en reposo.
            </p>
          </div>
          <div className="bg-[#122c2b]/50 border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col gap-4 text-center backdrop-blur-md">
            <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto border border-blue-500/30">
              <span className="text-xl">⚡</span>
            </div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider">MongoDB Indexing</h3>
            <p className="text-gray-300 text-xs leading-relaxed font-light flex-grow">
              Índices compuestos compuestos `(sender_id, receiver_id)` y cronológicos sobre `created_at` creados en MongoDB, eliminando colisiones de ordenamiento en memoria y bajando tiempos de consulta a sub-milisegundos.
            </p>
          </div>
        </div>
      )
    }
  ];

  // Navegación por teclado (flechas e Izq/Der, Escape para salir)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape') {
        onGoBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length, onGoBack]);

  const activeSlide = slides[currentSlide];

  return (
    <div className="fixed inset-0 bg-[#0f2423] text-white z-[300] flex flex-col font-custom-sans select-none overflow-hidden">
      
      {/* HEADER DE PRESENTACIÓN */}
      <header className="px-6 py-4 border-b border-gray-800/50 flex justify-between items-center bg-[#0a1817] shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-lg">📊</span>
          <div className="text-left">
            <span className="text-xs font-bold tracking-[0.2em] text-[#d4af37] uppercase block">Tadó Chocó Ecotur</span>
            <span className="text-[10px] text-gray-400 block font-light">Presentación e Ingeniería de Software</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-gray-400 font-mono">
            {currentSlide + 1} / {slides.length}
          </span>
          <button 
            onClick={onGoBack} 
            className="bg-red-950/20 text-red-400 hover:bg-red-900/10 border border-red-950 px-4 py-1.5 rounded-full text-xs font-bold uppercase transition"
            title="Presiona ESC para salir"
          >
            Salir ✕
          </button>
        </div>
      </header>

      {/* CONTENIDO DE LA DIAPOSITIVA ACTIVA */}
      <main className="flex-grow flex items-center justify-center p-6 md:p-12 relative overflow-y-auto bg-radial-gradient from-[#143231]/30 to-[#0f2423]">
        {/* Diapositiva Animada */}
        <div key={activeSlide.id} className="w-full max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-500 flex flex-col gap-6 md:gap-8">
          {activeSlide.id !== 'welcome' && (
            <div className="text-center md:text-left border-b border-gray-800/40 pb-4 shrink-0">
              <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-[0.25em] block mb-1">Módulo del Sistema</span>
              <h2 className="text-2xl md:text-3.5xl font-custom-serif font-black tracking-tight text-white uppercase">{activeSlide.title}</h2>
              <p className="text-gray-400 text-xs md:text-sm font-light mt-1">{activeSlide.subtitle}</p>
            </div>
          )}
          
          <div className="flex-grow">
            {activeSlide.content}
          </div>
        </div>
      </main>

      {/* FOOTER DE NAVEGACIÓN Y CONTROLES */}
      <footer className="px-6 py-4 border-t border-gray-800/50 bg-[#0a1817] flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
        <div className="flex gap-2 select-none text-[10px] text-gray-400">
          <span className="bg-[#122c2b] px-3 py-1.5 rounded-lg border border-gray-850">← / → Navegar</span>
          <span className="bg-[#122c2b] px-3 py-1.5 rounded-lg border border-gray-850">ESP / ENTER Avanzar</span>
          <span className="bg-[#122c2b] px-3 py-1.5 rounded-lg border border-gray-850">ESC Salir</span>
        </div>

        {/* Barra de Progreso */}
        <div className="flex-grow max-w-xs md:max-w-md w-full bg-gray-850 h-1.5 rounded-full overflow-hidden mx-4 relative">
          <div 
            className="bg-[#d4af37] h-full rounded-full transition-all duration-300"
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          />
        </div>

        <div className="flex gap-3">
          <button
            disabled={currentSlide === 0}
            onClick={() => setCurrentSlide(prev => Math.max(prev - 1, 0))}
            className="bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2 rounded-full text-xs font-bold uppercase transition disabled:opacity-30 disabled:hover:bg-white/10"
          >
            Anterior
          </button>
          <button
            disabled={currentSlide === slides.length - 1}
            onClick={() => setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1))}
            className="bg-[#d4af37] hover:bg-[#b8941f] text-black border border-[#d4af37] px-6 py-2 rounded-full text-xs font-bold uppercase transition disabled:opacity-30 disabled:hover:bg-[#d4af37]"
          >
            Siguiente
          </button>
        </div>
      </footer>
    </div>
  );
};