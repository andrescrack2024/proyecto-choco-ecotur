import React, { useState, useEffect } from 'react';
import api from '../services/api';

// 🌍 DICCIONARIO INTERNO Y AISLADO (Solo para el Admin Dashboard)
const ADMIN_I18N = {
  es: {
    portal: 'SUPER ADMINISTRACIÓN', badge: 'SUPER ADMIN',
    welcome: 'Centro de Control Global', search: 'Buscar...',
    sDash: 'Dashboard', sOp: 'Operadores', sUsers: 'Usuarios', sTrans: 'Transacciones',
    sContent: 'Contenido', sAudit: 'Auditoría', sSet: 'Configuración', sOut: 'Cerrar Sesión',
    sAllUsers: 'Todos los Usuarios', sOperatorsOnly: 'Solo Operadores', sTouristsOnly: 'Solo Turistas',
    kpi1: 'Ingresos Globales', kpi2: 'Operadores Activos', kpi3: 'Usuarios Totales', kpi4: 'Tasa de Conversión',
    globalRev: 'Ingresos por Plataforma', topOps: 'Mejores Operadores del Mes',
    months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    recentOps: 'Operadores Recientes', thId: 'ID', thName: 'Nombre', thEmail: 'Correo', thStatus: 'Estado', thDate: 'Fecha', thRev: 'Ingresos', thComm: 'Comisión',
    stActive: 'Activo', stPend: 'Pendiente', stSusp: 'Suspendido', stBlock: 'Bloqueado',
    recentTrans: 'Transacciones Recientes', thUser: 'Usuario', thTour: 'Experiencia', thOp: 'Operador', thAmount: 'Monto',
    alerts: 'Alertas del Sistema', alert1: 'Nuevo operador pendiente de aprobación', alert2: 'Intento de acceso sospechoso bloqueado', alert3: 'Actualización del sistema disponible',
    viewAll: 'Ver Todos', approve: 'Aprobar', reject: 'Rechazar',
    constr: 'Este módulo se encuentra en construcción.',
    op1: 'Ecoturismo San Juan', op2: 'Comunidad Emberá Tadó', op3: 'Ríos y Selva Tours', op4: 'Guías Tadoseños Unidos',
    u1: 'Carlos Mendoza', u2: 'Ana Ramírez', u3: 'John Smith', u4: 'Marie Dubois',
    t1: 'Balneario Panzica', t2: 'Tejido Emberá', t3: 'Navegación San Juan',
    deleteUser: 'Eliminar', blockUser: 'Bloquear', activateUser: 'Activar',
    noUsers: 'No hay usuarios registrados.', noOperators: 'No hay operadores registrados.',
    noTrans: 'No se encontraron reservas registradas.',
    operatorDetails: 'Detalles de Operador', userDetails: 'Detalles de Usuario',
    profileTitle: 'Ajustes de Súper Administrador', updateProfile: 'Guardar Ajustes',
    fullName: 'Nombre Completo', email: 'Email', phone: 'Teléfono', newPassword: 'Nueva Contraseña'
  },
  en: {
    portal: 'SUPER ADMINISTRATION', badge: 'SUPER ADMIN',
    welcome: 'Global Control Center', search: 'Search...',
    sDash: 'Dashboard', sOp: 'Operators', sUsers: 'Users', sTrans: 'Transactions',
    sContent: 'Content', sAudit: 'Audit', sSet: 'Settings', sOut: 'Logout',
    sAllUsers: 'All Users', sOperatorsOnly: 'Only Operators', sTouristsOnly: 'Only Tourists',
    kpi1: 'Global Revenue', kpi2: 'Active Operators', kpi3: 'Total Users', kpi4: 'Conversion Rate',
    globalRev: 'Platform Revenue', topOps: 'Top Operators This Month',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dic'],
    recentOps: 'Recent Operators', thId: 'ID', thName: 'Name', thEmail: 'Email', thStatus: 'Status', thDate: 'Date', thRev: 'Revenue', thComm: 'Commission',
    stActive: 'Active', stPend: 'Pending', stSusp: 'Suspended', stBlock: 'Blocked',
    recentTrans: 'Recent Transactions', thUser: 'User', thTour: 'Experience', thOp: 'Operator', thAmount: 'Amount',
    alerts: 'System Alerts', alert1: 'New operator pending approval', alert2: 'Suspicious login attempt blocked', alert3: 'System update available',
    viewAll: 'View All', approve: 'Approve', reject: 'Reject',
    constr: 'This module is under construction.',
    op1: 'San Juan Ecotourism', op2: 'Tadó Emberá Community', op3: 'River & Jungle Tours', op4: 'United Tadó Guides',
    u1: 'Carlos Mendoza', u2: 'Ana Ramírez', u3: 'John Smith', u4: 'Marie Dubois',
    t1: 'Panzica Spa', t2: 'Emberá Weaving', t3: 'San Juan Navigation',
    deleteUser: 'Delete', blockUser: 'Block', activateUser: 'Activate',
    noUsers: 'No users registered.', noOperators: 'No operators registered.',
    noTrans: 'No transactions found.',
    operatorDetails: 'Operator Details', userDetails: 'User Details',
    profileTitle: 'Super Admin Settings', updateProfile: 'Save Settings',
    fullName: 'Full Name', email: 'Email', phone: 'Phone', newPassword: 'New Password'
  },
  pt: {
    portal: 'SUPER ADMINISTRAÇÃO', badge: 'SUPER ADMIN',
    welcome: 'Centro de Controle Global', search: 'Buscar...',
    sDash: 'Dashboard', sOp: 'Operadores', sUsers: 'Usuários', sTrans: 'Transações',
    sContent: 'Conteúdo', sAudit: 'Auditoria', sSet: 'Configurações', sOut: 'Sair',
    sAllUsers: 'Todos os Usuários', sOperatorsOnly: 'Apenas Operadores', sTouristsOnly: 'Apenas Turistas',
    kpi1: 'Receita Global', kpi2: 'Operadores Ativos', kpi3: 'Total de Usuários', kpi4: 'Taxa de Conversão',
    globalRev: 'Receita por Plataforma', topOps: 'Melhores Operadores do Mês',
    months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    recentOps: 'Operadores Recientes', thId: 'ID', thName: 'Nome', thEmail: 'E-mail', thStatus: 'Estado', thDate: 'Data', thRev: 'Receita', thComm: 'Comissão',
    stActive: 'Ativo', stPend: 'Pendente', stSusp: 'Suspenso', stBlock: 'Bloqueado',
    recentTrans: 'Transações Recentes', thUser: 'Usuário', thTour: 'Experiência', thOp: 'Operador', thAmount: 'Monto',
    alerts: 'Alertas do Sistema', alert1: 'Novo operador pendente de aprovação', alert2: 'Tentativa de acesso suspeito bloqueada', alert3: 'Atualização do sistema disponível',
    viewAll: 'Ver Todos', approve: 'Aprovar', reject: 'Rejeitar',
    constr: 'Este módulo está em construção.',
    op1: 'Ecoturismo San Juan', op2: 'Comunidade Emberá Tadó', op3: 'Rios e Selva Tours', op4: 'Guias Tadoseños Unidos',
    u1: 'Carlos Mendoza', u2: 'Ana Ramírez', u3: 'John Smith', u4: 'Marie Dubois',
    t1: 'Balneário Panzica', t2: 'Tecido Emberá', t3: 'Navegação San Juan',
    deleteUser: 'Excluir', blockUser: 'Bloquear', activateUser: 'Ativar',
    noUsers: 'Nenhum usuário registrado.', noOperators: 'Nenhum operador registrado.',
    noTrans: 'Nenhuma reserva encontrada.',
    operatorDetails: 'Detalhes do Operador', userDetails: 'Detalhes do Usuário',
    profileTitle: 'Ajustes do Súper Administrador', updateProfile: 'Salvar Ajustes',
    fullName: 'Nome Completo', email: 'E-mail', phone: 'Telefone', newPassword: 'Nova Senha'
  },
  fr: {
    portal: 'SUPER ADMINISTRATION', badge: 'SUPER ADMIN',
    welcome: 'Centre de Contrôle Global', search: 'Rechercher...',
    sDash: 'Tableau de bord', sOp: 'Opérateurs', sUsers: 'Utilisateurs', sTrans: 'Transactions',
    sContent: 'Contenu', sAudit: 'Audit', sSet: 'Configuration', sOut: 'Se déconnecter',
    sAllUsers: 'Tous les Utilisateurs', sOperatorsOnly: 'Uniquement Opérateurs', sTouristsOnly: 'Uniquement Touristes',
    kpi1: 'Revenus Globaux', kpi2: 'Opérateurs Actifs', kpi3: 'Total Utilisateurs', kpi4: 'Taux de Conversion',
    globalRev: 'Revenus par Plateforme', topOps: 'Meilleurs Opérateurs du Mois',
    months: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
    recentOps: 'Opérateurs Récents', thId: 'ID', thName: 'Nom', thEmail: 'E-mail', thStatus: 'Statut', thDate: 'Date', thRev: 'Revenus', thComm: 'Commission',
    stActive: 'Actif', stPend: 'En Attente', stSusp: 'Suspendu', stBlock: 'Bloqué',
    recentTrans: 'Transactions Récentes', thUser: 'Utilisateur', thTour: 'Expérience', thOp: 'Opérateur', thAmount: 'Montant',
    alerts: 'Alertes Système', alert1: 'Nouvel opérateur en attente d\'approbation', alert2: 'Tentative de connexion suspecte bloquée', alert3: 'Mise à jour système disponible',
    viewAll: 'Voir Tout', approve: 'Approuver', reject: 'Rejeter',
    constr: 'Ce module est en construction.',
    op1: 'Ecotourisme San Juan', op2: 'Communauté Emberá Tadó', op3: 'Rivières et Jungle Tours', op4: 'Guides Tadoseños Unis',
    u1: 'Carlos Mendoza', u2: 'Ana Ramírez', u3: 'John Smith', u4: 'Marie Dubois',
    t1: 'Station thermale de Panzica', t2: 'Tissage Emberá', t3: 'Navigation San Juan',
    deleteUser: 'Supprimer', blockUser: 'Bloquer', activateUser: 'Activer',
    noUsers: 'Aucun utilisateur enregistré.', noOperators: 'Aucun opérateur enregistré.',
    noTrans: 'Aucune réservation trouvée.',
    operatorDetails: 'Détails de l\'Opérateur', userDetails: 'Détails de l\'Utilisateur',
    profileTitle: 'Paramètres du Super Administrateur', updateProfile: 'Enregistrer les paramètres',
    fullName: 'Nom Complet', email: 'E-mail', phone: 'Téléphone', newPassword: 'Nouveau mot de passe'
  },
  de: {
    portal: 'SUPER-ADMINISTRATION', badge: 'SUPER-ADMIN',
    welcome: 'Globales Kontrollzentrum', search: 'Suchen...',
    sDash: 'Dashboard', sOp: 'Betreiber', sUsers: 'Benutzer', sTrans: 'Transaktionen',
    sContent: 'Inhalt', sAudit: 'Audit', sSet: 'Einstellungen', sOut: 'Abmelden',
    sAllUsers: 'Alle Benutzer', sOperatorsOnly: 'Nur Betreiber', sTouristsOnly: 'Nur Touristen',
    kpi1: 'Globaler Umsatz', kpi2: 'Aktive Betreiber', kpi3: 'Benutzer Gesamt', kpi4: 'Konversionsrate',
    globalRev: 'Plattformumsatz', topOps: 'Beste Betreiber des Monats',
    months: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    recentOps: 'Letzte Betreiber', thId: 'ID', thName: 'Name', thEmail: 'E-Mail', thStatus: 'Status', thDate: 'Datum', thRev: 'Umsatz', thComm: 'Provision',
    stActive: 'Aktiv', stPend: 'Ausstehend', stSusp: 'Suspendiert', stBlock: 'Blockiert',
    recentTrans: 'Letzte Transaktionen', thUser: 'Benutzer', thTour: 'Erfahrung', thOp: 'Betreiber', thAmount: 'Betrag',
    alerts: 'Systemmeldungen', alert1: 'Neuer Betreiber wartet auf Genehmigung', alert2: 'Verdächtiger Anmeldeversuch blockiert', alert3: 'System-Update verfügbar',
    viewAll: 'Alle ansehen', approve: 'Genehmigen', reject: 'Ablehnen',
    constr: 'Dieses Modul befindet sich im Aufbau.',
    op1: 'San Juan Ökotourismus', op2: 'Tadó Emberá Gemeinschaft', op3: 'Fluss und Dschungel Touren', op4: 'Vereinte Tadó Führer',
    u1: 'Carlos Mendoza', u2: 'Ana Ramírez', u3: 'John Smith', u4: 'Marie Dubois',
    t1: 'Panzica Kurbad', t2: 'Emberá Weberei', t3: 'San Juan Schifffahrt',
    deleteUser: 'Löschen', blockUser: 'Blockieren', activateUser: 'Aktivieren',
    noUsers: 'Keine Benutzer registriert.', noOperators: 'Keine Betreiber registriert.',
    noTrans: 'Keine Buchungen gefunden.',
    operatorDetails: 'Betreiber-Details', userDetails: 'Benutzer-Details',
    profileTitle: 'Super-Admin-Einstellungen', updateProfile: 'Einstellungen speichern',
    fullName: 'Vollständiger Name', email: 'E-Mail', phone: 'Telefon', newPassword: 'Neues Passwort'
  },
  it: {
    portal: 'SUPER AMMINISTRAZIONE', badge: 'SUPER ADMIN',
    welcome: 'Centro di Controllo Globale', search: 'Cerca...',
    sDash: 'Dashboard', sOp: 'Operatori', sUsers: 'Utenti', sTrans: 'Transazioni',
    sContent: 'Contenuto', sAudit: 'Audit', sSet: 'Impostazioni', sOut: 'Esci',
    sAllUsers: 'Tutti gli Utenti', sOperatorsOnly: 'Solo Operatori', sTouristsOnly: 'Solo Turisti',
    kpi1: 'Entrate Globali', kpi2: 'Operatori Attivi', kpi3: 'Utenti Totali', kpi4: 'Tasso di Conversione',
    globalRev: 'Entrate per Piattaforma', topOps: 'Migliori Operatori del Mese',
    months: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'],
    recentOps: 'Operatori Recenti', thId: 'ID', thName: 'Nome', thEmail: 'E-mail', thStatus: 'Stato', thDate: 'Data', thRev: 'Entrate', thComm: 'Commissione',
    stActive: 'Attivo', stPend: 'In Sospeso', stSusp: 'Sospeso', stBlock: 'Bloccato',
    recentTrans: 'Transazioni Recenti', thUser: 'Utente', thTour: 'Esperienza', thOp: 'Operatore', thAmount: 'Importo',
    alerts: 'Allarmi di Sistema', alert1: 'Nuovo operatore in attesa di approvazione', alert2: 'Tentativo di accesso sospetto bloccato', alert3: 'Aggiornamento di sistema disponibile',
    viewAll: 'Mostra Tutto', approve: 'Approva', reject: 'Rifiuta',
    constr: 'Questo modulo è in costruzione.',
    op1: 'Ecoturismo San Juan', op2: 'Comunità Emberá Tadó', op3: 'Fiumi e Selva Tours', op4: 'Guide Tadoseños Unite',
    u1: 'Carlos Mendoza', u2: 'Ana Ramírez', u3: 'John Smith', u4: 'Marie Dubois',
    t1: 'Bagno Termale Panzica', t2: 'Tessitura Emberá', t3: 'Navigazione San Juan',
    deleteUser: 'Elimina', blockUser: 'Blocca', activateUser: 'Attiva',
    noUsers: 'Nessun utente registrato.', noOperators: 'Nessun operatore registrato.',
    noTrans: 'Nessuna prenotazione trovata.',
    operatorDetails: 'Dettagli dell\'Operatore', userDetails: 'Dettagli dell\'Utente',
    profileTitle: 'Impostazioni Super Admin', updateProfile: 'Salva Impostazioni',
    fullName: 'Nome Completo', email: 'E-mail', phone: 'Telefono', newPassword: 'Nuova Password'
  }
};

// 💱 TASAS DE CAMBIO INTERNAS
const ADMIN_EXCHANGE_RATES = { COP: 1, USD: 0.00026, EUR: 0.00024, BRL: 0.0013 };

const AdminDashboard = ({ onLogout, onGoHome, onUserUpdate }) => {
  const [adminLang, setAdminLang] = useState('es');
  const [adminCurrency, setAdminCurrency] = useState('COP');
  const [activeTab, setActiveTab] = useState('resumen');

  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Datos del backend
  const [allUsers, setAllUsers] = useState([]);
  const [pendingOperators, setPendingOperators] = useState([]);
  const [allReservations, setAllReservations] = useState([]);
  const [allComments, setAllComments] = useState([]);
  
  // Mapeos en memoria
  const [userNames, setUserNames] = useState({});
  const [userEmails, setUserEmails] = useState({});

  // Formulario Ajustes
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminMsg, setAdminMsg] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);

  // CRUD Modal State
  const [showCrudModal, setShowCrudModal] = useState(false);
  const [crudMode, setCrudMode] = useState('create'); // 'create' o 'edit'
  const [selectedUser, setSelectedUser] = useState(null); // Para editar
  const [crudName, setCrudName] = useState('');
  const [crudEmail, setCrudEmail] = useState('');
  const [crudPhone, setCrudPhone] = useState('');
  const [crudRole, setCrudRole] = useState('tourist');
  const [crudPassword, setCrudPassword] = useState('');
  const [showCrudPassword, setShowCrudPassword] = useState(false);
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [crudStatus, setCrudStatus] = useState('active');
  const [crudError, setCrudError] = useState('');
  const [crudLoading, setCrudLoading] = useState(false);

  // Toast & Audit states
  const [toast, setToast] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);

  // Guardar log en el historial de auditoría
  const addAuditLog = (action, type = 'info') => {
    const logs = JSON.parse(localStorage.getItem('admin_audit_logs') || '[]');
    const newLog = {
      id: Math.random().toString(36).substring(2, 9),
      action,
      type,
      timestamp: new Date().toISOString()
    };
    const updated = [newLog, ...logs].slice(0, 100);
    localStorage.setItem('admin_audit_logs', JSON.stringify(updated));
    setAuditLogs(updated);
  };

  // Mostrar Toast Notification y registrar auditoría
  const showNotification = (message, type = 'success') => {
    setToast({ message, type });
    addAuditLog(message, type);
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const i = ADMIN_I18N[adminLang] || ADMIN_I18N['es'];

  // Carga inicial
  const loadAdminData = async () => {
    try {
      const user = api.getCurrentUser();
      if (!user) return;
      setCurrentUser(user);

      // Cargar perfil
      setAdminName(user.full_name || '');
      setAdminEmail(user.email || '');
      setAdminPhone(user.phone || '');

      // Cargar logs de auditoría locales
      const logs = JSON.parse(localStorage.getItem('admin_audit_logs') || '[]');
      setAuditLogs(logs);

      // Obtener datos globales del backend
      const [usersList, pendingList, reservationsList, commentsList] = await Promise.all([
        api.getUsers().catch(() => []),
        api.getPendingOperators().catch(() => []),
        api.getReservations().catch(() => []),
        api.getComments().catch(() => [])
      ]);

      // Mapear nombres y correos de todos los usuarios
      const nameMap = {};
      const emailMap = {};
      usersList.forEach(u => {
        nameMap[u.id] = u.full_name;
        emailMap[u.id] = u.email;
      });

      setUserNames(nameMap);
      setUserEmails(emailMap);
      
      setAllUsers(usersList || []);
      setPendingOperators(pendingList || []);
      setAllReservations(reservationsList || []);
      setAllComments(commentsList || []);
    } catch (error) {
      console.error('Error al cargar datos de súper admin:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  // Formatear Moneda
  const _formatCurrency = (basePriceCOP) => {
    const convertedPrice = basePriceCOP * ADMIN_EXCHANGE_RATES[adminCurrency];
    return new Intl.NumberFormat(adminCurrency === 'COP' ? 'es-CO' : 'en-US', {
      style: 'currency',
      currency: adminCurrency,
      minimumFractionDigits: adminCurrency === 'COP' ? 0 : 2,
      maximumFractionDigits: adminCurrency === 'COP' ? 0 : 2,
    }).format(convertedPrice);
  };

  // Procesar Aprobación / Rechazo de Operador
  const handleOperatorApproval = async (operatorId, action, reason = null) => {
    try {
      setLoading(true);
      await api.approveOperator(operatorId, action, reason);
      showNotification(
        adminLang === 'en'
          ? `Operator successfully ${action === 'approve' ? 'approved' : 'rejected'}.`
          : `Operador ${action === 'approve' ? 'aprobado' : 'rechazado'} con éxito.`,
        action === 'approve' ? 'success' : 'warning'
      );
      await loadAdminData();
    } catch (error) {
      showNotification('Error: ' + error.message, 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    const isEnglish = adminLang === 'en';
    const confirmMsg = isEnglish 
      ? 'Are you sure you want to delete this comment permanently?' 
      : '¿Estás seguro de que deseas eliminar este comentario permanentemente?';
    if (!confirm(confirmMsg)) return;

    try {
      setLoading(true);
      await api.deleteComment(commentId);
      showNotification(
        isEnglish ? 'Comment successfully deleted.' : 'Comentario eliminado con éxito.',
        'warning'
      );
      await loadAdminData();
    } catch (error) {
      showNotification('Error: ' + error.message, 'danger');
    } finally {
      setLoading(false);
    }
  };

  // Bloquear / Activar Usuario
  const handleToggleUserBlock = async (userId, currentStatus) => {
    try {
      setLoading(true);
      const newStatus = currentStatus === 'blocked' ? 'active' : 'blocked';
      await api.updateUser(userId, { status: newStatus });
      showNotification(
        adminLang === 'en'
          ? `User account successfully ${newStatus === 'blocked' ? 'blocked' : 'activated'}.`
          : `Cuenta de usuario ${newStatus === 'blocked' ? 'bloqueada' : 'activada'} con éxito.`,
        newStatus === 'blocked' ? 'warning' : 'success'
      );
      await loadAdminData();
    } catch (error) {
      showNotification('Error al cambiar estado: ' + error.message, 'danger');
    } finally {
      setLoading(false);
    }
  };

  // Eliminar Cuenta
  const handleDeleteUserAccount = async (userId) => {
    if (!confirm(adminLang === 'en' ? 'Are you sure you want to delete this account permanently?' : '¿Estás seguro de que deseas eliminar esta cuenta permanentemente?')) return;
    try {
      setLoading(true);
      await api.deleteUser(userId);
      showNotification(
        adminLang === 'en' ? 'Account permanently deleted.' : 'Cuenta eliminada permanentemente.',
        'danger'
      );
      await loadAdminData();
    } catch (error) {
      showNotification('Error al eliminar usuario: ' + error.message, 'danger');
    } finally {
      setLoading(false);
    }
  };

  // Guardar Ajustes Admin
  const handleSaveAdminSettings = async (e) => {
    e.preventDefault();
    if (!adminName || !adminEmail) {
      setAdminError('Email y Nombre son obligatorios');
      showNotification(
        adminLang === 'en' ? 'Email and Name are required.' : 'El correo y el nombre son obligatorios.',
        'danger'
      );
      return;
    }

    setAdminLoading(true);
    setAdminError('');
    setAdminMsg('');

    try {
      const adminId = currentUser.id || currentUser.user_id;
      const updateData = {
        email: adminEmail,
        full_name: adminName,
        phone: adminPhone
      };
      if (adminPass.trim()) {
        updateData.password = adminPass;
      }

      const updated = await api.updateUser(adminId, updateData);
      localStorage.setItem('user', JSON.stringify(updated));
      setCurrentUser(updated);
      if (onUserUpdate) onUserUpdate(updated);
      setAdminPass('');
      setAdminMsg('Ajustes administrativos guardados correctamente.');
      showNotification(
        adminLang === 'en' ? 'Super Admin settings saved successfully.' : 'Ajustes de Súper Administrador guardados correctamente.',
        'success'
      );
    } catch (error) {
      setAdminError(error.message || 'Error al guardar ajustes.');
      showNotification('Error: ' + error.message, 'danger');
    } finally {
      setAdminLoading(false);
    }
  };

  // Abrir Modal para crear
  const handleOpenCreateModal = (role = 'tourist') => {
    setCrudMode('create');
    setSelectedUser(null);
    setCrudName('');
    setCrudEmail('');
    setCrudPhone('');
    setCrudRole(role);
    setCrudPassword('');
    setShowCrudPassword(false);
    setCrudStatus(role === 'operator' ? 'pending' : 'active');
    setCrudError('');
    setShowCrudModal(true);
  };

  // Abrir Modal para editar
  const handleOpenEditModal = (user) => {
    setCrudMode('edit');
    setSelectedUser(user);
    setCrudName(user.full_name || '');
    setCrudEmail(user.email || '');
    setCrudPhone(user.phone || '');
    setCrudRole(user.role || 'tourist');
    setCrudPassword('');
    setShowCrudPassword(false);
    setCrudStatus(user.status || 'active');
    setCrudError('');
    setShowCrudModal(true);
  };

  // Guardar (Crear o Actualizar) Usuario
  const handleSaveCrudUser = async (e) => {
    e.preventDefault();
    if (!crudName || !crudEmail) {
      setCrudError('Nombre y Correo son campos requeridos.');
      showNotification(
        adminLang === 'en' ? 'Name and Email are required.' : 'Nombre y Correo son campos requeridos.',
        'warning'
      );
      return;
    }
    if (crudMode === 'create' && !crudPassword) {
      setCrudError('La contraseña es requerida para nuevos usuarios.');
      showNotification(
        adminLang === 'en' ? 'Password is required for new users.' : 'La contraseña es requerida para nuevos usuarios.',
        'warning'
      );
      return;
    }

    setCrudLoading(true);
    setCrudError('');

    try {
      if (crudMode === 'create') {
        const userData = {
          email: crudEmail,
          full_name: crudName,
          phone: crudPhone,
          role: crudRole,
          password: crudPassword,
          status: crudStatus
        };
        await api.createUser(userData);
        showNotification(
          adminLang === 'en'
            ? `Successfully created ${crudRole === 'operator' ? 'operator' : crudRole === 'admin' ? 'admin' : 'tourist'} account.`
            : `Cuenta de ${crudRole === 'operator' ? 'operador' : crudRole === 'admin' ? 'administrador' : 'turista'} creada con éxito.`,
          'success'
        );
      } else {
        const updateData = {
          email: crudEmail,
          full_name: crudName,
          phone: crudPhone,
          role: crudRole,
          status: crudStatus
        };
        if (crudPassword.trim()) {
          updateData.password = crudPassword;
        }
        await api.updateUser(selectedUser.id, updateData);
        showNotification(
          adminLang === 'en'
            ? `Successfully updated ${crudRole === 'operator' ? 'operator' : crudRole === 'admin' ? 'admin' : 'tourist'} account.`
            : `Cuenta de ${crudRole === 'operator' ? 'operador' : crudRole === 'admin' ? 'administrador' : 'turista'} actualizada con éxito.`,
          'success'
        );
      }
      
      setShowCrudModal(false);
      await loadAdminData();
    } catch (error) {
      setCrudError(error.message || 'Error al guardar el usuario.');
      showNotification('Error al guardar: ' + (error.message || 'Error desconocido'), 'danger');
    } finally {
      setCrudLoading(false);
    }
  };

  // Cálculos dinámicos globales
  const tourists = allUsers.filter(u => u.role === 'tourist');
  const activeOperators = allUsers.filter(u => u.role === 'operator' && u.status === 'active');
  const allOperators = allUsers.filter(u => u.role === 'operator');
  const confirmedReservations = allReservations.filter(r => r.status === 'confirmed' || r.status === 'completed');
  
  const globalRevenue = confirmedReservations.reduce((sum, r) => sum + (r.total_price || 0), 0);
  
  // Tasa de conversión: reservas confirmadas por turista registrado
  const conversionRate = tourists.length > 0 
    ? ((confirmedReservations.length / tourists.length) * 100).toFixed(1) 
    : '0.0';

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

  const KpiCard = ({ title, value, change, icon, color }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{title}</span>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>{icon}</div>
      </div>
      <div className="text-2xl font-custom-sans font-bold text-gray-900 mb-2">{value}</div>
      <span className="text-[11px] text-[#3fa37c] font-bold bg-[#e8f3ee] px-2 py-1 rounded">{change}</span>
    </div>
  );

  if (loading && allUsers.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f4f7f6]">
        <div className="text-center font-custom-sans">
          <div className="w-12 h-12 border-4 border-[#1c3738] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Cargando panel de administración...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#f4f7f6] font-custom-sans text-gray-800">
      
      {/* HEADER */}
      <header className="h-16 bg-[#1c3738] text-white flex items-center justify-between px-6 shrink-0 shadow-md z-20">
        <div className="flex items-center gap-4">
          <h1 className="font-custom-serif font-bold text-xl tracking-widest uppercase">Tadó Ecotur</h1>
          <span className="text-white/50 font-light text-sm hidden md:block">| {i.portal}</span>
          <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">{i.badge}</span>
        </div>

        <div className="flex items-center gap-4">
          {onGoHome && (
            <button 
              onClick={onGoHome}
              className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-full transition border border-white/15 flex items-center gap-1.5"
              title="Ir al Sitio Principal"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              <span className="hidden sm:inline">{adminLang === 'en' ? 'Public Site' : 'Sitio Público'}</span>
            </button>
          )}
          <div className="flex items-center gap-2 border-r border-white/20 pr-4 mr-1">
            <select
              value={adminLang}
              onChange={(e) => setAdminLang(e.target.value)}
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
              value={adminCurrency}
              onChange={(e) => setAdminCurrency(e.target.value)}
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
              <div className="w-8 h-8 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-full flex items-center justify-center text-white font-bold text-xs uppercase">
                {currentUser?.full_name?.substring(0, 2) || 'AD'}
              </div>
            )}
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-medium leading-tight">{currentUser?.full_name || 'Admin'}</span>
              <span className="text-[9px] text-white/60 leading-tight">{currentUser?.email || 'admin@ecotur.com'}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* SIDEBAR */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col py-6 overflow-y-auto hidden md:flex shrink-0 z-10 shadow-[2px_0_10px_rgba(0,0,0,0.02)]">
          <nav className="flex-1">
            <SidebarItem id="resumen" label={i.sDash} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>} />
            <SidebarItem id="usuarios" label={i.sAllUsers} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} />
            <SidebarItem id="operadores" label={i.sOperatorsOnly} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>} />
            <SidebarItem id="turistas" label={i.sTouristsOnly} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>} />
            <SidebarItem id="contenido" label={i.sContent} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>} />
            <SidebarItem id="transacciones" label={i.sTrans} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>} />
            <SidebarItem id="auditoria" label={i.sAudit} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>} />
            <div className="mt-8">
              <SidebarItem id="ajustes" label={i.sSet} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
            </div>
          </nav>
          <div className="p-4 mt-auto border-t border-gray-100 flex flex-col gap-2">
            {onGoHome && (
              <button onClick={onGoHome} className="w-[calc(100%-2rem)] mx-4 flex items-center gap-3 px-4 py-2.5 text-[#1c3738] hover:bg-[#1c3738]/5 rounded-lg text-sm font-medium transition-colors text-left">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                {adminLang === 'en' ? 'View Public Site' : 'Ver Sitio Público'}
              </button>
            )}
            <button onClick={onLogout} className="w-[calc(100%-2rem)] mx-4 flex items-center gap-3 px-4 py-2.5 text-red-500 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors text-left">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              {i.sOut}
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          
          {/* TAB: RESUMEN */}
          {activeTab === 'resumen' && (
            <div className="animate-in fade-in duration-300">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                  <h1 className="text-2xl font-custom-sans font-bold text-gray-800">{i.welcome}</h1>
                  <p className="text-xs text-gray-500 mt-1">Supervisión integral de microservicios en vivo</p>
                </div>
              </div>

              {/* KPI CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <KpiCard
                  title={i.kpi1}
                  value={_formatCurrency(globalRevenue)}
                  change={`Reservas: ${confirmedReservations.length}`}
                  color="bg-[#1c3738]/10 text-[#1c3738]"
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                />
                <KpiCard
                  title={i.kpi2}
                  value={activeOperators.length}
                  change={`Total op: ${allOperators.length}`}
                  color="bg-blue-100 text-blue-600"
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                />
                <KpiCard
                  title={i.kpi3}
                  value={tourists.length}
                  change="Turistas"
                  color="bg-purple-100 text-purple-600"
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
                />
                <KpiCard
                  title={i.kpi4}
                  value={`${conversionRate}%`}
                  change="Reservas / Turista"
                  color="bg-[#d4af37]/20 text-[#b8941f]"
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
                />
              </div>

              <div className="flex flex-col xl:flex-row gap-6">
                <div className="flex-1 flex flex-col gap-6">
                  
                  {/* GRÁFICO GLOBAL */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col h-60">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-base font-bold text-gray-800">{i.globalRev}</h3>
                    </div>
                    <div className="flex-1 relative flex items-end pt-4 border-b border-l border-gray-200 pb-2 pl-2">
                      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <path d="M0,85 L10,75 L20,70 L30,60 L40,65 L50,45 L60,50 L70,30 L80,35 L90,20 L100,25 L100,100 L0,100 Z" fill="#fcf5eb" />
                        <path d="M0,85 L10,75 L20,70 L30,60 L40,65 L50,45 L60,50 L70,30 L80,35 L90,20 L100,25" fill="none" stroke="#d4af37" strokeWidth="2" strokeDasharray="3,3" />
                        <path d="M0,70 L10,60 L20,55 L30,45 L40,50 L50,30 L60,35 L70,20 L80,15 L90,10 L100,5" fill="none" stroke="#1c3738" strokeWidth="2.5" />
                      </svg>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 mt-2 font-medium">
                      {i.months.map((m, idx) => <span key={idx}>{m}</span>)}
                    </div>
                  </div>

                  {/* OPERADORES RECIENTES REALES */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="px-6 py-5 flex justify-between items-center bg-white border-b border-gray-100">
                      <h3 className="text-base font-bold text-gray-800">{i.recentOps}</h3>
                      <button onClick={() => setActiveTab('operadores')} className="text-xs font-bold text-[#1c3738] hover:underline">{i.viewAll}</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50/50 text-gray-500 text-[11px] font-bold">
                            <th className="px-6 py-3">{i.thId}</th>
                            <th className="px-6 py-3">{i.thName}</th>
                            <th className="px-6 py-3">{i.thEmail}</th>
                            <th className="px-6 py-3">{i.thStatus}</th>
                            <th className="px-6 py-3">{i.thRev}</th>
                          </tr>
                        </thead>
                        <tbody className="text-[13px] text-gray-700 font-medium">
                          {allOperators.slice(0, 5).map(op => {
                            const opRevenue = allReservations
                              .filter(r => r.operator_id === op.id && (r.status === 'confirmed' || r.status === 'completed'))
                              .reduce((sum, r) => sum + r.total_price, 0);

                            return (
                              <tr key={op.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 text-xs text-gray-400">#{op.id.substring(0,8)}</td>
                                <td className="px-6 py-4 font-bold text-gray-800">{op.full_name}</td>
                                <td className="px-6 py-4 text-gray-500">{op.email}</td>
                                <td className="px-6 py-4">
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    op.status === 'active' ? 'bg-[#e8f3ee] text-[#3fa37c]' :
                                    op.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border border-yellow-200' :
                                    op.status === 'blocked' ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-500'
                                  }`}>
                                    {op.status === 'active' ? i.stActive :
                                     op.status === 'pending' ? i.stPend :
                                     op.status === 'blocked' ? i.stBlock : op.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4 font-semibold text-[#1c3738]">{_formatCurrency(opRevenue)}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* PANEL LATERAL */}
                <div className="w-full xl:w-80 shrink-0 flex flex-col gap-6">
                  
                  {/* REAL OPERATOR APPROVAL ALERTS */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-sm font-bold text-gray-800">{i.alerts}</h3>
                      <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{pendingOperators.length}</span>
                    </div>
                    {pendingOperators.length === 0 ? (
                      <p className="text-xs text-gray-500 text-center py-4">No hay nuevos operadores pendientes de aprobación.</p>
                    ) : (
                      <div className="space-y-3">
                        {pendingOperators.map(op => (
                          <div key={op.id} className="flex gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                            <svg className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-gray-800">{i.alert1}</p>
                              <p className="text-[10px] text-gray-500 truncate mt-0.5">{op.full_name} ({op.email})</p>
                              <div className="flex gap-2 mt-2">
                                <button 
                                  onClick={() => handleOperatorApproval(op.id, 'approve')}
                                  className="text-[10px] font-bold text-[#3fa37c] bg-white px-2 py-1 rounded border border-[#3fa37c]/30 hover:bg-[#e8f3ee] transition"
                                >
                                  {i.approve}
                                </button>
                                <button 
                                  onClick={() => handleOperatorApproval(op.id, 'reject')}
                                  className="text-[10px] font-bold text-red-500 bg-white px-2 py-1 rounded border border-red-200 hover:bg-red-50 transition"
                                >
                                  {i.reject}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* TOP OPERADORES */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <h3 className="text-sm font-bold text-gray-800 mb-4">{i.topOps}</h3>
                    <div className="space-y-4">
                      {allOperators.slice(0, 3).map((op, idx) => {
                        const opRevenue = allReservations
                          .filter(r => r.operator_id === op.id && (r.status === 'confirmed' || r.status === 'completed'))
                          .reduce((sum, r) => sum + r.total_price, 0);

                        return (
                          <div key={op.id} className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                              idx === 0 ? 'bg-[#d4af37]' : idx === 1 ? 'bg-gray-400' : 'bg-[#b87333]'
                            }`}>{idx + 1}</div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-gray-800 truncate">{op.full_name}</p>
                              <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                                <div className="bg-[#1c3738] h-1 rounded-full" style={{width: `${globalRevenue > 0 ? (opRevenue / globalRevenue) * 100 : 0}%`}}></div>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-gray-700">{_formatCurrency(opRevenue)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: GESTIÓN DE TODOS LOS USUARIOS */}
          {activeTab === 'usuarios' && (
            <div className="animate-in fade-in duration-300">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.sAllUsers}</h1>
                  <p className="text-xs text-gray-500">Administra todas las cuentas registradas en la plataforma (Turistas, Operadores y Administradores)</p>
                </div>
                <button
                  onClick={() => handleOpenCreateModal('tourist')}
                  className="bg-[#1c3738] hover:bg-[#122425] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Agregar Usuario
                </button>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                {allUsers.length === 0 ? (
                  <p className="p-8 text-center text-sm text-gray-500">{i.noUsers}</p>
                ) : (
                  <table className="w-full text-left border-collapse">
                     <thead>
                      <tr className="bg-gray-50/50 text-gray-500 text-[11px] font-bold border-b border-gray-200">
                        <th className="px-6 py-4">Nombre / ID</th>
                        <th className="px-6 py-4">Correo</th>
                        <th className="px-6 py-4">Rol</th>
                        <th className="px-6 py-4">Teléfono</th>
                        <th className="px-6 py-4">Estado</th>
                        <th className="px-6 py-4 text-center">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-700 font-medium">
                      {allUsers.map(user => (
                        <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <span className="font-bold text-gray-900 block">{user.full_name}</span>
                            <span className="text-[10px] text-gray-400">ID: #{user.id}</span>
                          </td>
                          <td className="px-6 py-4 text-gray-600">{user.email}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              user.role === 'admin' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                              user.role === 'operator' ? 'bg-teal-50 text-teal-700 border border-teal-200' :
                              'bg-blue-50 text-blue-700 border border-blue-200'
                            }`}>
                              {user.role === 'admin' ? 'Administrador' :
                               user.role === 'operator' ? 'Operador' : 'Turista'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-500">{user.phone || '—'}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                              user.status === 'active' ? 'bg-[#e8f3ee] text-[#3fa37c]' :
                              user.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border border-yellow-200' :
                              user.status === 'blocked' ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {user.status === 'active' ? i.stActive :
                               user.status === 'pending' ? i.stPend :
                               user.status === 'blocked' ? i.stBlock : user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 flex gap-2 justify-center">
                            <button
                              onClick={() => handleOpenEditModal(user)}
                              className="bg-[#1c3738] hover:bg-[#122425] text-white text-[10px] font-bold px-2.5 py-1 rounded transition shadow-sm"
                            >
                              Editar
                            </button>
                            <button 
                              onClick={() => handleToggleUserBlock(user.id, user.status)}
                              className={`text-[10px] font-bold px-2.5 py-1 rounded border transition ${
                                user.status === 'blocked' ? 'bg-[#e8f3ee] text-[#3fa37c] border-[#3fa37c]/20' : 'bg-yellow-50 text-yellow-600 border-yellow-200'
                              }`}
                            >
                              {user.status === 'blocked' ? i.activateUser : i.blockUser}
                            </button>
                            <button 
                              onClick={() => handleDeleteUserAccount(user.id)}
                              className="bg-red-500 hover:bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded transition"
                            >
                              {i.deleteUser}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB: GESTIÓN OPERADORES */}
          {activeTab === 'operadores' && (
            <div className="animate-in fade-in duration-300">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.sOp}</h1>
                  <p className="text-xs text-gray-500">Administra todas las cuentas de operadores eco-turísticos</p>
                </div>
                <button
                  onClick={() => handleOpenCreateModal('operator')}
                  className="bg-[#1c3738] hover:bg-[#122425] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Agregar Operador
                </button>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                {allOperators.length === 0 ? (
                  <p className="p-8 text-center text-sm text-gray-500">{i.noOperators}</p>
                ) : (
                  <table className="w-full text-left border-collapse">
                     <thead>
                      <tr className="bg-gray-50/50 text-gray-500 text-[11px] font-bold border-b border-gray-200">
                        <th className="px-6 py-4">Nombre / ID</th>
                        <th className="px-6 py-4">Correo</th>
                        <th className="px-6 py-4">Teléfono</th>
                        <th className="px-6 py-4">Estado</th>
                        <th className="px-6 py-4 text-center">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-700 font-medium">
                      {allOperators.map(op => (
                        <tr key={op.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <span className="font-bold text-gray-900 block">{op.full_name}</span>
                            <span className="text-[10px] text-gray-400">ID: #{op.id}</span>
                          </td>
                          <td className="px-6 py-4 text-gray-600">{op.email}</td>
                          <td className="px-6 py-4 text-gray-500">{op.phone || '—'}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                              op.status === 'active' ? 'bg-[#e8f3ee] text-[#3fa37c]' :
                              op.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border border-yellow-200' :
                              op.status === 'blocked' ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {op.status === 'active' ? i.stActive :
                               op.status === 'pending' ? i.stPend :
                               op.status === 'blocked' ? i.stBlock : op.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 flex gap-2 justify-center">
                            <button
                              onClick={() => handleOpenEditModal(op)}
                              className="bg-[#1c3738] hover:bg-[#122425] text-white text-[10px] font-bold px-2.5 py-1 rounded transition shadow-sm"
                            >
                              Editar
                            </button>
                            {op.status === 'pending' && (
                              <button 
                                onClick={() => handleOperatorApproval(op.id, 'approve')}
                                className="bg-[#3fa37c] hover:bg-[#2d7d5d] text-white text-[10px] font-bold px-2 py-1 rounded transition"
                              >
                                {i.approve}
                              </button>
                            )}
                            <button 
                              onClick={() => handleToggleUserBlock(op.id, op.status)}
                              className={`text-[10px] font-bold px-2.5 py-1 rounded border transition ${
                                op.status === 'blocked' ? 'bg-[#e8f3ee] text-[#3fa37c] border-[#3fa37c]/20' : 'bg-yellow-50 text-yellow-600 border-yellow-200'
                              }`}
                            >
                              {op.status === 'blocked' ? i.activateUser : i.blockUser}
                            </button>
                            <button 
                              onClick={() => handleDeleteUserAccount(op.id)}
                              className="bg-red-500 hover:bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded transition"
                            >
                              {i.deleteUser}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB: GESTIÓN SOLO TURISTAS */}
          {activeTab === 'turistas' && (
            <div className="animate-in fade-in duration-300">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.sTouristsOnly}</h1>
                  <p className="text-xs text-gray-500">Administra todas las cuentas de turistas registrados</p>
                </div>
                <button
                  onClick={() => handleOpenCreateModal('tourist')}
                  className="bg-[#1c3738] hover:bg-[#122425] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Agregar Turista
                </button>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                {tourists.length === 0 ? (
                  <p className="p-8 text-center text-sm text-gray-500">{i.noUsers}</p>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/50 text-gray-500 text-[11px] font-bold border-b border-gray-200">
                        <th className="px-6 py-4">Nombre Completo</th>
                        <th className="px-6 py-4">Correo</th>
                        <th className="px-6 py-4">Teléfono</th>
                        <th className="px-6 py-4">Estado</th>
                        <th className="px-6 py-4 text-center">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-700 font-medium">
                      {tourists.map(tourist => (
                        <tr key={tourist.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <span className="font-bold text-gray-900 block">{tourist.full_name}</span>
                            <span className="text-[10px] text-gray-400">ID: #{tourist.id}</span>
                          </td>
                          <td className="px-6 py-4 text-gray-600">{tourist.email}</td>
                          <td className="px-6 py-4 text-gray-500">{tourist.phone || '—'}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                              tourist.status === 'active' ? 'bg-[#e8f3ee] text-[#3fa37c]' : 'bg-red-50 text-red-500'
                            }`}>
                              {tourist.status === 'active' ? i.stActive : i.stBlock}
                            </span>
                          </td>
                          <td className="px-6 py-4 flex gap-2 justify-center">
                            <button
                              onClick={() => handleOpenEditModal(tourist)}
                              className="bg-[#1c3738] hover:bg-[#122425] text-white text-[10px] font-bold px-2.5 py-1 rounded transition shadow-sm"
                            >
                              Editar
                            </button>
                            <button 
                              onClick={() => handleToggleUserBlock(tourist.id, tourist.status)}
                              className={`text-[10px] font-bold px-2.5 py-1 rounded border transition ${
                                tourist.status === 'blocked' ? 'bg-[#e8f3ee] text-[#3fa37c] border-[#3fa37c]/20' : 'bg-yellow-50 text-yellow-600 border-yellow-200'
                              }`}
                            >
                              {tourist.status === 'blocked' ? i.activateUser : i.blockUser}
                            </button>
                            <button 
                              onClick={() => handleDeleteUserAccount(tourist.id)}
                              className="bg-red-500 hover:bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded transition"
                            >
                              {i.deleteUser}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB: GESTIÓN DE CONTENIDO (COMENTARIOS) */}
          {activeTab === 'contenido' && (
            <div className="animate-in fade-in duration-300">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">
                  {adminLang === 'en' ? 'Content Moderation' : 'Moderación de Contenido'}
                </h1>
                <p className="text-xs text-gray-500">
                  {adminLang === 'en' 
                    ? 'Supervise, moderate and delete rude, offensive or inappropriate comments across all tours.' 
                    : 'Supervisa, modera y elimina comentarios u opiniones groseras, ofensivas o inapropiadas publicadas en los tours.'}
                </p>
              </div>

              <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-150 bg-neutral-50 flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-700 uppercase tracking-widest">
                    {adminLang === 'en' ? 'Comments & Questions' : 'Preguntas & Comentarios'} ({allComments.length})
                  </span>
                </div>

                {allComments.length === 0 ? (
                  <div className="p-12 text-center">
                    <p className="text-gray-500 text-sm font-medium">
                      {adminLang === 'en' ? 'No comments found in the database.' : 'No se encontraron comentarios registrados en la base de datos.'}
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-150">
                    {allComments.map(comm => (
                      <div key={comm.id} className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-neutral-50 transition-colors">
                        <div className="flex gap-4 items-start flex-grow">
                          <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs shrink-0">
                            {(userNames[comm.tourist_id] || "Turista").substring(0, 2)}
                          </div>
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-sm text-gray-800">{userNames[comm.tourist_id] || "Viajero EcoTur"}</span>
                              <span className="text-[10px] text-gray-400">({userEmails[comm.tourist_id] || 'contacto@ecotur.com'})</span>
                              <span className="bg-[#1c3738]/10 text-[#1c3738] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                                {comm.service_name}
                              </span>
                            </div>
                            <p className="text-xs text-gray-700 leading-relaxed font-medium bg-[#f8faf9] p-3 rounded-xl border border-gray-100 mt-1 max-w-2xl">
                              {comm.content}
                            </p>
                            {comm.reply && (
                              <div className="bg-[#1c3738]/5 border-l-2 border-[#1c3738] p-3 rounded-xl text-xs mt-2 max-w-2xl font-light">
                                <span className="block text-[9px] text-[#1c3738] font-bold uppercase tracking-wider mb-0.5">
                                  {adminLang === 'en' ? 'Operator Reply' : 'Respuesta del Operador'}
                                </span>
                                {comm.reply}
                              </div>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeleteComment(comm.id)}
                          className="bg-red-500 hover:bg-red-600 text-white font-bold uppercase tracking-widest text-[9px] px-3.5 py-2 rounded-lg shadow-sm hover:shadow transition self-start md:self-center shrink-0 flex items-center gap-1"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          {adminLang === 'en' ? 'Delete Comment' : 'Eliminar'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: AUDITORÍA DEL SISTEMA */}
          {activeTab === 'auditoria' && (
            <div className="animate-in fade-in duration-300">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.sAudit}</h1>
                  <p className="text-xs text-gray-500">Bitácora de seguridad con el registro de acciones realizadas en el panel</p>
                </div>
                {auditLogs.length > 0 && (
                  <button
                    onClick={() => {
                      if (confirm(adminLang === 'en' ? 'Are you sure you want to clear all audit logs?' : '¿Estás seguro de que deseas limpiar todo el historial de auditoría?')) {
                        localStorage.removeItem('admin_audit_logs');
                        setAuditLogs([]);
                        showNotification(adminLang === 'en' ? 'Audit logs cleared successfully.' : 'Historial de auditoría vaciado correctamente.', 'info');
                      }
                    }}
                    className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition flex items-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Limpiar Historial
                  </button>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
                {auditLogs.length === 0 ? (
                  <div className="text-center py-12 max-w-sm mx-auto">
                    <div className="w-16 h-16 bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-400">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 mb-1">Sin registros</h3>
                    <p className="text-xs text-gray-500">No se han registrado operaciones o el historial ha sido limpiado recientemente.</p>
                  </div>
                ) : (
                  <div className="relative border-l-2 border-gray-150 pl-6 space-y-6">
                    {auditLogs.map((log) => (
                      <div key={log.id} className="relative animate-in slide-in-from-left-2 duration-300">
                        {/* Dot indicator */}
                        <div className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center ${
                          log.type === 'success' ? 'bg-[#3fa37c]' :
                          log.type === 'warning' ? 'bg-yellow-500' :
                          log.type === 'danger' ? 'bg-red-500' : 'bg-blue-500'
                        }`} />
                        
                        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-gray-200 transition shadow-sm">
                          <div>
                            <p className="text-xs text-gray-900 font-bold">{log.action}</p>
                            <p className="text-[10px] text-gray-400 font-medium mt-1">
                              ID Log: #{log.id} • {new Date(log.timestamp).toLocaleString()}
                            </p>
                          </div>
                          <span className={`self-start sm:self-center px-2 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase border ${
                            log.type === 'success' ? 'bg-[#e8f3ee] text-[#3fa37c] border-[#3fa37c]/20' :
                            log.type === 'warning' ? 'bg-yellow-50 text-yellow-600 border-yellow-200' :
                            log.type === 'danger' ? 'bg-red-50 text-red-500 border-red-200' :
                            'bg-blue-50 text-blue-500 border-blue-200'
                          }`}>
                            {log.type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: TRANSACCIONES (RESERVAS) REALES */}
          {activeTab === 'transacciones' && (
            <div className="animate-in fade-in duration-300">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.sTrans}</h1>
              <p className="text-xs text-gray-500 mb-6">Listado centralizado de reservas y flujos económicos en la plataforma</p>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                {allReservations.length === 0 ? (
                  <p className="p-8 text-center text-sm text-gray-500">{i.noTrans}</p>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/50 text-gray-500 text-[11px] font-bold border-b border-gray-200">
                        <th className="px-6 py-4">ID Transacción</th>
                        <th className="px-6 py-4">{i.thUser}</th>
                        <th className="px-6 py-4">{i.thTour}</th>
                        <th className="px-6 py-4">{i.thOp}</th>
                        <th className="px-6 py-4">Fecha Viaje</th>
                        <th className="px-6 py-4">Estado</th>
                        <th className="px-6 py-4 text-right">{i.thAmount}</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-700 font-medium">
                      {allReservations.map(res => (
                        <tr key={res.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 text-xs text-gray-400">#{res.id.substring(res.id.length-8)}</td>
                          <td className="px-6 py-4 font-bold text-gray-800">
                            {userNames[res.tourist_id] || `Turista (#${res.tourist_id.substring(0,5)})`}
                          </td>
                          <td className="px-6 py-4 text-gray-800 font-bold">{res.service_name}</td>
                          <td className="px-6 py-4 text-gray-600">
                            {userNames[res.operator_id] || `Operador (#${res.operator_id.substring(0,5)})`}
                          </td>
                          <td className="px-6 py-4 text-gray-500">{new Date(res.check_in).toLocaleDateString()}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              res.status === 'confirmed' ? 'bg-[#e8f3ee] text-[#3fa37c]' :
                              res.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border border-yellow-200' :
                              res.status === 'cancelled' ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {res.status === 'confirmed' ? i.stConf :
                               res.status === 'pending' ? i.stPend :
                               res.status === 'cancelled' ? i.stCanc : res.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right font-black text-[#1c3738]">{_formatCurrency(res.total_price)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB: AJUSTES ADMIN */}
          {activeTab === 'ajustes' && (
            <div className="animate-in fade-in duration-300">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{i.profileTitle}</h1>
              <p className="text-xs text-gray-500 mb-6">Actualiza tu cuenta raíz de Súper Administrador</p>

              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm max-w-xl">
                {adminMsg && <p className="bg-[#e8f3ee] text-[#3fa37c] border border-[#3fa37c]/20 p-3 rounded-xl text-xs font-bold mb-4">{adminMsg}</p>}
                {adminError && <p className="bg-red-50 text-red-500 border border-red-200 p-3 rounded-xl text-xs font-bold mb-4">{adminError}</p>}

                <form onSubmit={handleSaveAdminSettings} className="space-y-4">
                  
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
                          {currentUser?.full_name?.substring(0, 2) || 'AD'}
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
                              setAdminLoading(true);
                              const adminId = currentUser.id || currentUser.user_id;
                              const updated = await api.updateUser(adminId, { avatar: base64String });
                              localStorage.setItem('user', JSON.stringify(updated));
                              setCurrentUser(updated);
                              if (onUserUpdate) onUserUpdate(updated);
                              setAdminMsg(adminLang === 'en' ? 'Profile picture updated successfully!' : '¡Foto de perfil actualizada con éxito!');
                              showNotification(
                                adminLang === 'en' ? 'Profile picture updated successfully!' : '¡Foto de perfil actualizada con éxito!',
                                'success'
                              );
                            } catch (err) {
                              setAdminError('Error al subir foto: ' + err.message);
                              showNotification('Error al subir foto: ' + err.message, 'danger');
                            } finally {
                              setAdminLoading(false);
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
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-xs text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.email}</label>
                      <input 
                        type="email" 
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-xs text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.phone}</label>
                      <input 
                        type="tel" 
                        value={adminPhone}
                        onChange={(e) => setAdminPhone(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-xs text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{i.newPassword}</label>
                    <div className="relative w-full">
                      <input 
                        type={showAdminPassword ? "text" : "password"}
                        value={adminPass}
                        onChange={(e) => setAdminPass(e.target.value)}
                        placeholder="••••••••"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 pr-12 text-xs text-gray-800 placeholder-gray-500 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowAdminPassword(!showAdminPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1c3738] p-1.5 focus:outline-none"
                      >
                        {showAdminPassword ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button 
                      type="submit" 
                      disabled={adminLoading}
                      className="bg-[#1c3738] hover:bg-[#122425] text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition shadow-md disabled:opacity-50"
                    >
                      {adminLoading ? 'Guardando...' : i.updateProfile}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* MODAL DE CRUD (CREAR/EDITAR USUARIO) */}
      {showCrudModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-gray-100 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <h3 className="text-lg md:text-xl font-custom-serif font-bold text-gray-900 uppercase">
                {crudMode === 'create' 
                  ? `Registrar Nuevo ${crudRole === 'operator' ? 'Operador' : crudRole === 'admin' ? 'Administrador' : 'Turista'}` 
                  : `Editar ${crudRole === 'operator' ? 'Operador' : crudRole === 'admin' ? 'Administrador' : 'Turista'}`}
              </h3>
              <button 
                onClick={() => setShowCrudModal(false)} 
                className="text-gray-400 hover:text-gray-600 transition-colors text-xl p-1.5 focus:outline-none"
              >
                ✕
              </button>
            </div>

            {crudError && (
              <div className="bg-red-50 text-red-500 border border-red-200 p-3 rounded-xl text-xs font-bold mb-4">
                {crudError}
              </div>
            )}

            <form onSubmit={handleSaveCrudUser} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Nombre Completo</label>
                <input 
                  type="text" 
                  value={crudName}
                  onChange={(e) => setCrudName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full border border-gray-300 rounded-xl px-3.5 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Correo Electrónico</label>
                <input 
                  type="email" 
                  value={crudEmail}
                  onChange={(e) => setCrudEmail(e.target.value)}
                  placeholder="ejemplo@ecotur.com"
                  className="w-full border border-gray-300 rounded-xl px-3.5 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Teléfono</label>
                  <input 
                    type="tel" 
                    value={crudPhone}
                    onChange={(e) => setCrudPhone(e.target.value)}
                    placeholder="3110002222"
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Rol</label>
                  <select
                    value={crudRole}
                    onChange={(e) => {
                      setCrudRole(e.target.value);
                      if (e.target.value === 'operator' && crudMode === 'create') {
                        setCrudStatus('pending');
                      } else if (crudMode === 'create') {
                        setCrudStatus('active');
                      }
                    }}
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-bold bg-white"
                  >
                    <option value="tourist">Turista</option>
                    <option value="operator">Operador</option>
                    <option value="admin">Administrador</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Estado</label>
                <select 
                  value={crudStatus}
                  onChange={(e) => setCrudStatus(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3.5 py-3 text-xs text-gray-800 outline-none focus:border-[#1c3738] transition font-bold bg-white"
                >
                  <option value="active">Activo</option>
                  <option value="pending">Pendiente</option>
                  <option value="blocked">Bloqueado</option>
                  <option value="rejected">Rechazado</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                  Contraseña {crudMode === 'edit' && '(Opcional)'}
                </label>
                <div className="relative w-full">
                  <input 
                    type={showCrudPassword ? "text" : "password"}
                    value={crudPassword}
                    onChange={(e) => setCrudPassword(e.target.value)}
                    placeholder={crudMode === 'create' ? "Mínimo 6 caracteres..." : "Dejar en blanco para no modificar..."}
                    className="w-full border border-gray-300 rounded-xl px-3.5 py-3 pr-10 text-xs text-gray-800 outline-none focus:border-[#1c3738] focus:ring-1 focus:ring-[#1c3738] transition font-medium"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowCrudPassword(!showCrudPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1c3738] p-1 focus:outline-none"
                  >
                    {showCrudPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setShowCrudModal(false)}
                  className="w-1/2 bg-gray-100 text-gray-700 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-gray-200 transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  disabled={crudLoading}
                  className="w-1/2 bg-[#1c3738] text-white py-3 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-[#122425] transition shadow-md disabled:opacity-50"
                >
                  {crudLoading ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FLOATING GLASSMORPHIC TOAST ALERT */}
      {toast && (
        <div className="fixed top-6 right-6 z-[9999] max-w-sm w-full bg-white/80 backdrop-blur-md border border-gray-150 shadow-2xl rounded-2xl overflow-hidden animate-in slide-in-from-top-5 duration-300">
          <div className="p-4 flex items-start gap-3">
            <div className={`p-2 rounded-xl shrink-0 ${
              toast.type === 'success' ? 'bg-[#e8f3ee] text-[#3fa37c]' :
              toast.type === 'warning' ? 'bg-yellow-50 text-yellow-600 border border-yellow-100' :
              toast.type === 'danger' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'
            }`}>
              {toast.type === 'success' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>}
              {toast.type === 'warning' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
              {toast.type === 'danger' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
              {toast.type === 'info' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-gray-900 capitalize">
                {toast.type === 'danger' ? 'Error' : toast.type === 'success' ? 'Éxito' : toast.type === 'warning' ? 'Atención' : 'Info'}
              </p>
              <p className="text-[11px] text-gray-600 font-medium mt-0.5 leading-relaxed">{toast.message}</p>
            </div>
            <button onClick={() => setToast(null)} className="text-gray-400 hover:text-gray-600 transition p-1 text-xs font-bold">✕</button>
          </div>
          {/* Animated line of disappearing progress bar */}
          <div className={`h-1 ${
            toast.type === 'success' ? 'bg-[#3fa37c]' :
            toast.type === 'warning' ? 'bg-yellow-500' :
            toast.type === 'danger' ? 'bg-red-500' : 'bg-blue-500'
          }`} style={{
            width: '100%',
            animation: 'decreaseProgress 4s linear forwards'
          }} />
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes decreaseProgress {
              from { width: 100%; }
              to { width: 0%; }
            }
          `}} />
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;