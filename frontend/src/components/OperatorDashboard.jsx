import React, { useState, useEffect, useRef } from 'react';
import api from '../services/api';

// 🌍 DICCIONARIO INTERNO Y AISLADO (Solo para el Dashboard)
const DASH_I18N = {
  es: {
    portal: 'PORTAL DE OPERADOR', search: 'Buscar...', welcome: 'Bienvenido de nuevo',
    overview: 'Resumen de Reservas', trends: 'Tendencias de Reservas', revenue: 'Ingresos por Mes',
    months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    confTitle: 'Reservas Confirmadas', pendTitle: 'Solicitudes Pendientes', scoreTitle: 'Puntaje de Operador',
    recent: 'Reservas Recientes', thId: 'ID Reserva', thClient: 'Cliente', thTour: 'Expedición', thDate: 'Fecha', thStatus: 'Estado', thRev: 'Ingreso',
    stConf: 'Confirmado', stPend: 'Pendiente', stCanc: 'Cancelado', action: 'Centro de Acciones',
    manageT: 'Gestionar Expediciones', manageD: 'Administra tus expediciones existentes.', manageB: 'Expediciones',
    createT: 'Crear Nueva Expedición', createD: 'Añade nuevas experiencias para tus clientes.', createB: 'Crear Expedición',
    inqT: 'Consultas de Clientes', inqD: 'Revisa y responde los mensajes de tus clientes.', inqB: 'Ver Consultas',
    constr: 'Este módulo se encuentra en construcción.', c1: 'Serenidad Bali', c2: 'Escapes Islas', t1: 'Romance Costa Amalfitana',
    sDash: 'Panel', sInv: 'Inventario', sCli: 'Clientes', sRep: 'Reportes', sMsg: 'Mensajería', sSocial: 'Reseñas & Comentarios', sSet: 'Ajustes', sOut: 'Cerrar Sesión',
    confirmBook: 'Confirmar', cancelBook: 'Cancelar', actions: 'Acciones',
    noReservations: 'No se encontraron reservas registradas.',
    addNewTour: 'Agregar Nueva Expedición', editTour: 'Editar Expedición',
    tourName: 'Nombre de la Expedición', tourDesc: 'Descripción', tourPrice: 'Precio (COP)', tourLoc: 'Ubicación',
    save: 'Guardar', cancel: 'Cancelar', delete: 'Eliminar',
    chatTitle: 'Chat con Clientes', sendMsg: 'Enviar Mensaje', typeMsg: 'Escribe un mensaje...',
    profileTitle: 'Ajustes de Perfil', updateProfile: 'Actualizar Perfil',
    email: 'Correo Electrónico', phone: 'Teléfono', fullName: 'Nombre Completo', newPassword: 'Nueva Contraseña (dejar en blanco para no cambiar)'
  },
  en: {
    portal: 'OPERATOR PORTAL', search: 'Search...', welcome: 'Welcome back',
    overview: 'Bookings Overview', trends: 'Recent Booking Trends', revenue: 'Revenue by Month',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    confTitle: 'Confirmed Bookings', pendTitle: 'Pending Requests', scoreTitle: 'Operator Score',
    recent: 'Recent Bookings', thId: 'Booking ID', thClient: 'Client', thTour: 'Expedition', thDate: 'Date', thStatus: 'Status', thRev: 'Revenue',
    stConf: 'Confirmed', stPend: 'Pending', stCanc: 'Cancelled', action: 'Action Center',
    manageT: 'Manage Expeditions', manageD: 'Manage your existing expeditions.', manageB: 'Expeditions',
    createT: 'Create New Expedition', createD: 'Add new experiences for your clients.', createB: 'Create Expedition',
    inqT: 'Client Inquiries', inqD: 'Review and respond to client messages.', inqB: 'View Inquiries',
    constr: 'This module is under construction.', c1: 'Bali Serenity', c2: 'Island Escapes', t1: 'Amalfi Coast Romance',
    sDash: 'Dashboard', sInv: 'Inventory', sCli: 'Clients', sRep: 'Reporting', sMsg: 'Messaging', sSocial: 'Reviews & Comments', sSet: 'Settings', sOut: 'Logout',
    confirmBook: 'Confirm', cancelBook: 'Cancel', actions: 'Actions',
    noReservations: 'No reservations found.',
    addNewTour: 'Add New Expedition', editTour: 'Edit Expedition',
    tourName: 'Expedition Name', tourDesc: 'Description', tourPrice: 'Price (COP)', tourLoc: 'Location',
    save: 'Save', cancel: 'Cancel', delete: 'Delete',
    chatTitle: 'Client Chat', sendMsg: 'Send Message', typeMsg: 'Type a message...',
    profileTitle: 'Profile Settings', updateProfile: 'Update Profile',
    email: 'Email', phone: 'Phone', fullName: 'Full Name', newPassword: 'New Password (leave blank to keep current)'
  },
  pt: {
    portal: 'PORTAL DO OPERADOR', search: 'Buscar...', welcome: 'Bem-vindo de volta',
    overview: 'Visão Geral de Reservas', trends: 'Tendências de Reservas', revenue: 'Receita por Mês',
    months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    confTitle: 'Reservas Confirmadas', pendTitle: 'Solicitações Pendentes', scoreTitle: 'Pontuação do Operador',
    recent: 'Reservas Recentes', thId: 'ID Reserva', thClient: 'Cliente', thTour: 'Expedição', thDate: 'Data', thStatus: 'Status', thRev: 'Receita',
    stConf: 'Confirmado', stPend: 'Pendente', stCanc: 'Cancelado', action: 'Centro de Ações',
    manageT: 'Gerenciar Expedições', manageD: 'Gerencie suas expedições existentes.', manageB: 'Expedições',
    createT: 'Criar Nova Expedição', createD: 'Adicione novas experiências.', createB: 'Criar Expedição',
    inqT: 'Consultas de Clientes', inqD: 'Revise e responda mensagens de clientes.', inqB: 'Ver Consultas',
    constr: 'Este módulo está em construção.', c1: 'Serenidade Bali', c2: 'Escapes Ilhas', t1: 'Romance Costa Amalfitana',
    sDash: 'Painel', sInv: 'Inventário', sCli: 'Clientes', sRep: 'Relatórios', sMsg: 'Mensagens', sSocial: 'Avaliações & Comentários', sSet: 'Ajustes', sOut: 'Sair',
    confirmBook: 'Confirmar', cancelBook: 'Cancelar', actions: 'Ações',
    noReservations: 'Nenhuma reserva encontrada.',
    addNewTour: 'Adicionar Nova Expedição', editTour: 'Editar Expedição',
    tourName: 'Nome da Expedição', tourDesc: 'Descrição', tourPrice: 'Preço (COP)', tourLoc: 'Localização',
    save: 'Salvar', cancel: 'Cancelar', delete: 'Excluir',
    chatTitle: 'Chat com Clientes', sendMsg: 'Enviar Mensagem', typeMsg: 'Escreva uma mensagem...',
    profileTitle: 'Ajustes de Perfil', updateProfile: 'Atualizar Perfil',
    email: 'E-mail', phone: 'Telefone', fullName: 'Nome Completo', newPassword: 'Nova Senha (deixar em branco)'
  },
  fr: {
    portal: 'PORTAIL OPÉRATEUR', search: 'Rechercher...', welcome: 'Bon retour',
    overview: 'Aperçu des Réservations', trends: 'Tendances Récentes', revenue: 'Revenus par Mois',
    months: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
    confTitle: 'Réservations Confirmées', pendTitle: 'Demandes en Attente', scoreTitle: 'Note de l\'Opérateur',
    recent: 'Réservations Récentes', thId: 'ID Réserv.', thClient: 'Client', thTour: 'Expédition', thDate: 'Date', thStatus: 'Statut', thRev: 'Revenus',
    stConf: 'Confirmé', stPend: 'En Attente', stCanc: 'Annulé', action: 'Centre d\'Actions',
    manageT: 'Gérer les Expéditions', manageD: 'Gérez vos expéditions existantes.', manageB: 'Expéditions',
    createT: 'Créer Nouvelle Expédition', createD: 'Ajoutez de nouvelles expériences.', createB: 'Créer Expédition',
    inqT: 'Demandes Clients', inqD: 'Examinez et répondez aux messages.', inqB: 'Voir Demandes',
    constr: 'Ce module est en construction.', c1: 'Sérénité Bali', c2: 'Escapes Îles', t1: 'Romance Côte Amalfitaine',
    sDash: 'Tableau', sInv: 'Inventaire', sCli: 'Clients', sRep: 'Rapports', sMsg: 'Messages', sSocial: 'Avis & Commentaires', sSet: 'Paramètres', sOut: 'Déconnexion',
    confirmBook: 'Confirmer', cancelBook: 'Annuler', actions: 'Actions',
    noReservations: 'Aucune réservation trouvée.',
    addNewTour: 'Ajouter une Expédition', editTour: 'Modifier l\'Expédition',
    tourName: 'Nom de l\'expédition', tourDesc: 'Description', tourPrice: 'Prix (COP)', tourLoc: 'Emplacement',
    save: 'Enregistrer', cancel: 'Annuler', delete: 'Supprimer',
    chatTitle: 'Chat Clients', sendMsg: 'Envoyer', typeMsg: 'Écrire un message...',
    profileTitle: 'Paramètres Profil', updateProfile: 'Mettre à jour',
    email: 'E-mail', phone: 'Téléphone', fullName: 'Nom Complet', newPassword: 'Nouveau Mot de passe'
  },
  de: {
    portal: 'BETREIBER-PORTAL', search: 'Suchen...', welcome: 'Willkommen zurück',
    overview: 'Buchungsübersicht', trends: 'Aktuelle Buchungstrends', revenue: 'Umsatz nach Monat',
    months: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    confTitle: 'Bestätigte Buchungen', pendTitle: 'Ausstehende Anfragen', scoreTitle: 'Betreiberbewertung',
    recent: 'Letzte Buchungen', thId: 'Buchungs-ID', thClient: 'Kunde', thTour: 'Expedition', thDate: 'Datum', thStatus: 'Status', thRev: 'Umsatz',
    stConf: 'Bestätigt', stPend: 'Ausstehend', stCanc: 'Storniert', action: 'Aktionscenter',
    manageT: 'Expeditionen verwalten', manageD: 'Verwalten Sie Ihre Expeditionen.', manageB: 'Expeditionen',
    createT: 'Neue Expedition', createD: 'Neue Erlebnisse hinzufügen.', createB: 'Erstellen',
    inqT: 'Kundenanfragen', inqD: 'Nachrichten überprüfen und beantworten.', inqB: 'Anfragen',
    constr: 'Dieses Modul befindet sich im Aufbau.', c1: 'Bali Serenity', c2: 'Island Escapes', t1: 'Amalfi Küste Romantik',
    sDash: 'Dashboard', sInv: 'Inventar', sCli: 'Kunden', sRep: 'Berichte', sMsg: 'Nachrichten', sSocial: 'Bewertungen & Kommentare', sSet: 'Einstellungen', sOut: 'Abmelden',
    confirmBook: 'Bestätigen', cancelBook: 'Stornieren', actions: 'Aktionen',
    noReservations: 'Keine Buchungen gefunden.',
    addNewTour: 'Expedition Hinzufügen', editTour: 'Expedition Bearbeiten',
    tourName: 'Name', tourDesc: 'Beschreibung', tourPrice: 'Preis (COP)', tourLoc: 'Ort',
    save: 'Speichern', cancel: 'Abbrechen', delete: 'Löschen',
    chatTitle: 'Kundenchat', sendMsg: 'Senden', typeMsg: 'Nachricht...',
    profileTitle: 'Profileinstellungen', updateProfile: 'Speichern',
    email: 'E-Mail', phone: 'Telefon', fullName: 'Vollständiger Name', newPassword: 'Neues Passwort'
  },
  it: {
    portal: 'PORTALE OPERATORE', search: 'Cerca...', welcome: 'Bentornato',
    overview: 'Panoramica Prenotazioni', trends: 'Tendenze Recenti', revenue: 'Entrate per Mese',
    months: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'],
    confTitle: 'Prenotazioni Confermate', pendTitle: 'Richieste in Sospeso', scoreTitle: 'Punteggio Operatore',
    recent: 'Prenotazioni Recenti', thId: 'ID Prenot.', thClient: 'Cliente', thTour: 'Spedizione', thDate: 'Data', thStatus: 'Stato', thRev: 'Entrate',
    stConf: 'Confermato', stPend: 'In Sospeso', stCanc: 'Annullato', action: 'Centro Azioni',
    manageT: 'Gestisci Spedizioni', manageD: 'Gestisci le tue spedizioni esistenti.', manageB: 'Spedizioni',
    createT: 'Crea Nuova Spedizione', createD: 'Aggiungi neue esperienze.', createB: 'Crea Spedizione',
    inqT: 'Richieste Clienti', inqD: 'Rivedi e rispondi ai messaggi.', inqB: 'Vedi Richieste',
    constr: 'Questo modulo è in costruzione.', c1: 'Serenità Bali', c2: 'Escapes Isole', t1: 'Romance Costiera Amalfitana',
    sDash: 'Dashboard', sInv: 'Inventario', sCli: 'Clienti', sRep: 'Rapporti', sMsg: 'Messaggi', sSocial: 'Recensioni & Commenti', sSet: 'Impostazioni', sOut: 'Esci',
    confirmBook: 'Conferma', cancelBook: 'Annulla', actions: 'Azioni',
    noReservations: 'Nessuna prenotazione trovata.',
    addNewTour: 'Aggiungi Spedizione', editTour: 'Modifica Spedizione',
    tourName: 'Nome della Spedizione', tourDesc: 'Descrizione', tourPrice: 'Prezzo (COP)', tourLoc: 'Ubicazione',
    save: 'Salva', cancel: 'Annulla', delete: 'Elimina',
    chatTitle: 'Chat Clienti', sendMsg: 'Invia', typeMsg: 'Scrivi un messaggio...',
    profileTitle: 'Impostazioni Profilo', updateProfile: 'Salva',
    email: 'Email', phone: 'Telefono', fullName: 'Nome Completo', newPassword: 'Nuova Password'
  }
};

// 💱 TASAS DE CAMBIO INTERNAS (Aisladas del resto de la app)
const DASH_EXCHANGE_RATES = { COP: 1, USD: 0.00026, EUR: 0.00024, BRL: 0.0013 };

const OperatorDashboard = ({ onLogout, onGoHome, onUserUpdate }) => {
  // 🛡️ ESTADOS LOCALES
  const [dashLang, setDashLang] = useState('es'); 
  const [dashCurrency, setDashCurrency] = useState('COP');
  const [activeTab, setActiveTab] = useState('resumen');
  
  const [currentUser, setCurrentUser] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [clientNames, setClientNames] = useState({});
  const [clientAvatars, setClientAvatars] = useState({});
  const [operatorScore, setOperatorScore] = useState(5.0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [operatorServices, setOperatorServices] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Estados para CRUD de Servicios
  const [showTourModal, setShowTourModal] = useState(false);
  const [editingTour, setEditingTour] = useState(null);
  const [tourName, setTourName] = useState('');
  const [tourDesc, setTourDesc] = useState('');
  const [tourPrice, setTourPrice] = useState('');
  const [tourLoc, setTourLoc] = useState('');
  const [tourImg, setTourImg] = useState('');
  const [tourLat, setTourLat] = useState('');
  const [tourLng, setTourLng] = useState('');
  const [tourError, setTourError] = useState('');
  const [tourLoading, setTourLoading] = useState(false);

  // Estados para Mensajería
  const [inboxMessages, setInboxMessages] = useState([]);
  const [activeChatTouristId, setActiveChatTouristId] = useState(null);
  const [activeChatName, setActiveChatName] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [replyText, setReplyText] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [replySending, setReplySending] = useState(false);
  const [isTouristTyping, setIsTouristTyping] = useState(false);
  const [isTouristOnline, setIsTouristOnline] = useState(false);
  const [touristLastSeen, setTouristLastSeen] = useState(null);
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editingText, setEditingText] = useState('');
  
  const typingTimeoutRef = useRef(null);
  const replySendingRef = useRef(false);

  // Estados para Ajustes Perfil
  const [profEmail, setProfEmail] = useState('');
  const [profPhone, setProfPhone] = useState('');
  const [profName, setProfName] = useState('');
  const [profPass, setProfPass] = useState('');
  const [profMsg, setProfMsg] = useState('');
  const [profError, setProfError] = useState('');
  const [profLoading, setProfLoading] = useState(false);

  // Estados para Reseñas y Comentarios
  const [opReviews, setOpReviews] = useState([]);
  const [opComments, setOpComments] = useState([]);
  const [socialSubTab, setSocialSubTab] = useState('reviews'); // reviews, comments
  const [commentReplyText, setCommentReplyText] = useState({}); // map of commentId -> replyText
  const [reviewReplyText, setReviewReplyText] = useState({}); // map of reviewId -> replyText
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleReplyToReview = async (reviewId, text) => {
    if (!text || !text.trim()) return;
    try {
      setLoading(true);
      await api.updateReview(reviewId, { reply: text.trim() });
      // clear local state for this review
      setReviewReplyText(prev => {
        const copy = { ...prev };
        delete copy[reviewId];
        return copy;
      });
      await loadOperatorData();
      alert('Respuesta a reseña publicada correctamente.');
    } catch (error) {
      alert('Error al publicar respuesta a reseña: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReplyToComment = async (commentId, text) => {
    if (!text || !text.trim()) return;
    try {
      setLoading(true);
      await api.updateComment(commentId, { reply: text.trim() });
      setCommentReplyText(prev => ({ ...prev, [commentId]: '' }));
      await loadOperatorData();
      alert('Respuesta publicada correctamente.');
    } catch (error) {
      alert('Error al publicar respuesta: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const i = DASH_I18N[dashLang] || DASH_I18N['es'];

  // Carga de datos dinámicos del operador
  const loadOperatorData = async () => {
    try {
      const user = api.getCurrentUser();
      if (!user) return;
      setCurrentUser(user);

      // Cargar campos de perfil iniciales
      setProfEmail(user.email || '');
      setProfPhone(user.phone || '');
      setProfName(user.full_name || '');

      const opId = user.id || user.user_id;

      // Obtener reservas, promedio de calificación, servicios, usuarios, reseñas y comentarios
      const [resList, avgRating, svcList, allUsers, reviewsList, commentsList] = await Promise.all([
        api.getReservations(null, opId),
        api.getOperatorAverageRating(opId).catch(() => ({ average_rating: 5.0, total_reviews: 0 })),
        api.getServices(opId),
        api.getUsers().catch(() => []),
        api.getReviews(opId).catch(() => []),
        api.getComments(opId).catch(() => [])
      ]);

      // Mapear nombres e imágenes de perfil de usuarios
      const clientMap = {};
      const avatarMap = {};
      allUsers.forEach(u => {
        clientMap[u.id] = u.full_name;
        avatarMap[u.id] = u.avatar || '';
      });
      setClientNames(clientMap);
      setClientAvatars(avatarMap);

      setReservations(resList || []);
      setOperatorScore(avgRating.average_rating || 5.0);
      setTotalReviews(avgRating.total_reviews || 0);
      setOperatorServices(svcList || []);
      setOpReviews(reviewsList || []);
      setOpComments(commentsList || []);
    } catch (error) {
      console.error('Error al cargar datos del operador:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOperatorData();
  }, []);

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

  const loadMessagesAndTyping = async (touristId) => {
    if (!currentUser || !touristId) return;
    const opId = currentUser.id || currentUser.user_id;
    try {
      const [history, typingRes] = await Promise.all([
        api.getConversation(opId, touristId),
        api.getTypingStatus(touristId, opId).catch(() => ({ is_typing: false, is_online: false }))
      ]);
      setChatMessages(history || []);
      setIsTouristTyping(typingRes.is_typing || false);
      setIsTouristOnline(typingRes.is_online || false);
      setTouristLastSeen(typingRes.last_active || null);
    } catch (error) {
      console.error('Error al cargar mensajes en tiempo real:', error);
    }
  };

  const currentUserId = currentUser?.id || currentUser?.user_id;

  // Polling para tiempo real en bandeja de entrada y chat activo con optimización de visibilidad
  useEffect(() => {
    let interval;
    if (activeTab === 'mensajes' && currentUserId) {
      loadInbox();
      
      const runPolling = () => {
        if (document.hidden) return; // Pausar polling si la pestaña está oculta
        loadInbox();
        if (activeChatTouristId) {
          loadMessagesAndTyping(activeChatTouristId);
        }
      };
      
      interval = setInterval(runPolling, 2000); // 2 segundos para chatear en tiempo real responsivo
      
      const handleVisibilityChange = () => {
        if (!document.hidden) {
          loadInbox();
          if (activeChatTouristId) {
            loadMessagesAndTyping(activeChatTouristId);
          }
        }
      };
      document.addEventListener("visibilitychange", handleVisibilityChange);
      
      return () => {
        clearInterval(interval);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      };
    }
  }, [activeTab, currentUserId, activeChatTouristId]);

  const loadInbox = async () => {
    try {
      const opId = currentUser.id || currentUser.user_id;
      const msgs = await api.getInbox(opId);
      setInboxMessages(msgs || []);
    } catch (error) {
      console.error('Error al cargar la bandeja de entrada:', error);
    }
  };

  // Cargar chat específico
  const selectChat = async (touristId, touristName) => {
    setActiveChatTouristId(touristId);
    setActiveChatName(touristName);
    setChatLoading(true);
    setIsTouristTyping(false);
    setIsTouristOnline(false);
    setTouristLastSeen(null);
    try {
      const opId = currentUser.id || currentUser.user_id;
      const [history, typingRes] = await Promise.all([
        api.getConversation(opId, touristId),
        api.getTypingStatus(touristId, opId).catch(() => ({ is_typing: false, is_online: false }))
      ]);
      setChatMessages(history || []);
      setIsTouristTyping(typingRes.is_typing || false);
      setIsTouristOnline(typingRes.is_online || false);
      setTouristLastSeen(typingRes.last_active || null);
    } catch (error) {
      console.error('Error al cargar conversación:', error);
    } finally {
      setChatLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setReplyText(e.target.value);
    
    // Notificar al turista que está escribiendo
    if (currentUser && activeChatTouristId) {
      const opId = currentUser.id || currentUser.user_id;
      api.setTypingStatus(opId, activeChatTouristId, true).catch(() => {});
      
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      
      // Auto-apagar estado escribiendo tras 2.5s de inactividad
      typingTimeoutRef.current = setTimeout(() => {
        api.setTypingStatus(opId, activeChatTouristId, false).catch(() => {});
      }, 2500);
    }
  };

  // Enviar mensaje en chat
  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !activeChatTouristId || replySendingRef.current) return;

    replySendingRef.current = true;
    setReplySending(true);
    const opId = currentUser.id || currentUser.user_id;
    const textToSend = replyText.trim();
    setReplyText(''); // Limpiar el input INMEDIATAMENTE para evitar doble envío y dar retroalimentación instantánea

    try {
      // Apagar estado escribiendo inmediatamente al enviar
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      api.setTypingStatus(opId, activeChatTouristId, false).catch(() => {});

      await api.sendMessage({
        sender_id: opId,
        receiver_id: activeChatTouristId,
        content: textToSend
      });
      // Recargar conversación
      const history = await api.getConversation(opId, activeChatTouristId);
      setChatMessages(history || []);
    } catch (error) {
      console.error('Error al enviar respuesta:', error);
      setReplyText(textToSend); // Restaurar el texto original si falló
    } finally {
      replySendingRef.current = false;
      setReplySending(false);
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
      setChatMessages(prev => prev.map(m => m.id === msgId ? { ...m, content: editingText.trim(), updated_at: new Date().toISOString() } : m));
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
      setChatMessages(prev => prev.filter(m => m.id !== msgId));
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

  // 💱 FUNCIÓN DE FORMATO DE MONEDA INTERNA
  const _formatCurrency = (basePriceCOP) => {
    const convertedPrice = basePriceCOP * DASH_EXCHANGE_RATES[dashCurrency];
    return new Intl.NumberFormat(dashCurrency === 'COP' ? 'es-CO' : 'en-US', {
      style: 'currency', 
      currency: dashCurrency,
      minimumFractionDigits: dashCurrency === 'COP' ? 0 : 2,
      maximumFractionDigits: dashCurrency === 'COP' ? 0 : 2,
    }).format(convertedPrice);
  };

  // Confirmar/Cancelar Reserva
  const handleUpdateReservationStatus = async (resId, newStatus) => {
    try {
      setLoading(true);
      await api.updateReservation(resId, { status: newStatus });
      await loadOperatorData(); // Recargar datos
    } catch (error) {
      alert('Error al actualizar el estado de la reserva: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Obtener geolocalización GPS del navegador
  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("La geolocalización no está soportada por tu navegador.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setTourLat(position.coords.latitude.toFixed(6));
        setTourLng(position.coords.longitude.toFixed(6));
        if (!tourLoc) {
          setTourLoc("Ubicación por GPS");
        }
      },
      (error) => {
        console.error("Error obteniendo GPS:", error);
        alert("No se pudo obtener la ubicación GPS. Verifica los permisos de tu navegador.");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  // Guardar expedición (Crear o Editar)
  const handleSaveTour = async (e) => {
    e.preventDefault();
    if (!tourName || !tourPrice || !tourLoc) {
      setTourError('Por favor completa todos los campos requeridos');
      return;
    }

    setTourLoading(true);
    setTourError('');
    try {
      const opId = currentUser.id || currentUser.user_id;
      const tourData = {
        operator_id: opId,
        name: tourName,
        description: tourDesc,
        price: parseFloat(tourPrice),
        location: tourLoc,
        latitude: tourLat ? parseFloat(tourLat) : null,
        longitude: tourLng ? parseFloat(tourLng) : null,
        image: tourImg,
        available: true
      };

      if (editingTour) {
        await api.updateService(editingTour.id, tourData);
      } else {
        await api.createService(tourData);
      }

      // Cerrar y recargar
      setShowTourModal(false);
      setEditingTour(null);
      setTourName('');
      setTourDesc('');
      setTourPrice('');
      setTourLoc('');
      setTourImg('');
      setTourLat('');
      setTourLng('');
      await loadOperatorData();
    } catch (error) {
      setTourError(error.message || 'Error al guardar expedición');
    } finally {
      setTourLoading(false);
    }
  };

  // Eliminar Expedición
  const handleDeleteTour = async (tourId) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta expedición?')) return;
    try {
      setLoading(true);
      const opId = currentUser.id || currentUser.user_id;
      await api.deleteService(tourId, opId);
      await loadOperatorData();
    } catch (error) {
      alert('Error al eliminar servicio: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Guardar cambios perfil operador
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!profEmail || !profName) {
      setProfError('Email y Nombre Completo son obligatorios');
      return;
    }

    setProfLoading(true);
    setProfError('');
    setProfMsg('');

    try {
      const opId = currentUser.id || currentUser.user_id;
      const updateData = {
        email: profEmail,
        full_name: profName,
        phone: profPhone
      };
      if (profPass.trim()) {
        updateData.password = profPass;
      }

      const updated = await api.updateUser(opId, updateData);
      // Guardar de nuevo en localStorage
      localStorage.setItem('user', JSON.stringify(updated));
      setCurrentUser(updated);
      if (onUserUpdate) onUserUpdate(updated);
      setProfPass('');
      setProfMsg('Perfil actualizado con éxito');
    } catch (error) {
      setProfError(error.message || 'Error al actualizar perfil');
    } finally {
      setProfLoading(false);
    }
  };

  // Estadísticas calculadas dinámicamente
  const confirmedReservations = reservations.filter(r => r.status === 'confirmed' || r.status === 'completed');
  const pendingReservations = reservations.filter(r => r.status === 'pending');
  const totalRevenue = confirmedReservations.reduce((sum, r) => sum + (r.total_price || 0), 0);

  // Lista de clientes únicos de este operador
  const uniqueClients = [...new Set(reservations.map(r => r.tourist_id))].map(id => ({
    id,
    full_name: clientNames[id] || `Usuario #${id.substring(0,6)}`,
    reservationsCount: reservations.filter(r => r.tourist_id === id).length,
    revenue: reservations.filter(r => r.tourist_id === id && (r.status === 'confirmed' || r.status === 'completed')).reduce((sum, r) => sum + r.total_price, 0)
  }));

  const SidebarItem = ({ id, icon, label }) => {
    const isActive = activeTab === id;
    return (
      <button 
        onClick={() => setActiveTab(id)} 
        className={`w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2.5 mx-4 rounded-lg text-sm font-medium transition-colors text-left mb-1 ${
          isActive ? 'bg-[#1c3738] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        {icon}
        {label}
      </button>
    );
  };

  if (loading && reservations.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f4f7f6]">
        <div className="text-center font-custom-sans">
          <div className="w-12 h-12 border-4 border-[#1c3738] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Cargando panel de operador...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#f4f7f6] font-custom-sans text-gray-800">
      
      {/* HEADER */}
      <header className="h-16 bg-[#1c3738] text-white flex items-center justify-between px-6 shrink-0 shadow-md z-20">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="text-white p-1 hover:bg-white/10 rounded-lg transition-colors md:hidden focus:outline-none"
            aria-label="Abrir menú"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="font-custom-serif font-bold text-xl tracking-widest uppercase">Tadó Ecotur</h1>
          <span className="text-white/50 font-light text-sm hidden md:block">| {i.portal}</span>
        </div>
        
        <div className="flex items-center gap-4">
          {onGoHome && (
            <button 
              onClick={onGoHome}
              className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-full transition border border-white/15 flex items-center gap-1.5"
              title="Ir al Sitio Principal"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              <span className="hidden sm:inline">{dashLang === 'en' ? 'Public Site' : 'Sitio Público'}</span>
            </button>
          )}
          {/* SELECTORES LOCALES */}
          <div className="hidden sm:flex items-center gap-2 border-r border-white/20 pr-4 mr-1">
            <select 
              value={dashLang} 
              onChange={(e) => setDashLang(e.target.value)} 
              className="bg-transparent border border-white/40 rounded-md px-2 py-1 outline-none text-xs text-white cursor-pointer font-medium"
            >
              <option value="es" className="text-black">🇪🇸 ES</option>
              <option value="en" className="text-black">🇬🇧 EN</option>
              <option value="pt" className="text-black">🇧🇷 PT</option>
              <option value="fr" className="text-black">🇫🇷 FR</option>
              <option value="de" className="text-black">🇩🇪 DE</option>
              <option value="it" className="text-black">🇮🇹 IT</option>
            </select>
            <select 
              value={dashCurrency} 
              onChange={(e) => setDashCurrency(e.target.value)} 
              className="bg-transparent border border-white/40 rounded-md px-2 py-1 outline-none text-xs text-white cursor-pointer font-bold"
            >
              <option value="COP" className="text-black">COP</option>
              <option value="USD" className="text-black">USD</option>
              <option value="EUR" className="text-black">EUR</option>
              <option value="BRL" className="text-black">BRL</option>
            </select>
          </div>
          
          <div className="flex items-center gap-3 cursor-pointer hover:bg-white/10 px-3 py-1.5 rounded-full transition">
            {currentUser?.avatar ? (
              <img 
                src={currentUser.avatar} 
                alt="Avatar" 
                className="w-8 h-8 rounded-full object-cover border border-white/20"
              />
            ) : (
              <div className="w-8 h-8 bg-[#d4af37] text-white rounded-full flex items-center justify-center font-bold text-xs uppercase">
                 {currentUser?.full_name?.substring(0, 2) || 'OP'}
              </div>
            )}
            <span className="text-sm font-medium hidden md:block">{currentUser?.full_name || 'Operador'}</span>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* SIDEBAR */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col py-6 overflow-y-auto hidden md:flex shrink-0 z-10 shadow-[2px_0_10px_rgba(0,0,0,0.02)]">
          <nav className="flex-1">
            <SidebarItem id="resumen" label={i.sDash} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>} />
            <SidebarItem id="tours" label={i.sInv} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>} />
            <SidebarItem id="clientes" label={i.sCli} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>} />
            <SidebarItem id="reportes" label={i.sRep} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>} />
            <SidebarItem id="mensajes" label={i.sMsg} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>} />
            <SidebarItem id="social" label={i.sSocial} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>} />
            <div className="mt-8">
              <SidebarItem id="ajustes" label={i.sSet} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
            </div>
          </nav>
          <div className="p-4 mt-auto border-t border-gray-100 flex flex-col gap-2">
            {onGoHome && (
              <button onClick={onGoHome} className="w-[calc(100%-2rem)] mx-4 flex items-center gap-3 px-4 py-2.5 text-[#1c3738] hover:bg-[#1c3738]/5 rounded-lg text-sm font-medium transition-colors text-left">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                {dashLang === 'en' ? 'View Public Site' : 'Ver Sitio Público'}
              </button>
            )}
            <button onClick={onLogout} className="w-[calc(100%-2rem)] mx-4 flex items-center gap-3 px-4 py-2.5 text-red-500 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors text-left">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              {i.sOut}
            </button>
          </div>
        </aside>

        {/* MOBILE SIDEBAR DRAWER */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden animate-in fade-in duration-300">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsMobileMenuOpen(false)}></div>
            <aside className="relative w-64 bg-white h-full flex flex-col py-6 overflow-y-auto shadow-2xl animate-in slide-in-from-left duration-300">
              <div className="px-6 pb-4 border-b border-gray-100 flex justify-between items-center mb-2">
                <span className="font-custom-serif font-bold text-[#1c3738] text-lg uppercase tracking-wider">Menú Panel</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-gray-600 text-lg p-1">✕</button>
              </div>

              {/* SELECTORES LOCALES EN MÓVIL */}
              <div className="px-6 py-3 border-b border-gray-100 flex flex-col gap-3 mb-4 bg-gray-50/50">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{dashLang === 'en' ? 'Language' : 'Idioma'}</span>
                  <select 
                    value={dashLang} 
                    onChange={(e) => setDashLang(e.target.value)} 
                    className="bg-white border border-gray-200 rounded-md px-2 py-1 outline-none text-xs text-gray-700 cursor-pointer font-medium"
                  >
                    <option value="es">🇪🇸 ES</option>
                    <option value="en">🇬🇧 EN</option>
                    <option value="pt">🇧🇷 PT</option>
                    <option value="fr">🇫🇷 FR</option>
                    <option value="de">🇩🇪 DE</option>
                    <option value="it">🇮🇹 IT</option>
                  </select>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{dashLang === 'en' ? 'Currency' : 'Moneda'}</span>
                  <select 
                    value={dashCurrency} 
                    onChange={(e) => setDashCurrency(e.target.value)} 
                    className="bg-white border border-gray-200 rounded-md px-2 py-1 outline-none text-xs text-gray-700 cursor-pointer font-bold"
                  >
                    <option value="COP">COP</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="BRL">BRL</option>
                  </select>
                </div>
              </div>
              <nav className="flex-grow">
                <button onClick={() => { setActiveTab('resumen'); setIsMobileMenuOpen(false); }} className={`w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2.5 mx-4 rounded-lg text-sm font-medium transition-colors text-left mb-1 ${activeTab === 'resumen' ? 'bg-[#1c3738] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                  {i.sDash}
                </button>
                <button onClick={() => { setActiveTab('tours'); setIsMobileMenuOpen(false); }} className={`w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2.5 mx-4 rounded-lg text-sm font-medium transition-colors text-left mb-1 ${activeTab === 'tours' ? 'bg-[#1c3738] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                  {i.sInv}
                </button>
                <button onClick={() => { setActiveTab('clientes'); setIsMobileMenuOpen(false); }} className={`w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2.5 mx-4 rounded-lg text-sm font-medium transition-colors text-left mb-1 ${activeTab === 'clientes' ? 'bg-[#1c3738] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                  {i.sCli}
                </button>
                <button onClick={() => { setActiveTab('reportes'); setIsMobileMenuOpen(false); }} className={`w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2.5 mx-4 rounded-lg text-sm font-medium transition-colors text-left mb-1 ${activeTab === 'reportes' ? 'bg-[#1c3738] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                  {i.sRep}
                </button>
                <button onClick={() => { setActiveTab('mensajes'); setIsMobileMenuOpen(false); }} className={`w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2.5 mx-4 rounded-lg text-sm font-medium transition-colors text-left mb-1 ${activeTab === 'mensajes' ? 'bg-[#1c3738] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                  {i.sMsg}
                </button>
                <button onClick={() => { setActiveTab('social'); setIsMobileMenuOpen(false); }} className={`w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2.5 mx-4 rounded-lg text-sm font-medium transition-colors text-left mb-1 ${activeTab === 'social' ? 'bg-[#1c3738] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
                  {i.sSocial}
                </button>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button onClick={() => { setActiveTab('ajustes'); setIsMobileMenuOpen(false); }} className={`w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2.5 mx-4 rounded-lg text-sm font-medium transition-colors text-left mb-1 ${activeTab === 'ajustes' ? 'bg-[#1c3738] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {i.sSet}
                  </button>
                </div>
              </nav>
              <div className="p-4 mt-auto border-t border-gray-100 flex flex-col gap-2">
                {onGoHome && (
                  <button onClick={() => { onGoHome(); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-[#1c3738] hover:bg-[#1c3738]/5 rounded-lg text-sm font-medium transition-colors text-left">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                    {dashLang === 'en' ? 'Public Site' : 'Sitio Público'}
                  </button>
                )}
                <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-red-500 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors text-left">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                  {i.sOut}
                </button>
              </div>
            </aside>
          </div>
        )}

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          
          {/* TAB: RESUMEN */}
          {activeTab === 'resumen' && (
            <div className="animate-in fade-in duration-300">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                  <h1 className="text-2xl font-custom-sans font-bold text-gray-800">{i.welcome}, {currentUser?.full_name}!</h1>
                  <p className="text-xs text-gray-500 mt-1">Tu portal de operador dinámico • Tadó Ecotur</p>
                </div>
              </div>

              <div className="flex flex-col xl:flex-row gap-6">
                <div className="flex-1 flex flex-col gap-6">
                  <h2 className="text-lg font-bold text-gray-800 font-custom-sans">{i.overview}</h2>

                  {/* KPI CARDS */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                      <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">{i.confTitle}</h3>
                      <span className="text-3xl font-custom-sans text-gray-900 block mb-3 font-semibold">{confirmedReservations.length}</span>
                      <span className="text-[11px] text-[#3fa37c] font-bold bg-[#e8f3ee] px-2 py-1 rounded">Ingresos: {_formatCurrency(totalRevenue)}</span>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                      <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">{i.pendTitle}</h3>
                      <span className="text-3xl font-custom-sans text-[#d4af37] block mb-3 font-semibold">{pendingReservations.length}</span>
                      <span className="text-[11px] text-[#d4af37] font-bold bg-yellow-50 px-2 py-1 rounded">Espera tu confirmación</span>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">{i.scoreTitle}</h3>
                        <span className="text-3xl font-custom-sans text-gray-900 block font-semibold">{operatorScore.toFixed(1)} <span className="text-lg text-gray-400">/ 5.0</span></span>
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                         <span className="text-[10px] font-bold text-gray-400 uppercase">Reviews: {totalReviews}</span>
                         <div className="flex-1 bg-gray-200 rounded-full h-1.5"><div className="bg-[#d4af37] h-1.5 rounded-full" style={{width: `${(operatorScore / 5.0) * 100}%`}}></div></div>
                      </div>
                    </div>
                  </div>

                  {/* REVENUE CHARTS (Mock visual) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col h-60">
                      <h3 className="text-sm font-bold text-gray-800 mb-4">{i.trends}</h3>
                      <div className="flex-1 relative flex items-end pt-4 border-b border-l border-gray-200 pb-2 pl-2">
                         <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                           <path d="M0,80 L20,50 L40,60 L70,20 L100,40 L100,100 L0,100 Z" fill="#fcf5eb" />
                           <path d="M0,80 L20,50 L40,60 L70,20 L100,40" fill="none" stroke="#1c3738" strokeWidth="2.5" />
                         </svg>
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-500 mt-2 font-medium">
                        {i.months.slice(0, 7).map((m, idx) => <span key={idx}>{m}</span>)}
                      </div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col h-60">
                      <h3 className="text-sm font-bold text-gray-800 mb-4">{i.revenue}</h3>
                      <div className="flex-1 flex items-end gap-3 border-b border-l border-gray-200 pb-2 pl-2 pt-4">
                        <div className="w-full bg-[#2a4d4c] rounded-t-sm hover:opacity-80 transition-opacity" style={{height: '25%'}}></div>
                        <div className="w-full bg-[#2a4d4c] rounded-t-sm hover:opacity-80 transition-opacity" style={{height: '35%'}}></div>
                        <div className="w-full bg-[#2a4d4c] rounded-t-sm hover:opacity-80 transition-opacity" style={{height: '40%'}}></div>
                        <div className="w-full bg-[#2a4d4c] rounded-t-sm hover:opacity-80 transition-opacity" style={{height: '45%'}}></div>
                        <div className="w-full bg-[#2a4d4c] rounded-t-sm hover:opacity-80 transition-opacity" style={{height: '60%'}}></div>
                        <div className="w-full bg-[#2a4d4c] rounded-t-sm hover:opacity-80 transition-opacity" style={{height: '75%'}}></div>
                        <div className="w-full bg-[#d4af37] rounded-t-sm hover:opacity-80 transition-opacity shadow-md" style={{height: `${(totalRevenue > 0 ? 90 : 10)}%`}}></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-500 mt-2 font-medium">
                        {i.months.slice(3, 12).map((m, idx) => <span key={idx}>{m}</span>)}
                      </div>
                    </div>
                  </div>

                  {/* TABLA DE RESERVAS RECIENTES REALES */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="px-6 py-5 flex justify-between items-center bg-white border-b border-gray-100">
                      <h3 className="text-base font-bold text-gray-800">{i.recent}</h3>
                    </div>
                    
                    <div className="overflow-x-auto">
                      {reservations.length === 0 ? (
                        <p className="p-8 text-center text-sm text-gray-500">{i.noReservations}</p>
                      ) : (
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-y border-gray-200 bg-gray-50/50 text-gray-500 text-[11px] font-bold">
                              <th className="px-6 py-3">{i.thId}</th>
                              <th className="px-6 py-3">{i.thClient}</th>
                              <th className="px-6 py-3">{i.thTour}</th>
                              <th className="px-6 py-3">{i.thDate}</th>
                              <th className="px-6 py-3">{i.thStatus}</th>
                              <th className="px-6 py-3">{i.thRev}</th>
                              <th className="px-6 py-3 text-center">{i.actions}</th>
                            </tr>
                          </thead>
                          <tbody className="text-[13px] text-gray-700 font-medium">
                            {reservations.slice(0, 10).map((res) => (
                              <tr key={res.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 text-xs text-gray-500">#{res.id.substring(res.id.length-8)}</td>
                                <td className="px-6 py-4">{clientNames[res.tourist_id] || `Turista (#${res.tourist_id.substring(0,5)})`}</td>
                                <td className="px-6 py-4 text-gray-800 font-bold">{res.service_name}</td>
                                <td className="px-6 py-4 text-gray-500">{new Date(res.check_in).toLocaleDateString()}</td>
                                <td className="px-6 py-4">
                                  <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                                    res.status === 'confirmed' ? 'bg-[#e8f3ee] text-[#3fa37c]' :
                                    res.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border border-yellow-200' :
                                    res.status === 'cancelled' ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600'
                                  }`}>
                                    {res.status === 'confirmed' ? i.stConf :
                                     res.status === 'pending' ? i.stPend :
                                     res.status === 'cancelled' ? i.stCanc : res.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4 font-semibold">{_formatCurrency(res.total_price)}</td>
                                <td className="px-6 py-4">
                                  {res.status === 'pending' && (
                                    <div className="flex gap-2 justify-center">
                                      <button 
                                        onClick={() => handleUpdateReservationStatus(res.id, 'confirmed')}
                                        className="bg-[#3fa37c] hover:bg-[#2d7d5d] text-white text-[10px] font-bold px-2 py-1 rounded transition"
                                      >
                                        {i.confirmBook}
                                      </button>
                                      <button 
                                        onClick={() => handleUpdateReservationStatus(res.id, 'cancelled')}
                                        className="bg-red-500 hover:bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded transition"
                                      >
                                        {i.cancelBook}
                                      </button>
                                    </div>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>
                </div>

                {/* ACCIONES LATERALES */}
                <div className="w-full xl:w-72 shrink-0 flex flex-col gap-6">
                  <h2 className="text-lg font-bold text-gray-800 font-custom-sans">{i.action}</h2>
                  
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <h3 className="text-sm font-bold text-gray-800 mb-2">{i.manageT}</h3>
                    <p className="text-[11px] text-gray-500 leading-relaxed mb-4">{i.manageD}</p>
                    <button onClick={() => setActiveTab('tours')} className="bg-[#2a4d4c] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#1c3738] shadow-sm transition-colors w-full">
                      {i.manageB}
                    </button>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <h3 className="text-sm font-bold text-gray-800 mb-2">{i.createT}</h3>
                    <p className="text-[11px] text-gray-500 leading-relaxed mb-4">{i.createD}</p>
                    <button onClick={() => { setEditingTour(null); setShowTourModal(true); }} className="bg-[#2a4d4c] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#1c3738] shadow-sm transition-colors w-full">
                      {i.createB}
                    </button>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <h3 className="text-sm font-bold text-gray-800 mb-2">{i.inqT}</h3>
                    <p className="text-[11px] text-gray-500 leading-relaxed mb-4">{i.inqD}</p>
                    <button onClick={() => setActiveTab('mensajes')} className="bg-[#2a4d4c] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#1c3738] shadow-sm transition-colors w-full">
                      {i.inqB}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: INVENTARIO / EXPEDICIONES (REAL CRUD) */}
          {activeTab === 'tours' && (
            <div className="animate-in fade-in duration-300">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">{i.sInv}</h1>
                  <p className="text-xs text-gray-500 mt-1">Crea y gestiona las experiencias que ofreces a los turistas</p>
                </div>
                <button 
                  onClick={() => { setEditingTour(null); setTourName(''); setTourDesc(''); setTourPrice(''); setTourLoc(''); setTourImg(''); setShowTourModal(true); }}
                  className="bg-[#1c3738] hover:bg-[#122425] text-white font-bold text-xs uppercase tracking-widest px-4 py-2.5 rounded-xl shadow-md transition"
                >
                  + {i.createB}
                </button>
              </div>

              {operatorServices.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-2xl border border-gray-200 shadow-sm">
                  <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                  <p className="text-gray-500 text-sm font-medium">No has creado expediciones todavía. Comienza agregando una experiencia.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {operatorServices.map(svc => (
                    <div key={svc.id} className="bg-white rounded-3xl shadow-sm hover:shadow-md border border-gray-200/80 overflow-hidden flex flex-col justify-between transition-all duration-300">
                      <div>
                        {/* Imagen de la publicación */}
                        <div className="relative h-48 w-full bg-gray-50 overflow-hidden group">
                          {svc.image ? (
                            <img 
                              src={svc.image} 
                              alt={svc.name} 
                              className="w-full h-full object-cover transition-transform duration-550 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#1c3738]/20 to-[#1c3738]/5 flex flex-col items-center justify-center text-[#1c3738]/40 gap-2">
                              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span className="text-[10px] font-bold uppercase tracking-wider">Sin Imagen</span>
                            </div>
                          )}
                          <div className="absolute top-4 left-4">
                            <span className="bg-white/90 backdrop-blur-md text-[#1c3738] text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm border border-white/50">
                              {svc.location}
                            </span>
                          </div>
                          <div className="absolute top-4 right-4">
                            <span className="bg-[#e8f3ee] text-[#3fa37c] text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                              Activo
                            </span>
                          </div>
                        </div>

                        {/* Contenido de texto */}
                        <div className="p-5">
                          <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-1">{svc.name}</h3>
                          <p className="text-xs text-gray-500 leading-relaxed mb-1 line-clamp-3">{svc.description || 'Sin descripción.'}</p>
                        </div>
                      </div>

                      {/* Pie de la tarjeta */}
                      <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex justify-between items-center">
                        <span className="text-base font-extrabold text-[#1c3738]">{_formatCurrency(svc.price)}</span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              setEditingTour(svc);
                              setTourName(svc.name);
                              setTourDesc(svc.description || '');
                              setTourPrice(svc.price.toString());
                              setTourLoc(svc.location);
                              setTourImg(svc.image || '');
                              setTourLat(svc.latitude ? svc.latitude.toString() : '');
                              setTourLng(svc.longitude ? svc.longitude.toString() : '');
                              setShowTourModal(true);
                            }}
                            className="bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold px-3 py-2 rounded-xl transition border border-gray-200"
                          >
                            Editar
                          </button>
                          <button 
                            onClick={() => handleDeleteTour(svc.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold px-3 py-2 rounded-xl transition"
                          >
                            {i.delete}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: CLIENTES */}
          {activeTab === 'clientes' && (
            <div className="animate-in fade-in duration-300">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.sCli}</h1>
              <p className="text-xs text-gray-500 mb-6">Listado de turistas que han reservado tus servicios</p>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                {uniqueClients.length === 0 ? (
                  <p className="p-8 text-center text-sm text-gray-500">No tienes clientes registrados todavía.</p>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/50 text-gray-500 text-[11px] font-bold border-b border-gray-200">
                        <th className="px-6 py-4">Nombre de Cliente</th>
                        <th className="px-6 py-4">ID de Cuenta</th>
                        <th className="px-6 py-4 text-center">Reservas Realizadas</th>
                        <th className="px-6 py-4 text-right">Inversión Confirmada</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-700 font-medium">
                      {uniqueClients.map(cli => (
                        <tr key={cli.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-bold text-[#1c3738]">{cli.full_name}</td>
                          <td className="px-6 py-4 text-xs text-gray-400">#{cli.id}</td>
                          <td className="px-6 py-4 text-center font-semibold">{cli.reservationsCount}</td>
                          <td className="px-6 py-4 text-right font-bold text-[#3fa37c]">{_formatCurrency(cli.revenue)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB: REPORTES DE INGRESOS */}
          {activeTab === 'reportes' && (
            <div className="animate-in fade-in duration-300">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.sRep}</h1>
              <p className="text-xs text-gray-500 mb-6">Auditoría detallada de ingresos mensuales acumulados</p>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Ingresos Totales en COP</span>
                  <span className="text-3xl font-black text-[#1c3738]">{_formatCurrency(totalRevenue)}</span>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Reservas Completadas/Confirmadas</span>
                  <span className="text-3xl font-black text-gray-900">{confirmedReservations.length}</span>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Promedio por Reserva</span>
                  <span className="text-3xl font-black text-[#3fa37c]">
                    {confirmedReservations.length > 0 ? _formatCurrency(totalRevenue / confirmedReservations.length) : _formatCurrency(0)}
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-sm font-bold text-gray-800 mb-4">Desglose de Reservas Liquidadas</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider pb-2">
                        <th className="py-3">ID Reserva</th>
                        <th className="py-3">Expedición</th>
                        <th className="py-3">Fecha del Viaje</th>
                        <th className="py-3 text-center">Viajeros</th>
                        <th className="py-3 text-right">Monto Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {confirmedReservations.map(r => (
                        <tr key={r.id} className="border-b border-gray-100 hover:bg-neutral-50 font-medium">
                          <td className="py-3 text-gray-400">#{r.id.substring(r.id.length-8)}</td>
                          <td className="py-3 font-bold">{r.service_name}</td>
                          <td className="py-3 text-gray-500">{new Date(r.check_in).toLocaleDateString()}</td>
                          <td className="py-3 text-center">{r.number_of_people}</td>
                          <td className="py-3 text-right font-bold text-[#1c3738]">{_formatCurrency(r.total_price)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB: MENSAJERÍA DIRECTA CON CHAT */}
          {activeTab === 'mensajes' && (
            <div className="animate-in fade-in duration-300 h-full flex flex-col">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.sMsg}</h1>
              <p className="text-xs text-gray-500 mb-6">Conversaciones directas y soporte a turistas en tiempo real</p>

              <div className="bg-white rounded-2xl border border-gray-200 flex flex-col md:flex-row flex-grow overflow-hidden shadow-sm min-h-[500px]">
                {/* LISTA DE CONTACTOS CHATS */}
                <div className={`w-full md:w-1/3 border-r border-gray-200 overflow-y-auto bg-gray-50/50 shrink-0 ${activeChatTouristId ? 'hidden md:block' : 'block'}`}>
                  <div className="p-4 border-b border-gray-200">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Bandeja de Entrada</span>
                  </div>
                  {inboxMessages.length === 0 ? (
                    <p className="p-6 text-center text-xs text-gray-400">No hay mensajes recibidos.</p>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {/* Agrupar mensajes recibidos por sender_id */}
                      {[...new Map(inboxMessages.map(m => [m.sender_id, m])).values()].map(msg => {
                        const name = clientNames[msg.sender_id] || `Turista (#${msg.sender_id.substring(0,5)})`;
                        const isActive = activeChatTouristId === msg.sender_id;
                        return (
                          <button 
                            key={msg.id}
                            onClick={() => selectChat(msg.sender_id, name)}
                            className={`w-full p-4 text-left transition-colors hover:bg-gray-100 flex items-start gap-3 ${
                              isActive ? 'bg-[#1c3738]/5 border-l-4 border-[#1c3738]' : ''
                            }`}
                          >
                            <div className="w-10 h-10 rounded-full bg-[#d4af37] text-white flex items-center justify-center font-bold text-xs uppercase shrink-0">
                              {name.substring(0,2)}
                            </div>
                            <div className="flex-grow min-w-0">
                              <div className="flex justify-between items-baseline">
                                <h4 className="text-sm font-bold text-gray-800 truncate">{name}</h4>
                                <span className="text-[10px] text-gray-400">{new Date(msg.created_at).toLocaleDateString()}</span>
                              </div>
                              <p className="text-xs text-gray-500 truncate mt-1">{msg.content}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* VENTANA CHAT ACTIVO */}
                <div className={`flex-grow flex flex-col justify-between bg-white ${activeChatTouristId ? 'block' : 'hidden md:flex'}`}>
                  {activeChatTouristId ? (
                    <>
                      {/* Header chat */}
                      <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gray-50/50">
                        <div className="flex items-center gap-3">
                          {/* Botón de Regreso en Móviles */}
                          <button 
                            onClick={() => setActiveChatTouristId(null)}
                            className="md:hidden text-gray-500 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-150 transition-colors focus:outline-none shrink-0"
                            aria-label="Volver a la bandeja"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <div className="w-9 h-9 rounded-full bg-[#d4af37] text-white flex items-center justify-center font-bold text-xs uppercase shrink-0">
                            {activeChatName.substring(0,2)}
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-gray-855 truncate max-w-[150px] sm:max-w-[200px]">{activeChatName}</h3>
                            {isTouristTyping ? (
                              <span className="text-[10px] text-green-500 font-bold italic animate-pulse">
                                escribiendo...
                              </span>
                            ) : isTouristOnline ? (
                              <span className="text-[10px] text-green-500 font-bold flex items-center gap-1">
                                <span className="h-1.5 w-1.5 bg-green-500 rounded-full block animate-ping"></span>
                                En línea
                              </span>
                            ) : (
                              <span className="text-[10px] text-gray-400 font-semibold">
                                {formatLastSeen(touristLastSeen)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Log de mensajes */}
                      <div className="flex-1 p-6 overflow-y-auto space-y-4 max-h-[380px] bg-neutral-50/50">
                        {chatLoading ? (
                          <div className="text-center py-10"><div className="w-6 h-6 border-2 border-[#1c3738] border-t-transparent rounded-full animate-spin mx-auto"></div></div>
                        ) : (
                          (() => {
                            const grouped = groupMessagesByDate(chatMessages);
                            return Object.keys(grouped).map(dateStr => (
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
                                      <div className={`relative max-w-[70%] rounded-2xl p-3 text-xs shadow-sm font-medium flex flex-col ${
                                        isMe ? 'bg-[#1c3738] text-white rounded-tr-none' : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
                                      }`}>
                                        {isEditing ? (
                                          <div className="flex flex-col gap-2 min-w-[200px]">
                                            <input 
                                              type="text" 
                                              value={editingText}
                                              onChange={(e) => setEditingText(e.target.value)}
                                              className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs text-gray-855 outline-none focus:border-[#1c3738] bg-white font-medium"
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
                            ));
                          })()
                        )}
                        
                        {isTouristTyping && (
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
                      </div>

                      {/* Input enviar respuesta */}
                      <form onSubmit={handleSendReply} className="p-4 border-t border-gray-200 flex gap-2">
                        <input 
                          type="text" 
                          placeholder={i.typeMsg}
                          value={replyText}
                          onChange={handleInputChange}
                          className="flex-grow border border-gray-300 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                        />
                        <button 
                          type="submit"
                          disabled={replySending}
                          className="bg-[#1c3738] hover:bg-[#122425] text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition shrink-0 disabled:opacity-50"
                        >
                          {replySending ? '...' : i.sendMsg}
                        </button>
                      </form>
                    </>
                  ) : (
                    <div className="flex-grow flex flex-col items-center justify-center p-8 text-center bg-gray-50/20">
                      <svg className="w-12 h-12 text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                      <h4 className="font-bold text-gray-700 text-sm mb-1">{i.chatTitle}</h4>
                      <p className="text-xs text-gray-400 max-w-xs leading-relaxed">Selecciona una conversación de tu lista de soporte para responder mensajes de turistas.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB: RESEÑAS Y PREGUNTAS (SOCIAL) */}
          {activeTab === 'social' && (
            <div className="animate-in fade-in duration-300">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Reseñas y Preguntas</h1>
              <p className="text-xs text-gray-500 mb-6">Administra las opiniones, calificaciones y consultas públicas de tus publicaciones</p>

              {/* Subtabs Navigation */}
              <div className="flex gap-4 border-b border-gray-200 mb-6 overflow-x-auto whitespace-nowrap pb-1">
                <button 
                  onClick={() => setSocialSubTab('reviews')}
                  className={`pb-3 font-bold text-sm tracking-wide transition-all border-b-2 flex items-center gap-2 px-1 ${
                    socialSubTab === 'reviews' ? 'border-[#1c3738] text-[#1c3738]' : 'border-transparent text-gray-400 hover:text-gray-600'
                  }`}
                >
                  ⭐ Reseñas de Viajeros ({opReviews.length})
                </button>
                <button 
                  onClick={() => setSocialSubTab('comments')}
                  className={`pb-3 font-bold text-sm tracking-wide transition-all border-b-2 flex items-center gap-2 px-1 ${
                    socialSubTab === 'comments' ? 'border-[#1c3738] text-[#1c3738]' : 'border-transparent text-gray-400 hover:text-gray-600'
                  }`}
                >
                  💬 Preguntas & Comentarios ({opComments.length})
                </button>
              </div>

              {/* Subtab Content: Reviews */}
              {socialSubTab === 'reviews' && (
                <div className="space-y-4">
                  {opReviews.length === 0 ? (
                    <div className="bg-white p-12 text-center rounded-2xl border border-gray-200 shadow-sm max-w-2xl">
                      <p className="text-gray-500 text-sm font-medium">Aún no has recibido reseñas en tus expediciones.</p>
                    </div>
                  ) : (
                    opReviews.map(rev => (
                      <div key={rev.id} className="bg-white p-5 md:p-6 rounded-2xl border border-gray-200 shadow-sm max-w-3xl flex flex-col sm:flex-row gap-4">
                        <div className="flex items-center sm:items-start gap-3 sm:gap-0 shrink-0">
                          {clientAvatars[rev.tourist_id] ? (
                            <img 
                              src={clientAvatars[rev.tourist_id]} 
                              alt="Avatar" 
                              className="w-10 h-10 rounded-full object-cover border border-gray-200 shadow-xs"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-[#d4af37] text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs shrink-0">
                              {(clientNames[rev.tourist_id] || "Turista").substring(0, 2)}
                            </div>
                          )}
                          <div className="sm:hidden">
                            <h4 className="font-bold text-sm text-gray-800">{clientNames[rev.tourist_id] || "Viajero EcoTur"}</h4>
                            <span className="text-[10px] text-gray-400">{new Date(rev.created_at || Date.now()).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex-grow space-y-2">
                          <div className="hidden sm:flex flex-wrap justify-between items-start gap-2">
                            <div>
                              <h4 className="font-bold text-sm text-gray-800">{clientNames[rev.tourist_id] || "Viajero EcoTur"}</h4>
                              <span className="text-[10px] text-gray-400">{new Date(rev.created_at || Date.now()).toLocaleDateString()}</span>
                            </div>
                            <span className="bg-[#1c3738]/10 text-[#1c3738] text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                              {rev.service_name}
                            </span>
                          </div>
                          <div className="sm:hidden flex justify-between items-center mt-1">
                            <span className="bg-[#1c3738]/10 text-[#1c3738] text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                              {rev.service_name}
                            </span>
                          </div>
                          {/* Rating Stars */}
                          <div className="text-amber-400 text-xs font-bold font-mono">
                            {"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)} <span className="text-gray-500 font-medium ml-1">({rev.rating}/5)</span>
                          </div>
                          <h5 className="font-bold text-xs text-gray-850 uppercase mt-2">{rev.title}</h5>
                          <p className="text-xs text-gray-650 leading-relaxed font-light">{rev.description}</p>

                          {/* Reply Box for Reviews */}
                          {rev.reply ? (
                            <div className="bg-[#1c3738]/5 border-l-4 border-[#1c3738] p-4 rounded-xl space-y-1 mt-3">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-[9px] text-[#1c3738] font-bold uppercase tracking-wider">Tu Respuesta del Operador</span>
                                <button 
                                  onClick={() => setReviewReplyText(prev => ({ ...prev, [rev.id]: rev.reply }))}
                                  className="text-[10px] text-indigo-600 hover:text-indigo-850 font-bold uppercase transition"
                                >
                                  Editar
                                </button>
                              </div>
                              
                              {reviewReplyText[rev.id] !== undefined ? (
                                <form onSubmit={(e) => { e.preventDefault(); handleReplyToReview(rev.id, reviewReplyText[rev.id]); }} className="space-y-2 mt-2">
                                  <textarea 
                                    className="w-full border border-gray-300 rounded-xl p-3 text-xs outline-none bg-white font-medium animate-in fade-in duration-200"
                                    value={reviewReplyText[rev.id]}
                                    onChange={(e) => setReviewReplyText(prev => ({ ...prev, [rev.id]: e.target.value }))}
                                    placeholder="Modifica tu respuesta..."
                                    rows="2"
                                  />
                                  <div className="flex gap-2 justify-end">
                                    <button 
                                      type="button" 
                                      onClick={() => setReviewReplyText(prev => { const copy = { ...prev }; delete copy[rev.id]; return copy; })}
                                      className="text-gray-500 font-bold uppercase tracking-widest text-[9px] px-2 py-1 rounded hover:bg-gray-100"
                                    >
                                      Cancelar
                                    </button>
                                    <button 
                                      type="submit" 
                                      className="bg-[#1c3738] text-white font-bold uppercase tracking-widest text-[9px] px-3 py-1 rounded shadow-sm hover:bg-[#122425]"
                                    >
                                      Actualizar
                                    </button>
                                  </div>
                                </form>
                              ) : (
                                <p className="text-xs text-gray-650 leading-relaxed font-light">{rev.reply}</p>
                              )}
                            </div>
                          ) : (
                            <form onSubmit={(e) => { e.preventDefault(); handleReplyToReview(rev.id, reviewReplyText[rev.id]); }} className="space-y-2 pt-2 border-t border-dashed border-gray-100">
                              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block mb-1">Responder Reseña</span>
                              <div className="flex flex-col sm:flex-row gap-2">
                                <textarea 
                                  className="flex-grow border border-gray-300 rounded-xl p-3 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
                                  value={reviewReplyText[rev.id] || ''}
                                  onChange={(e) => setReviewReplyText(prev => ({ ...prev, [rev.id]: e.target.value }))}
                                  placeholder="Escribe tu respuesta a esta reseña..."
                                  rows="2"
                                />
                                <button 
                                  type="submit" 
                                  className="bg-[#1c3738] hover:bg-[#122425] text-white px-5 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition shrink-0 shadow-sm sm:self-end"
                                >
                                  Responder
                                </button>
                              </div>
                            </form>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Subtab Content: Comments */}
              {socialSubTab === 'comments' && (
                <div className="space-y-4">
                  {/* Formulario para publicar nuevo comentario propio */}
                  <div className="bg-white p-5 md:p-6 rounded-2xl border border-gray-200 shadow-sm max-w-3xl mb-6">
                    <h4 className="font-bold text-sm text-gray-800 mb-3 uppercase tracking-wider">Publicar comentario en mis expediciones</h4>
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      const tourTitle = e.target.elements.tourSelect.value;
                      const content = e.target.elements.commentText.value.trim();
                      if (!tourTitle || !content) {
                        alert("Por favor elige una expedición y escribe el comentario.");
                        return;
                      }
                      try {
                        setLoading(true);
                        const opId = currentUser.id || currentUser.user_id;
                        await api.createComment({
                          tourist_id: opId,
                          operator_id: opId,
                          service_name: tourTitle,
                          content: content
                        });
                        e.target.reset();
                        await loadOperatorData();
                        alert("Comentario publicado correctamente.");
                      } catch (error) {
                        alert("Error al publicar comentario: " + error.message);
                      } finally {
                        setLoading(false);
                      }
                    }} className="space-y-3">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <select 
                          name="tourSelect" 
                          required
                          className="border border-gray-300 rounded-xl px-4 py-2.5 text-xs outline-none bg-white font-medium"
                        >
                          <option value="">-- Selecciona una expedición --</option>
                          {operatorServices.map(svc => (
                            <option key={svc.id} value={svc.name}>{svc.name}</option>
                          ))}
                        </select>
                        <input 
                          type="text" 
                          name="commentText"
                          required
                          placeholder="Escribe un comentario o aclaración sobre tu servicio..."
                          className="flex-grow border border-gray-300 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
                        />
                        <button 
                          type="submit" 
                          className="bg-[#1c3738] hover:bg-[#122425] text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition shrink-0"
                        >
                          Comentar
                        </button>
                      </div>
                    </form>
                  </div>

                  {opComments.length === 0 ? (
                    <div className="bg-white p-12 text-center rounded-2xl border border-gray-200 shadow-sm max-w-2xl">
                      <p className="text-gray-500 text-sm font-medium">Aún no has recibido preguntas de turistas en tus publicaciones.</p>
                    </div>
                  ) : (
                    opComments.map(comm => (
                      <div key={comm.id} className="bg-white p-5 md:p-6 rounded-2xl border border-gray-200 shadow-sm max-w-3xl flex flex-col sm:flex-row gap-4">
                        <div className="flex items-center sm:items-start gap-3 sm:gap-0 shrink-0">
                          {clientAvatars[comm.tourist_id] ? (
                            <img 
                              src={clientAvatars[comm.tourist_id]} 
                              alt="Avatar" 
                              className="w-10 h-10 rounded-full object-cover border border-gray-200 shadow-xs"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs shrink-0">
                              {(clientNames[comm.tourist_id] || "Viajero").substring(0, 2)}
                            </div>
                          )}
                          <div className="sm:hidden">
                            <h4 className="font-bold text-sm text-gray-800">{clientNames[comm.tourist_id] || "Viajero EcoTur"}</h4>
                            <span className="text-[10px] text-gray-400">{new Date(comm.created_at || Date.now()).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex-grow space-y-3">
                          <div className="hidden sm:flex flex-wrap justify-between items-start gap-2">
                            <div>
                              <h4 className="font-bold text-sm text-gray-800">{clientNames[comm.tourist_id] || "Viajero EcoTur"}</h4>
                              <span className="text-[10px] text-gray-400">{new Date(comm.created_at || Date.now()).toLocaleDateString()}</span>
                            </div>
                            <span className="bg-[#1c3738]/10 text-[#1c3738] text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                              {comm.service_name}
                            </span>
                          </div>
                          <div className="sm:hidden flex justify-between items-center mt-1">
                            <span className="bg-[#1c3738]/10 text-[#1c3738] text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                              {comm.service_name}
                            </span>
                          </div>
                          <p className="text-xs text-gray-750 leading-relaxed bg-[#f8faf9] p-3 rounded-xl border border-gray-100 font-medium">{comm.content}</p>

                          {/* Reply Box */}
                          {comm.reply ? (
                            <div className="bg-[#1c3738]/5 border-l-4 border-[#1c3738] p-4 rounded-xl space-y-1 mt-3">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-[9px] text-[#1c3738] font-bold uppercase tracking-wider">Tu Respuesta del Operador</span>
                                <button 
                                  onClick={() => setCommentReplyText(prev => ({ ...prev, [comm.id]: comm.reply }))}
                                  className="text-[10px] text-indigo-600 hover:text-indigo-850 font-bold uppercase transition"
                                >
                                  Editar
                                </button>
                              </div>
                              
                              {commentReplyText[comm.id] !== undefined ? (
                                <form onSubmit={(e) => { e.preventDefault(); handleReplyToComment(comm.id, commentReplyText[comm.id]); }} className="space-y-2 mt-2">
                                  <textarea 
                                    className="w-full border border-gray-300 rounded-xl p-3 text-xs outline-none bg-white font-medium animate-in fade-in duration-200"
                                    value={commentReplyText[comm.id]}
                                    onChange={(e) => setCommentReplyText(prev => ({ ...prev, [comm.id]: e.target.value }))}
                                    placeholder="Modifica tu respuesta..."
                                    rows="2"
                                  />
                                  <div className="flex gap-2 justify-end">
                                    <button 
                                      type="button" 
                                      onClick={() => setCommentReplyText(prev => { const copy = { ...prev }; delete copy[comm.id]; return copy; })}
                                      className="text-gray-500 font-bold uppercase tracking-widest text-[9px] px-2 py-1 rounded hover:bg-gray-100"
                                    >
                                      Cancelar
                                    </button>
                                    <button 
                                      type="submit" 
                                      className="bg-[#1c3738] text-white font-bold uppercase tracking-widest text-[9px] px-3 py-1 rounded shadow-sm hover:bg-[#122425]"
                                    >
                                      Actualizar
                                    </button>
                                  </div>
                                </form>
                              ) : (
                                <p className="text-xs text-gray-650 leading-relaxed font-light">{comm.reply}</p>
                              )}
                            </div>
                          ) : (
                            <form onSubmit={(e) => { e.preventDefault(); handleReplyToComment(comm.id, commentReplyText[comm.id]); }} className="space-y-2 pt-2 border-t border-dashed border-gray-100">
                              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block mb-1">Responder Pregunta</span>
                              <div className="flex flex-col sm:flex-row gap-2">
                                <input 
                                  type="text" 
                                  value={commentReplyText[comm.id] || ''}
                                  onChange={(e) => setCommentReplyText(prev => ({ ...prev, [comm.id]: e.target.value }))}
                                  placeholder="Escribe una respuesta para el turista..."
                                  className="flex-grow border border-gray-300 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1c3738] bg-white font-medium"
                                />
                                <button 
                                  type="submit"
                                  disabled={!commentReplyText[comm.id]?.trim()}
                                  className="bg-[#1c3738] hover:bg-[#122425] text-white px-4 py-2.5 sm:py-0 rounded-xl text-xs font-bold uppercase tracking-wider transition disabled:opacity-50"
                                >
                                  Responder
                                </button>
                              </div>
                            </form>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: AJUSTES PERFIL */}
          {activeTab === 'ajustes' && (
            <div className="animate-in fade-in duration-300">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.profileTitle}</h1>
              <p className="text-xs text-gray-500 mb-6">Modifica tus datos de operador y contraseña de forma segura</p>

              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm max-w-xl">
                {profMsg && <p className="bg-[#e8f3ee] text-[#3fa37c] border border-[#3fa37c]/20 p-3 rounded-xl text-xs font-bold mb-4">{profMsg}</p>}
                {profError && <p className="bg-red-50 text-red-500 border border-red-200 p-3 rounded-xl text-xs font-bold mb-4">{profError}</p>}

                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  
                  {/* FOTO DE PERFIL */}
                  <div className="flex flex-col items-center gap-3 pb-6 border-b border-gray-100 mb-6">
                    <div className="relative group cursor-pointer w-24 h-24 rounded-full overflow-hidden border-4 border-gray-100 hover:border-[#1c3738] transition shadow-md">
                      {currentUser?.avatar ? (
                        <img 
                          src={currentUser.avatar} 
                          alt="Foto de perfil" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#1c3738] to-[#2e5758] flex items-center justify-center text-white font-bold text-2xl uppercase">
                          {currentUser?.full_name?.substring(0, 2) || 'OP'}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onloadend = async () => {
                            const base64String = reader.result;
                            try {
                              setProfLoading(true);
                              const opId = currentUser.id || currentUser.user_id;
                              const updated = await api.updateUser(opId, { avatar: base64String });
                              localStorage.setItem('user', JSON.stringify(updated));
                              setCurrentUser(updated);
                              if (onUserUpdate) onUserUpdate(updated);
                              setProfMsg('¡Foto de perfil actualizada con éxito!');
                            } catch (err) {
                              setProfError('Error al subir foto: ' + err.message);
                            } finally {
                              setProfLoading(false);
                            }
                          };
                          reader.readAsDataURL(file);
                        }}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        title="Subir foto de perfil"
                      />
                    </div>
                    <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Foto de Perfil</span>
                    <p className="text-[10px] text-gray-400">Haz clic en el círculo para subir una imagen</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.fullName}</label>
                    <input 
                      type="text" 
                      value={profName}
                      onChange={(e) => setProfName(e.target.value)}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-xs text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.email}</label>
                      <input 
                        type="email" 
                        value={profEmail}
                        onChange={(e) => setProfEmail(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-xs text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.phone}</label>
                      <input 
                        type="tel" 
                        value={profPhone}
                        onChange={(e) => setProfPhone(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-xs text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.newPassword}</label>
                    <input 
                      type="password" 
                      value={profPass}
                      onChange={(e) => setProfPass(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-xs text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                    />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button 
                      type="submit" 
                      disabled={profLoading}
                      className="bg-[#1c3738] hover:bg-[#122425] text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition shadow-md disabled:opacity-50"
                    >
                      {profLoading ? 'Guardando...' : i.updateProfile}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* MODAL CREAR/EDITAR EXPEDICIÓN */}
      {showTourModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300 font-custom-sans">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-gray-100 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <h3 className="text-lg md:text-xl font-custom-serif font-bold text-gray-900 uppercase">
                {editingTour ? i.editTour : i.addNewTour}
              </h3>
              <button 
                onClick={() => { setShowTourModal(false); setEditingTour(null); }}
                className="text-gray-400 hover:text-gray-600 transition-colors text-xl p-1.5 focus:outline-none"
              >
                ✕
              </button>
            </div>

            {tourError && <p className="bg-red-50 text-red-500 border border-red-200 p-3 rounded-xl text-xs font-bold mb-4">{tourError}</p>}

            <form onSubmit={handleSaveTour} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.tourName} *</label>
                <input 
                  type="text" 
                  value={tourName}
                  onChange={(e) => setTourName(e.target.value)}
                  placeholder="Ej. Senderismo Panzica"
                  className="w-full border border-gray-300 rounded-xl px-3 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.tourDesc}</label>
                <textarea 
                  value={tourDesc}
                  onChange={(e) => setTourDesc(e.target.value)}
                  placeholder="Detalla la experiencia..."
                  rows="3"
                  className="w-full border border-gray-300 rounded-xl px-3 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Foto de la Expedición (Opcional)</label>
                <div className="flex items-center gap-4 border border-gray-200 rounded-xl p-3 bg-gray-50">
                  {tourImg ? (
                    <img 
                      src={tourImg} 
                      alt="Vista previa" 
                      className="w-16 h-16 rounded-lg object-cover border border-gray-200 shadow-sm shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-gray-200 border border-dashed border-gray-300 text-gray-400 flex items-center justify-center font-bold text-xs shrink-0">
                      Sin Foto
                    </div>
                  )}
                  <div className="relative overflow-hidden flex-grow">
                    <button type="button" className="bg-[#1c3738]/10 text-[#1c3738] hover:bg-[#1c3738]/20 transition-all font-bold text-xs px-3 py-2 rounded-lg w-full text-center">
                      {tourImg ? 'Cambiar Imagen' : 'Subir Imagen'}
                    </button>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setTourImg(reader.result);
                        };
                        reader.readAsDataURL(file);
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                  </div>
                  {tourImg && (
                    <button 
                      type="button" 
                      onClick={() => setTourImg('')}
                      className="text-red-500 hover:text-red-700 transition font-bold text-xs px-2 py-1.5 rounded shrink-0"
                    >
                      Quitar
                    </button>
                  )}
                </div>
              </div>

               <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.tourPrice} *</label>
                  <input 
                    type="number" 
                    value={tourPrice}
                    onChange={(e) => setTourPrice(e.target.value)}
                    placeholder="120000"
                    className="w-full border border-gray-300 rounded-xl px-3 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.tourLoc} *</label>
                  <input 
                    type="text" 
                    value={tourLoc}
                    onChange={(e) => setTourLoc(e.target.value)}
                    placeholder="Tadó, Chocó"
                    className="w-full border border-gray-300 rounded-xl px-3 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">📍 Coordenadas Geográficas (Opcional)</label>
                <div className="flex gap-3">
                  <div className="w-1/2">
                    <input 
                      type="number" 
                      step="any"
                      value={tourLat}
                      onChange={(e) => setTourLat(e.target.value)}
                      placeholder="Latitud (ej. 5.2667)"
                      className="w-full border border-gray-300 rounded-xl px-3 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-medium"
                    />
                  </div>
                  <div className="w-1/2">
                    <input 
                      type="number" 
                      step="any"
                      value={tourLng}
                      onChange={(e) => setTourLng(e.target.value)}
                      placeholder="Longitud (ej. -76.5500)"
                      className="w-full border border-gray-300 rounded-xl px-3 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-medium"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleGetCurrentLocation}
                  className="mt-2 text-[10px] text-[#1c3738] hover:text-[#122425] font-bold uppercase tracking-wider flex items-center gap-1.5 focus:outline-none cursor-pointer"
                >
                  📡 Obtener mi ubicación GPS actual
                </button>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100 mt-6">
                <button 
                  type="button" 
                  onClick={() => { setShowTourModal(false); setEditingTour(null); }}
                  className="w-1/2 bg-gray-100 text-gray-700 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-gray-200 transition"
                >
                  {i.cancel}
                </button>
                <button 
                  type="submit" 
                  disabled={tourLoading}
                  className="w-1/2 bg-[#1c3738] text-white py-3 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-[#122425] transition shadow-md disabled:opacity-50"
                >
                  {tourLoading ? 'Guardando...' : i.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default OperatorDashboard;