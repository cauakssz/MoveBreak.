const SUPABASE_URL = 'https://jopbisftjenutsuygdan.supabase.co';
const SUPABASE_KEY = 'sb_publishable_5Z-OnlpIxADwznGfHZxa6A_X6qsxmT8';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

/* Ícones */

const I = {
  home: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  hist: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
  set: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  adm: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'
};

const ic = (name, size = 22) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || ''}</svg>`;

/* Navegação */

const BASE_TABS = [
  ['home', 'Início'],
  ['timer', 'Pausa'],
  ['list', 'Atividades'],
  ['hist', 'Histórico'],
  ['set', 'Rotina']
];

const ADMIN_TAB = ['adm', 'Admin'];
const BASE_VIEWS = ['home', 'pausa', 'acts', 'hist', 'set'];

function isAdmin() {
  return S.profile?.role === 'admin';
}

function getTabs() {
  return isAdmin()
    ? [...BASE_TABS, ADMIN_TAB]
    : BASE_TABS;
}

function getViewIds() {
  return isAdmin()
    ? [...BASE_VIEWS, 'adm']
    : BASE_VIEWS;
}

/* Utilitários */

const $ = selector => document.querySelector(selector);
const p2 = value => String(value).padStart(2, '0');

const esc = value =>
  String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

/* Atividades padrão */

const DEFAULT_ACTIVITIES = [
  [
    'a1',
    'Alongamento de pescoço',
    2,
    'Alongamento',
    'Fácil',
    [
      'Sentado, incline a cabeça para um lado, sem forçar.',
      'Mantenha por 15 segundos e troque de lado.',
      'Repita 3 vezes, respirando devagar.'
    ]
  ],
  [
    'a2',
    'Rotação de ombros',
    1,
    'Mobilidade',
    'Fácil',
    [
      'Eleve os ombros em direção às orelhas.',
      'Gire-os para trás, em círculos amplos, por 20 segundos.',
      'Gire para a frente por mais 20 segundos.'
    ]
  ],
  [
    'a3',
    'Alongamento de punhos e dedos',
    2,
    'Alongamento',
    'Fácil',
    [
      'Estenda um braço à frente com a palma para cima.',
      'Com a outra mão, puxe suavemente os dedos para baixo por 15 segundos.',
      'Troque de braço e repita com a palma para baixo.'
    ]
  ],
  [
    'a4',
    'Respiração profunda',
    3,
    'Respiração',
    'Fácil',
    [
      'Apoie as costas na cadeira e relaxe os ombros.',
      'Inspire pelo nariz contando até 4.',
      'Solte o ar pela boca contando até 6 e repita.'
    ]
  ],
  [
    'a5',
    'Levantar e caminhar',
    3,
    'Caminhada',
    'Fácil',
    [
      'Levante-se e caminhe pelo ambiente em ritmo leve.',
      'Se puder, beba um pouco de água.',
      'Olhe para longe para descansar os olhos.'
    ]
  ],
  [
    'a6',
    'Agachamento com a cadeira',
    3,
    'Fortalecimento',
    'Médio',
    [
      'Em pé, de frente para a cadeira, afaste os pés na largura dos ombros.',
      'Flexione os joelhos como se fosse sentar e volte antes de encostar.',
      'Faça 3 séries de 8 repetições.'
    ]
  ],
  [
    'a7',
    'Alongamento de costas',
    3,
    'Alongamento',
    'Fácil',
    [
      'Sentado, entrelace as mãos à frente e estenda os braços.',
      'Arredonde as costas e empurre as mãos para a frente por 15 segundos.',
      'Gire o tronco com suavidade para cada lado.'
    ]
  ],
  [
    'a8',
    'Descanso para os olhos',
    1,
    'Visão',
    'Fácil',
    [
      'Olhe para algo a uns 6 metros de distância.',
      'Mantenha o olhar por 20 segundos.',
      'Pisque várias vezes.'
    ]
  ]
];

/* Estado */

const makeDefaultState = () => ({
  user: null,
  profile: null,

  set: {
    id: null,
    start: '07:00',
    end: '22:00',
    interval: 50,
    dur: 3,
    days: [0, 1, 2, 3, 4, 5, 6],
    goal: 5
  },

  acts: [],
  pauses: [],

  sit: {
    on: false,
    acc: 0,
    t0: 0
  },

  started: 0,
  cur: 'a1',

  reminders: {
    enabled: true,
    last: 0
  }
});

let S = makeDefaultState();
let V = 'home';
let F = 'Todas';
let P = {};
let lastDue = false;
let loading = false;
let authMode = 'login';
let onboardingActive = true;
let booting = true, loadingApp = false, finishing = false, AC = null;
let prefs = { sound: true, vib: true };
try { Object.assign(prefs, JSON.parse(localStorage.getItem('mb:prefs'))); } catch (e) {}
try { if (localStorage.getItem('mb:seen')) onboardingActive = false; } catch (e) {}
const savePrefs = () => { try { localStorage.setItem('mb:prefs', JSON.stringify(prefs)); } catch (e) {} };

const dayNames = [
  'Dom',
  'Seg',
  'Ter',
  'Qua',
  'Qui',
  'Sex',
  'Sáb'
];

/* Avisos */

function toast(message) {
  const element = $('#toast');

  if (!element) return;

  element.textContent = message;
  element.classList.add('on');

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    element.classList.remove('on');
  }, 2600);
}

function setLoading(value) {
  loading = value;
  document.body.classList.toggle('loading', value);
}

/* Datas e rotina */

function dateKey(value) {
  const date = new Date(value);

  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function todayCount() {
  return S.pauses.filter(
    pause =>
      dateKey(pause.created_at) ===
      dateKey(Date.now())
  ).length;
}

function elapsed() {
  return (
    S.sit.acc +
    (S.sit.on
      ? Date.now() - S.sit.t0
      : 0)
  );
}

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);

  return {
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    centiseconds: Math.floor((ms % 1000) / 10)
  };
}

function pauseLeftMs() {
  if (!P.on) {
    return Math.max(0, P.left * 1000);
  }

  return Math.max(
    0,
    P.l0 * 1000 - (Date.now() - P.t0)
  );
}

function toMinutes(time) {
  const [hours, minutes] =
    String(time).split(':').map(Number);

  return hours * 60 + minutes;
}

function inRoutine() {
  const now = new Date();
  const minutes =
    now.getHours() * 60 +
    now.getMinutes();

  return (
    S.set.days.includes(now.getDay()) &&
    minutes >= toMinutes(S.set.start) &&
    minutes <= toMinutes(S.set.end)
  );
}

function due() {
  return (
    S.user &&
    S.sit.on &&
    elapsed() >= S.set.interval * 60000 &&
    inRoutine()
  );
}

function currentActivity() {
  return (
    S.acts.find(
      activity =>
        activity.id === S.cur &&
        activity.on
    ) ||
    S.acts.find(activity => activity.on) ||
    null
  );
}

function streak() {
  let count = 0;

  const dates = new Set(
    S.pauses.map(
      pause => dateKey(pause.created_at)
    )
  );

  const date = new Date();

  if (!dates.has(dateKey(date))) {
    date.setDate(
      date.getDate() - 1
    );
  }

  while (dates.has(dateKey(date))) {
    count++;

    date.setDate(
      date.getDate() - 1
    );
  }

  return count;
}

/* Cronômetro da pausa */

function resetPauseTimer() {
  const activity = currentActivity();

  P = {
    aid: activity?.id || null,
    left: activity
      ? activity.d * 60
      : 0,
    on: false,
    t0: 0,
    l0: 0,
    begun: false
  };
}

function pauseLeft() {
  if (!P.on) {
    return P.left;
  }

  return Math.max(
    0,
    P.l0 -
      (Date.now() - P.t0) / 1000
  );
}

function fc(id, value, className = '') {
  return `
    <div
      class="fc ${className}"
      id="${id}"
      data-v="${value}"
    >
      <b>${value}</b>
    </div>
  `;
}

const dots =
  '<div class="dots"><i></i><i></i></div>';

function flip(id, value) {
  const element = document.getElementById(id);

  if (!element) return;

  const current = element.dataset.v || '';

  if (current === String(value)) {
    return;
  }

  element.dataset.v = String(value);

  const number = element.querySelector('b');

  if (!number) return;

  number.textContent = value;

  element.classList.remove('f');

  void element.offsetWidth;

  element.classList.add('f');
}

/* Banco */

async function getUser() {
  const { data, error } = await supabaseClient.auth.getUser();

  if (error) {
    if (error.name === 'AuthSessionMissingError') {
      return null;
    }

    console.error('Erro ao obter usuário:', error);
    return null;
  }

  return data?.user || null;
}

async function ensureProfile(user) {
  if (!user) return null;

  const name =
    user.user_metadata?.name ||
    user.email?.split('@')[0] ||
    'Usuário';

  const profileData = {
    id: user.id,
    name,
    email: user.email || null,
    last_login: new Date().toISOString()
  };

  const { data, error } =
    await supabaseClient
      .from('profiles')
      .upsert(
        profileData,
        { onConflict: 'id' }
      )
      .select(
        'id, name, email, role, created_at, last_login'
      )
      .single();

  if (error) {
    console.error(
      'Erro ao salvar perfil:',
      error
    );

    toast(
      'Não foi possível salvar seu perfil. Verifique as políticas de profiles.'
    );

    return null;
  }

  return data;
}

async function loadRoutine(userId) {
  const { data, error } =
    await supabaseClient
      .from('routines')
      .select('*')
      .eq('user_id', userId)
      .order('id', {
        ascending: false
      })
      .limit(1)
      .maybeSingle();

  if (error) {
    console.error(
      'Erro ao carregar rotina:',
      error
    );

    return;
  }

  if (!data) return;

  S.set = {
    id: data.id,
    start:
      data.start_time?.slice(0, 5) ||
      '07:00',
    end:
      data.end_time?.slice(0, 5) ||
      '22:00',
    interval:
      Number(data.interval_minutes) ||
      50,
    dur:
      Number(data.pause_duration) ||
      3,
    days:
      Array.isArray(data.days)
        ? data.days.map(Number)
        : [0, 1, 2, 3, 4, 5, 6],
    goal:
      Number(data.daily_goal) || 5
  };
}

async function saveRoutine() {
  if (!S.user) return false;

  const payload = {
    user_id: S.user.id,
    start_time: S.set.start,
    end_time: S.set.end,
    interval_minutes: S.set.interval,
    pause_duration: S.set.dur,
    daily_goal: S.set.goal,
    days: S.set.days,
    updated_at:
      new Date().toISOString()
  };

  let result;

  if (S.set.id) {
    result =
      await supabaseClient
        .from('routines')
        .update(payload)
        .eq('id', S.set.id)
        .eq('user_id', S.user.id)
        .select()
        .single();
  } else {
    result =
      await supabaseClient
        .from('routines')
        .insert(payload)
        .select()
        .single();
  }

  if (result.error) {
    console.error(
      'Erro ao salvar rotina:',
      result.error
    );

    toast(
      'Erro ao salvar a rotina.'
    );

    return false;
  }

  S.set.id = result.data.id;

  return true;
}

/* Atividades */

function convertActivity(row) {
  let steps = row.description
    ? row.description.split('\n').map(text => text.trim()).filter(Boolean)
    : [];

  if (steps.length < 2) {
    const norm = v => String(v || '').trim().toLowerCase();
    const same = DEFAULT_ACTIVITIES.filter(a => norm(a[1]) === norm(row.title));
    const byCat = DEFAULT_ACTIVITIES.filter(a => norm(a[3]) === norm(row.category));
    const match = same[0] || (byCat.length === 1 ? byCat[0] : null);
    if (match) steps = match[5];
  }

  return {
    id: String(row.id),
    t: row.title,
    d: Number(row.duration) || 1,
    c: row.category || 'Geral',
    l: row.level || 'Fácil',
    s: steps,
    on: row.active !== false
  };
}

async function loadActivities() {
  const { data, error } =
    await supabaseClient
      .from('activities')
      .select('*')
      .order('created_at', {
        ascending: true
      });

  if (error) {
    console.error(
      'Erro ao carregar atividades:',
      error
    );

    S.acts = [];

    return;
  }

  S.acts =
    (data || []).map(convertActivity);

  if (!S.acts.length) {
    S.acts =
      DEFAULT_ACTIVITIES.map(item => ({
        id: item[0],
        t: item[1],
        d: item[2],
        c: item[3],
        l: item[4],
        s: item[5],
        on: true
      }));
  }

  if (
    !S.acts.some(
      activity =>
        activity.id === S.cur &&
        activity.on
    )
  ) {
    S.cur =
      S.acts.find(
        activity => activity.on
      )?.id || null;
  }
}

async function loadPauses() {
  if (!S.user) return;

  const { data, error } =
    await supabaseClient
      .from('pauses')
      .select(`
        id,
        activity_id,
        duration_seconds,
        completed,
        created_at,
        activities(title)
      `)
      .eq('user_id', S.user.id)
      .order('created_at', {
        ascending: false
      })
      .limit(200);

  if (error) {
    console.error(
      'Erro ao carregar pausas:',
      error
    );

    S.pauses = [];

    return;
  }

  S.pauses =
    (data || []).map(row => ({
      id: row.id,
      a: row.activity_id,
      t:
        row.activities?.title ||
        'Pausa',
      s:
        Number(row.duration_seconds) ||
        0,
      created_at: row.created_at,
      f: row.completed
    }));
}

async function savePause(
  activity,
  seconds,
  completed
) {
  if (!S.user || !activity) {
    return false;
  }

  const { data, error } =
    await supabaseClient
      .from('pauses')
      .insert({
        user_id: S.user.id,
        activity_id: activity.id,
        duration_seconds: seconds,
        completed
      })
      .select(`
        id,
        activity_id,
        duration_seconds,
        completed,
        created_at,
        activities(title)
      `)
      .single();

  if (error) {
    console.error(
      'Erro ao registrar pausa:',
      error
    );

    toast(
      'Não foi possível registrar a pausa.'
    );

    return false;
  }

  S.pauses.unshift({
    id: data.id,
    a: data.activity_id,
    t:
      data.activities?.title ||
      activity.t,
    s:
      Number(data.duration_seconds) ||
      seconds,
    created_at: data.created_at,
    f: data.completed
  });

  return true;
}

async function _loadAppData() {
  const user = await getUser();

  if (!user) {
    S = makeDefaultState();
    resetPauseTimer();
    render();

    return;
  }

  setLoading(true);

  const profile =
    await ensureProfile(user);

  if (!profile) {
    setLoading(false);
    render();

    return;
  }

  S = makeDefaultState();

  S.user = user;
  S.profile = profile;
  try { const sv = JSON.parse(localStorage.getItem("mb:sit:" + user.id)); S.sit = sv && typeof sv.acc === "number" ? sv : { on: true, acc: 0, t0: Date.now() }; } catch (e) { S.sit = { on: true, acc: 0, t0: Date.now() }; }

  await Promise.all([
    loadRoutine(user.id),
    loadActivities(),
    loadPauses()
  ]);

  resetPauseTimer();

  setLoading(false);
  render();
}

/* Notificações */

async function requestNotifications() {
  if (!('Notification' in window)) {
    toast(
      'Este navegador não oferece notificações.'
    );

    return;
  }

  try {
    const permission =
      await Notification.requestPermission();

    if (permission === 'granted') {
      toast(
        'Notificações ativadas.'
      );
    } else if (
      permission === 'denied'
    ) {
      toast(
        'Notificações bloqueadas no navegador.'
      );
    } else {
      toast(
        'Permissão de notificações não foi concedida.'
      );
    }
  } catch (error) {
    console.error(
      'Erro ao pedir notificações:',
      error
    );
  }

  render();
}

function sendReminder(force = false) {
  if (!S.user || !S.reminders.enabled || !due()) return;
  const now = Date.now();
  if (!force && now - (S.reminders.last || 0) < 180000) return;
  S.reminders.last = now;
  notify('Hora da Pausa Ativa!', `Faça uma pausa de ${S.set.dur} minutos.`);
}

/* Cronômetro e pausa */

async function _finishPause(full) {
  const activity = currentActivity();

  if (!activity || !S.user) {
    return;
  }

  const seconds = full
    ? activity.d * 60
    : Math.max(
        1,
        Math.round(
          activity.d * 60 -
          pauseLeft()
        )
      );

  const saved = await savePause(
    activity,
    seconds,
    full
  );

  if (!saved) return;

  S.sit = {
    on: true,
    acc: 0,
    t0: Date.now()
  };

  resetPauseTimer();

  toast(
    `Pausa registrada. Meta de hoje: ${todayCount()} de ${S.set.goal}.`
  );

  go('home');
}

function readRoutineForm() {
  const get =
    id => document.getElementById(id);

  if (!get('s_int')) return;

  S.set.start =
    get('s_start').value ||
    '07:00';

  S.set.end =
    get('s_end').value ||
    '22:00';

  S.set.interval =
    Math.max(
      1,
      Number(get('s_int').value) ||
        50
    );

  S.set.dur =
    Math.max(
      1,
      Number(get('s_dur').value) ||
        3
    );

  S.set.goal =
    Math.max(
      1,
      Number(get('s_goal').value) ||
        5
    );
}

function tick() {
  /* Cronômetro principal */
  if (V === 'home' && S.user) {
    const time = formatTime(elapsed());

    flip('h', p2(time.hours));
    flip('m', p2(time.minutes));
    flip('s', p2(time.seconds));
    }

  /* Cronômetro da atividade */
  if (V === 'pausa' && P.aid) {
    const leftMs = pauseLeftMs();
    const time = formatTime(leftMs);

    flip('pm', p2(time.minutes));
    flip('ps', p2(time.seconds));
    flip('pcs', p2(time.centiseconds));

    if (P.on && leftMs <= 0) {
      finishPause(true);
    }
  }

  /* Lembretes */
  const isDue = due();

  if (isDue) {
    sendReminder();
  }

  if (isDue !== lastDue) {
    lastDue = isDue;

    document.title = isDue
      ? 'Hora da pausa! | MoveBreak'
      : 'MoveBreak';

    if (V === 'home') {
      render();
    }
  }
}
/* Ações */

const actions = {
  nav(value) {
    go(value);
  },

  theme() {
    const root =
      document.documentElement;

    const current =
      getComputedStyle(root)
        .getPropertyValue('--bg')
        .trim();

    const next =
      current === '#000'
        ? 'light'
        : 'dark';

    root.dataset.theme = next;

    try {
      localStorage.setItem(
        'pausaativa:theme',
        next
      );
    } catch (error) {}
  },

  full() {
    try {
      if (
        document.fullscreenElement
      ) {
        document.exitFullscreen();
      } else {
        document.documentElement
          .requestFullscreen();
      }
    } catch (error) {
      console.error(error);
    }
  },

  sitToggle() {
    if (S.sit.on) {
      S.sit = {
        on: false,
        acc: elapsed(),
        t0: 0
      };
    } else {
      S.sit = {
        on: true,
        acc: S.sit.acc,
        t0: Date.now()
      };
    }

    render();
  },

  sitReset() {
    S.sit = {
      on: false,
      acc: 0,
      t0: 0
    };

    lastDue = false;
    render();
  },

  async startP() {
    if (!P.on) {
      if (!P.begun) {
        S.started++;
        P.begun = true;
      }

      P.l0 = P.left;
      P.t0 = Date.now();
      P.on = true;
    } else {
      P.left = pauseLeft();
      P.on = false;
    }

    render();
  },

  resetP() {
    resetPauseTimer();
    render();
  },

  finishP() {
    finishPause(false);
  },

  pick(value, element) {
    S.cur = element.value;
    resetPauseTimer();
    render();
  },

  doAct(value) {
    S.cur = value;
    resetPauseTimer();
    go('pausa');
  },

  filt(value) {
    F = value;
    render();
  },

  day(value) {
    readRoutineForm();

    const day = Number(value);
    const index =
      S.set.days.indexOf(day);

    if (index >= 0) {
      S.set.days.splice(
        index,
        1
      );
    } else {
      S.set.days.push(day);
    }

    render();
  },

  async saveSet() {
    readRoutineForm();

    const saved =
      await saveRoutine();

    if (saved) {
      toast('Rotina salva.');

      lastDue = false;

      render();
    }
  },

  async toggleReminder() {
    S.reminders.enabled =
      !S.reminders.enabled;

    if (
      S.reminders.enabled &&
      'Notification' in window &&
      Notification.permission !==
        'granted'
    ) {
      await requestNotifications();
      return;
    }

    render();
  },

  async requestNotifications() {
    await requestNotifications();
  },

  async login() {
    const email =
      $('#a_e')?.value.trim();

    const password =
      $('#a_p')?.value;

    if (!email || !password) {
      toast(
        'Informe e-mail e senha.'
      );

      return;
    }

    setLoading(true);

    const { data, error } =
      await supabaseClient.auth
        .signInWithPassword({
          email,
          password
        });

    if (error) {
      console.error(
        'Erro no login:',
        error
      );

      setLoading(false);

      toast(
        error.message ||
        'Não foi possível entrar.'
      );

      return;
    }

    if (data.user) {
      onboardingActive = false;
      await loadAppData();
    }
  },

  async signup() {
    const name =
      $('#s_n')?.value.trim();

    const email =
      $('#s_e')?.value.trim();

    const password =
      $('#s_p')?.value;

    if (!name) {
      toast('Informe seu nome.');
      return;
    }

    if (!email) {
      toast('Informe seu e-mail.');
      return;
    }

    if (
      !password ||
      password.length < 6
    ) {
      toast(
        'A senha deve ter pelo menos 6 caracteres.'
      );

      return;
    }

    setLoading(true);

    const { data, error } =
      await supabaseClient.auth
        .signUp({
          email,
          password,
          options: {
            data: { name }
          }
        });

    if (error) {
      console.error(
        'Erro no cadastro:',
        error
      );

      setLoading(false);

      const code =
        String(
          error.code || ''
        ).toLowerCase();

      const message =
        String(
          error.message || ''
        ).toLowerCase();

      if (
        code ===
          'over_email_send_rate_limit' ||
        error.status === 429 ||
        message.includes(
          'rate limit'
        ) ||
        message.includes(
          'too many'
        )
      ) {
        toast(
          'Limite de e-mails atingido. Aguarde ou configure SMTP no Supabase.'
        );

        return;
      }

      if (
        message.includes(
          'already registered'
        ) ||
        message.includes(
          'already been registered'
        )
      ) {
        toast(
          'Este e-mail já está cadastrado. Tente entrar.'
        );

        return;
      }

      toast(
        error.message ||
        'Não foi possível criar a conta.'
      );

      return;
    }

    if (
      data.session &&
      data.user
    ) {
      onboardingActive = false;

      await loadAppData();

      

      return;
    }

    setLoading(false);

    authMode = 'login';
    onboardingActive = false;

    render();

    toast(
      'Cadastro criado. Verifique seu e-mail para confirmar a conta.'
    );
  },

  authMode(value) {
    authMode =
      value === 'signup'
        ? 'signup'
        : 'login';

     onboardingActive = false;

    render();
  },

  async logout() {
    await supabaseClient.auth.signOut();

    S = makeDefaultState();

    resetPauseTimer();

    lastDue = false;
    onboardingActive = false;
    authMode = 'login';

    render();
  },

  async addAct() {
    if (!isAdmin()) {
      toast(
        'Acesso restrito ao administrador.'
      );

      return;
    }

    const title =
      $('#n_t')?.value.trim();

    const duration =
      Math.max(
        1,
        Number(
          $('#n_d')?.value
        ) || 0
      );

    const category =
      $('#n_c')?.value.trim() ||
      'Geral';

    const level =
      $('#n_l')?.value ||
      'Fácil';

    const description =
      $('#n_s')?.value
        .split('\n')
        .map(text => text.trim())
        .filter(Boolean)
        .join('\n') || '';

    if (!title || !description) {
      toast(
        'Informe o título e pelo menos um passo.'
      );

      return;
    }

    const id = `u${Date.now()}`;

    const { data, error } =
      await supabaseClient
        .from('activities')
        .insert({
          id,
          title,
          duration,
          category,
          level,
          description,
          active: true
        })
        .select()
        .single();

    if (error) {
      console.error(
        'Erro ao adicionar atividade:',
        error
      );

      toast(
        'Não foi possível adicionar a atividade.'
      );

      return;
    }

    S.acts.push(
      convertActivity(data)
    );

    toast(
      'Atividade adicionada.'
    );

    render();
  },

  async togAct(value) {
    if (!isAdmin()) {
      toast(
        'Acesso restrito ao administrador.'
      );

      return;
    }

    const activity =
      S.acts.find(
        item => item.id === value
      );

    if (!activity) return;

    const { error } =
      await supabaseClient
        .from('activities')
        .update({
          active: !activity.on
        })
        .eq(
          'id',
          activity.id
        );

    if (error) {
      console.error(
        'Erro ao alterar atividade:',
        error
      );

      toast(
        'Não foi possível alterar a atividade.'
      );

      return;
    }

    activity.on = !activity.on;

    resetPauseTimer();
    render();
  },

  async delAct(value) {
    if (!isAdmin()) {
      toast(
        'Acesso restrito ao administrador.'
      );

      return;
    }

    if (
      !confirm(
        'Excluir esta atividade?'
      )
    ) {
      return;
    }

    const { error } =
      await supabaseClient
        .from('activities')
        .delete()
        .eq('id', value);

    if (error) {
      console.error(
        'Erro ao excluir atividade:',
        error
      );

      toast(
        'Não foi possível excluir a atividade.'
      );

      return;
    }

    S.acts =
      S.acts.filter(
        activity =>
          activity.id !== value
      );

    if (S.cur === value) {
      S.cur =
        S.acts.find(
          activity => activity.on
        )?.id || null;
    }

    resetPauseTimer();
    render();
  },

  async clearH() {
    if (!S.user) return;

    if (
      !confirm(
        'Limpar todo o histórico de pausas?'
      )
    ) {
      return;
    }

    const { error } =
      await supabaseClient
        .from('pauses')
        .delete()
        .eq(
          'user_id',
          S.user.id
        );

    if (error) {
      console.error(
        'Erro ao limpar histórico:',
        error
      );

      toast(
        'Não foi possível limpar o histórico.'
      );

      return;
    }

    S.pauses = [];
    render();
  }
};

/* Eventos */

document.addEventListener(
  'click',
  event => {
    const button =
      event.target.closest(
        '[data-a]'
      );

    if (!button) return;

    if (/^(SELECT|INPUT|TEXTAREA)$/.test(button.tagName)) return;

    const action =
      actions[
        button.dataset.a
      ];

    if (action) {
      action(
        button.dataset.v,
        button
      );
    }
  }
);

document.addEventListener(
  'change',
  event => {
    const element =
      event.target;

    if (!element.dataset.a) {
      return;
    }

    const action =
      actions[
        element.dataset.a
      ];

    if (action) {
      action(
        element.dataset.v,
        element
      );
    }
  }
);

/* Navegação */

function go(view) {
  if (V === 'set') {
    readRoutineForm();
  }

  const allowedViews =
    getViewIds();

  if (
    view === 'adm' &&
    !isAdmin()
  ) {
    toast(
      'Acesso restrito ao administrador.'
    );

    V = 'home';
  } else {
    V =
      allowedViews.includes(view)
        ? view
        : 'home';
  }

  if (
    V === 'pausa' &&
    P.aid !==
      currentActivity()?.id
  ) {
    resetPauseTimer();
  }

  render();

  window.scrollTo(
    0,
    0
  );
}

/* Telas */

const VIEWS = {
  home() {
    const seconds =
      Math.floor(
        elapsed() / 1000
      );

    const count =
      todayCount();

    const goal =
      S.set.goal;

    const percentage =
      Math.min(
        100,
        goal
          ? count / goal * 100
          : 0
      );

    return `
      <p class="sub">
        Olá, ${esc(
          S.profile?.name ||
          S.user?.email ||
          'Usuário'
        )}.
        Rotina ${
          inRoutine()
            ? 'ativa'
            : 'fora do horário'
        }:
        ${S.set.start} às
        ${S.set.end},
        pausa a cada
        ${S.set.interval} min.
      </p>

      ${
        due()
          ? `
            <div class="card alert">
              <div>
                <h3>
                  Hora da Pausa Ativa!
                </h3>

                <span class="mut">
                  Que tal uma pausa de
                  ${S.set.dur} minutos?
                </span>
              </div>

              <button
                class="btn s"
                data-a="nav"
                data-v="pausa"
              >
                Fazer uma pausa
              </button>
            </div>
          `
          : ''
      }

      <div class="clock">
        ${fc(
          'h',
          p2(
            Math.floor(
              seconds / 3600
            )
          )
        )}

        ${dots}

        ${fc(
          'm',
          p2(
            Math.floor(
              (seconds % 3600) / 60
            )
          )
        )}

        ${dots}

        ${fc(
          's',
          p2(seconds % 60)
        )}

        ${fc('cs', p2(formatTime(elapsed()).centiseconds), 'sm')}
      </div>

      <div class="row">
        <button
          class="btn g"
          data-a="sitReset"
        >
          ${ic('reset', 20)}
          Redefinir
        </button>

        <button
          class="btn"
          data-a="sitToggle"
        >
          ${ic(
            S.sit.on
              ? 'pause'
              : 'play',
            18
          )}

          ${
            S.sit.on
              ? 'Pausar'
              : 'Iniciar'
          }
        </button>
      </div>

      <p class="cap">
        Tempo desde a última pausa.
        O cartão menor mostra os centésimos de segundo.
      </p>

      <div
        class="two"
        style="margin-top:28px"
      >
        <div class="card">
          <div class="mut">
            Meta diária
          </div>

          <div class="big">
            ${count} de ${goal} pausas
          </div>

          <div class="bar">
            <i
              style="width:${percentage}%"
            ></i>
          </div>

          <p
            class="mut"
            style="margin:10px 0 0"
          >
            ${
              count >= goal
                ? 'Meta cumprida hoje. Bom trabalho!'
                : `Faltam ${
                    goal - count
                  } para a meta de hoje.`
            }
          </p>
        </div>

        <div class="card">
          <div class="mut">
            Sequência
          </div>

          <div class="big">
            ${streak()}
            ${
              streak() === 1
                ? 'dia'
                : 'dias'
            }
          </div>

          <p
            class="mut"
            style="margin:10px 0 0"
          >
            Dias seguidos com ao menos
            uma pausa registrada.
          </p>
        </div>
      </div>
    `;
  },

  pausa() {
    const activity =
      currentActivity();

    if (!activity) {
      return `
        <div class="card">
          Nenhuma atividade ativa.
          Ative ou cadastre uma atividade
          na área Admin.
        </div>
      `;
    }

    if (
      P.aid !== activity.id
    ) {
      resetPauseTimer();
    }

    const left =
      Math.ceil(
        pauseLeft()
      );

    return `
      <div
        style="
          max-width:420px;
          margin:0 auto
        "
      >
        <label for="sel">
          Atividade da pausa
        </label>

        <select
          id="sel"
          data-a="pick"
        >
          ${S.acts
            .filter(
              item => item.on
            )
            .map(
              item => `
                <option
                  value="${item.id}"
                  ${
                    item.id ===
                    activity.id
                      ? 'selected'
                      : ''
                  }
                >
                  ${esc(item.t)}
                  (${item.d} min)
                </option>
              `
            )
            .join('')}
        </select>
      </div>

      <div class="clock">
        ${fc(
          'pm',
          p2(
            Math.floor(
              left / 60
            )
          )
        )}

        ${dots}

        ${fc(
          'ps',
          p2(left % 60)
        )}
      </div>

      <div class="row">
        <button
          class="btn g"
          data-a="resetP"
        >
          ${ic('reset', 20)}
          Redefinir
        </button>

        <button
          class="btn"
          data-a="startP"
        >
          ${ic(
            P.on
              ? 'pause'
              : 'play',
            18
          )}

          ${
            P.on
              ? 'Pausar'
              : P.begun
                ? 'Continuar'
                : 'Iniciar'
          }
        </button>

        ${
          P.begun
            ? `
              <button
                class="btn g"
                data-a="finishP"
              >
                ${ic('check', 20)}
                Concluir
              </button>
            `
            : ''
        }
      </div>

      <div
        class="card"
        style="
          max-width:640px;
          margin:30px auto 0
        "
      >
        <h3>
          ${esc(activity.t)}
        </h3>

        <div class="mut">
          ${activity.d} min,
          ${esc(activity.c)},
          nível ${esc(activity.l)}
        </div>

        <ol>
          ${activity.s
            .map(
              step =>
                `<li>${esc(step)}</li>`
            )
            .join('')}
        </ol>
      </div>
    `;
  },

  acts() {
    const active =
      S.acts.filter(
        activity => activity.on
      );

    const categories = [
      'Todas',
      ...new Set(
        active.map(
          activity => activity.c
        )
      )
    ];

    const list =
      active.filter(
        activity =>
          F === 'Todas' ||
          activity.c === F
      );

    return `
      <div class="chips">
        ${categories
          .map(
            category => `
              <button
                class="chip ${
                  category === F
                    ? 'on'
                    : ''
                }"
                data-a="filt"
                data-v="${esc(
                  category
                )}"
              >
                ${esc(category)}
              </button>
            `
          )
          .join('')}
      </div>

      <div class="grid">
        ${
          list
            .map(
              activity => `
                <div class="card">
                  <h3>
                    ${esc(activity.t)}
                  </h3>

                  <div class="mut">
                    ${activity.d} min,
                    ${esc(activity.c)},
                    nível
                    ${esc(activity.l)}
                  </div>

                  <ol>
                    ${activity.s
                      .map(
                        step =>
                          `<li>${esc(step)}</li>`
                      )
                      .join('')}
                  </ol>

                  <div
                    style="margin-top:14px"
                  >
                    <button
                      class="btn s"
                      data-a="doAct"
                      data-v="${activity.id}"
                    >
                      Fazer agora
                    </button>
                  </div>
                </div>
              `
            )
            .join('') ||
          `
            <div class="card">
              Nenhuma atividade
              nesta categoria.
            </div>
          `
        }
      </div>

      <p class="note">
        Conteúdo ilustrativo.
        As atividades devem ser revisadas
        por profissional capacitado e não
        substituem avaliação profissional.
      </p>
    `;
  },

  hist() {
    const days =
      [...Array(7)].map(
        (_, index) => {
          const date =
            new Date();

          date.setDate(
            date.getDate() -
              (6 - index)
          );

          return {
            label:
              dayNames[
                date.getDay()
              ],

            count:
              S.pauses.filter(
                pause =>
                  dateKey(
                    pause.created_at
                  ) ===
                  dateKey(date)
              ).length
          };
        }
      );

    const max =
      Math.max(
        S.set.goal,
        ...days.map(
          day => day.count
        ),
        1
      );

    const list =
      [...S.pauses]
        .sort(
          (a, b) =>
            new Date(
              b.created_at
            ) -
            new Date(
              a.created_at
            )
        )
        .slice(0, 30);

    const totalSeconds =
      S.pauses.reduce(
        (sum, pause) =>
          sum +
          Number(
            pause.s || 0
          ),
        0
      );

    return `
      <div class="stat">
        <div class="card">
          <div class="mut">
            Total de pausas
          </div>

          <div class="big">
            ${S.pauses.length}
          </div>
        </div>

        <div class="card">
          <div class="mut">
            Hoje
          </div>

          <div class="big">
            ${todayCount()}
          </div>
        </div>

        <div class="card">
          <div class="mut">
            Sequência
          </div>

          <div class="big">
            ${streak()}d
          </div>
        </div>

        <div class="card">
          <div class="mut">
            Tempo em movimento
          </div>

          <div class="big">
            ${Math.round(
              totalSeconds / 60
            )} min
          </div>
        </div>
      </div>

      <h2>
        Últimos 7 dias
      </h2>

      <div class="card">
        <div class="wk">
          ${days
            .map(
              day => `
                <div
                  title="${day.count} pausas"
                >
                  <i
                    style="
                      height:${
                        day.count /
                        max *
                        90
                      }px
                    "
                  ></i>

                  ${day.count}
                  <br>
                  ${day.label}
                </div>
              `
            )
            .join('')}
        </div>
      </div>

      <h2>
        Registro de pausas
      </h2>

      <div class="card">
        ${
          list
            .map(pause => {
              const date =
                new Date(
                  pause.created_at
                );

              return `
                <div class="li">
                  <div>
                    <b>
                      ${esc(pause.t)}
                    </b>

                    <div class="mut">
                      ${date.toLocaleDateString(
                        'pt-BR',
                        {
                          day: '2-digit',
                          month: '2-digit'
                        }
                      )}

                      às

                      ${date.toLocaleTimeString(
                        'pt-BR',
                        {
                          hour: '2-digit',
                          minute: '2-digit'
                        }
                      )}
                    </div>
                  </div>

                  <span class="mut">
                    ${
                      Math.floor(
                        pause.s / 60
                      )
                    }:${
                      p2(
                        pause.s % 60
                      )
                    }

                    ${
                      pause.f
                        ? 'completa'
                        : 'parcial'
                    }
                  </span>
                </div>
              `;
            })
            .join('') ||
          `
            <span class="mut">
              Nenhuma pausa registrada.
            </span>
          `
        }
      </div>

      ${
        S.pauses.length
          ? `
            <div
              class="row"
              style="margin-top:16px"
            >
              <button
                class="btn g s"
                data-a="clearH"
              >
                Limpar histórico
              </button>
            </div>
          `
          : ''
      }
    `;
  }, set() {
    const settings = S.set;

    const notificationPermission =
      'Notification' in window
        ? Notification.permission
        : 'unsupported';

    return `
      <div class="two">
        <div class="card">
          <h3>
            Rotina de pausas
          </h3>

          <div
            class="two"
            style="gap:0 14px"
          >
            <div>
              <label for="s_start">
                Início
              </label>

              <input
                id="s_start"
                type="time"
                value="${settings.start}"
              >
            </div>

            <div>
              <label for="s_end">
                Fim
              </label>

              <input
                id="s_end"
                type="time"
                value="${settings.end}"
              >
            </div>

            <div>
              <label for="s_int">
                Intervalo entre pausas (min)
              </label>

              <input
                id="s_int"
                type="number"
                min="1"
                value="${settings.interval}"
              >
            </div>

            <div>
              <label for="s_dur">
                Duração da pausa (min)
              </label>

              <input
                id="s_dur"
                type="number"
                min="1"
                value="${settings.dur}"
              >
            </div>
          </div>

          <label for="s_goal">
            Meta diária (pausas)
          </label>

          <input
            id="s_goal"
            type="number"
            min="1"
            value="${settings.goal}"
          >

          <label>
            Dias da semana
          </label>

          <div class="chips">
            ${dayNames
              .map(
                (day, index) => `
                  <button
                    class="chip ${
                      settings.days.includes(
                        index
                      )
                        ? 'on'
                        : ''
                    }"
                    data-a="day"
                    data-v="${index}"
                  >
                    ${day}
                  </button>
                `
              )
              .join('')}
          </div>

          <button
            class="btn s"
            data-a="saveSet"
          >
            Salvar rotina
          </button>
        </div>

        <div class="card">
          <h3>
            Notificações
          </h3>

          <p class="mut">
            Permissão atual:
            <b>
              ${notificationPermission}
            </b>
          </p>

          <label
            class="chip ${
              S.reminders.enabled
                ? 'on'
                : ''
            }"
          >
            <input
              type="checkbox"
              data-a="toggleReminder"
              ${
                S.reminders.enabled
                  ? 'checked'
                  : ''
              }
              style="
                width:auto;
                margin-right:6px
              "
            >

            Ativar lembretes
          </label>

          <div
            style="margin-top:12px"
          >
            <button
              class="btn g s"
              data-a="requestNotifications"
            >
              Permitir notificações
            </button>
          </div>

          <p
            class="mut"
            style="margin-top:14px"
          >
            Os lembretes dependem do
            navegador e do sistema operacional.
            Se a página ficar muito tempo em
            segundo plano, o navegador pode
            reduzir os temporizadores.
          </p>
        </div>

        <div class="card">
          <h3>
            Perfil
          </h3>

          <p class="mut">
            ${esc(
              S.profile?.name || ''
            )}

            ${
              S.profile?.email
                ? `<br>${esc(
                    S.profile.email
                  )}`
                : ''
            }
          </p>

          <button
            class="btn g s"
            data-a="logout"
          >
            Sair
          </button>
        </div>
      </div>
    `;
  },

  adm() {
    if (!isAdmin()) {
      return `
        <div class="card">
          <h3>
            Acesso restrito
          </h3>

          <p class="mut">
            Esta área está disponível
            somente para administradores.
          </p>
        </div>
      `;
    }

    const byActivity = {};

    S.pauses.forEach(
      pause => {
        byActivity[pause.t] =
          (byActivity[pause.t] || 0) +
          1;
      }
    );

    const top =
      Object.entries(
        byActivity
      ).sort(
        (a, b) => b[1] - a[1]
      )[0];

    const completed =
      S.pauses.filter(
        pause => pause.f
      ).length;

    return `
      <div class="stat">
        <div class="card">
          <div class="mut">
            Pausas registradas
          </div>

          <div class="big">
            ${S.pauses.length}
          </div>
        </div>

        <div class="card">
          <div class="mut">
            Taxa de conclusão
          </div>

          <div class="big">
            ${
              S.pauses.length
                ? Math.round(
                    completed /
                    S.pauses.length *
                    100
                  )
                : 0
            }%
          </div>
        </div>

        <div class="card">
          <div class="mut">
            Atividade mais feita
          </div>

          <div
            style="
              font-weight:600;
              margin-top:6px
            "
          >
            ${
              top
                ? esc(top[0])
                : 'Sem dados'
            }
          </div>
        </div>
      </div>

      <p class="mut">
        Perfil:
        <b>Administrador</b>.

        Os indicadores desta tela
        representam os dados disponíveis
        ao usuário conectado.
      </p>

      <h2>
        Atividades
      </h2>

      <div class="card">
        ${S.acts
          .map(
            activity => `
              <div class="li">
                <div>
                  <b
                    style="${
                      activity.on
                        ? ''
                        : 'opacity:.5'
                    }"
                  >
                    ${esc(
                      activity.t
                    )}
                  </b>

                  <div class="mut">
                    ${activity.d} min,
                    ${esc(
                      activity.c
                    )},
                    ${esc(
                      activity.l
                    )}
                  </div>
                </div>

                <div class="row">
                  <button
                    class="chip ${
                      activity.on
                        ? 'on'
                        : ''
                    }"
                    data-a="togAct"
                    data-v="${activity.id}"
                  >
                    ${
                      activity.on
                        ? 'Ativa'
                        : 'Inativa'
                    }
                  </button>

                  <button
                    class="ib"
                    data-a="delAct"
                    data-v="${activity.id}"
                    aria-label="Excluir ${
                      esc(activity.t)
                    }"
                  >
                    ${ic('trash', 18)}
                  </button>
                </div>
              </div>
            `
          )
          .join('')}
      </div>

      <h2>
        Nova atividade
      </h2>

      <div class="card">
        <div
          class="two"
          style="gap:0 14px"
        >
          <div>
            <label for="n_t">
              Título
            </label>

            <input id="n_t">
          </div>

          <div>
            <label for="n_d">
              Duração (min)
            </label>

            <input
              id="n_d"
              type="number"
              min="1"
              value="2"
            >
          </div>

          <div>
            <label for="n_c">
              Categoria
            </label>

            <input
              id="n_c"
              placeholder="Alongamento"
            >
          </div>

          <div>
            <label for="n_l">
              Nível
            </label>

            <select id="n_l">
              <option>Fácil</option>
              <option>Médio</option>
              <option>Difícil</option>
            </select>
          </div>
        </div>

        <label for="n_s">
          Passos (um por linha)
        </label>

        <textarea
          id="n_s"
          rows="3"
        ></textarea>

        <div
          style="margin-top:14px"
        >
          <button
            class="btn s"
            data-a="addAct"
          >
            Adicionar atividade
          </button>
        </div>
      </div>
    `;
  }
};

/* Login e cadastro */

function authView() {
  if (authMode === 'signup') {
    return `
      <div class="card wel">
        <h3>
          Criar conta
        </h3>

        <label for="s_n">
          Nome
        </label>

        <input
          id="s_n"
          autocomplete="name"
        >

        <label for="s_e">
          E-mail
        </label>

        <input
          id="s_e"
          type="email"
          autocomplete="email"
        >

        <label for="s_p">
          Senha
        </label>

        <input
          id="s_p"
          type="password"
          autocomplete="new-password"
        >

        <div
          style="margin-top:18px"
        >
          <button
            class="btn"
            data-a="signup"
            ${
              loading
                ? 'disabled'
                : ''
            }
          >
            ${
              loading
                ? 'Criando...'
                : 'Criar conta'
            }
          </button>
        </div>

        <p
          class="mut"
          style="margin-top:14px"
        >
          Já possui conta?

          <button
            class="chip"
            data-a="authMode"
            data-v="login"
          >
            Entrar
          </button>
        </p>
      </div>
    `;
  }

  return `
    <div class="card wel">
      <h3>
        Entrar
      </h3>

      <label for="a_e">
        E-mail
      </label>

      <input
        id="a_e"
        type="email"
        autocomplete="email"
      >

      <label for="a_p">
        Senha
      </label>

      <input
        id="a_p"
        type="password"
        autocomplete="current-password"
      >

      <div
        style="margin-top:18px"
      >
        <button
          class="btn"
          data-a="login"
          ${
            loading
              ? 'disabled'
              : ''
          }
        >
          ${
            loading
              ? 'Entrando...'
              : 'Entrar'
          }
        </button>
      </div>

      <p
        class="mut"
        style="margin-top:14px"
      >
        Ainda não possui conta?

        <button
          class="chip"
          data-a="authMode"
          data-v="signup"
        >
          Criar conta
        </button>
      </p>
    </div>
  `;
}

function welcome() {
  return `
    <div class="card wel">
      <h3>
        Bem-vindo(a) ao MoveBreak
      </h3>

      <p class="mut">
        Pequenas pausas de movimento
        durante o estudo e o trabalho.
      </p>

      <div
        style="margin-top:18px"
      >
        <button
          class="btn"
          data-a="authMode"
          data-v="signup"
        >
          Criar conta
        </button>

        <button
          class="btn g"
          data-a="authMode"
          data-v="login"
          style="margin-left:8px"
        >
          Entrar
        </button>
      </div>
    </div>
  `;
}

/* Renderização */

function render() {
  const titleElement = $('#t');
  const iconElement = $('#ti');
  const navElement = $('#nav');
  const viewElement = $('#v');

  if (
    !titleElement ||
    !iconElement ||
    !navElement ||
    !viewElement
  ) {
    return;
  }

  if (!S.user) {
    titleElement.textContent = 'MoveBreak';

    iconElement.innerHTML =
      ic('home');

    navElement.style.display =
      'none';

    viewElement.innerHTML =
      booting ? '<div class="boot">Carregando...</div>' : onboardingActive ? welcome() : authView();

    return;
  }

  if (!S.set.id) { titleElement.textContent = 'Configuração inicial'; iconElement.innerHTML = ic('set'); navElement.style.display = 'none'; viewElement.innerHTML = VIEWS.onb(); return; }
  const tabs = getTabs();
  const viewIds =
    getViewIds();

  const index = Math.max(
    0,
    viewIds.indexOf(V)
  );

  const tab =
    tabs[index] || tabs[0];

  titleElement.textContent =
    tab[1];

  iconElement.innerHTML =
    ic(tab[0]);

  navElement.innerHTML =
    tabs
      .map(
        (item, position) => `
          <button
            class="${
              position === index
                ? 'on'
                : ''
            }"
            data-a="nav"
            data-v="${
              viewIds[position]
            }"
            ${
              position === index
                ? 'aria-current="page"'
                : ''
            }
          >
            ${ic(item[0])}
            ${item[1]}
          </button>
        `
      )
      .join('');

  navElement.style.display =
    'flex';

  viewElement.innerHTML =
    VIEWS[V]
      ? VIEWS[V]()
      : VIEWS.home();
}

/* Preferências */

function loadTheme() {
  try {
    const theme =
      localStorage.getItem(
        'pausaativa:theme'
      );

    if (theme) {
      document.documentElement
        .dataset.theme = theme;
    }
  } catch (error) {}
}

/* Quando a aba volta para frente */

document.addEventListener(
  'visibilitychange',
  () => {
    if (
      !document.hidden &&
      due()
    ) {
      sendReminder();
      render();
    }
  }
);

window.addEventListener(
  'focus',
  () => {
    if (due()) {
      sendReminder();
    }
  }
);

/* Sessão */

supabaseClient.auth.onAuthStateChange(
  (event, session) => {
    if (event === 'SIGNED_OUT') {
      S = makeDefaultState();

      resetPauseTimer();

      lastDue = false;
      onboardingActive = false;
      authMode = 'login';

      render();

      return;
    }

    if (
      session &&
      !S.user
    ) {
      setTimeout(
        () => {
          loadAppData();
        },
        0
      );
    }
  }
);

/* Inicialização */

loadTheme();

if ($('#bt')) {
  $('#bt').innerHTML =
    ic('sun');
}

if ($('#bf')) {
  $('#bf').innerHTML =
    ic('full');
}

resetPauseTimer();
render();

loadAppData();

/* Complementos: fluxo inicial, som e notificações */


async function loadAppData() {
  if (loadingApp) return;
  loadingApp = true;
  const guard = setTimeout(() => { booting = false; render(); toast('A conexão está lenta. Verifique a internet.'); }, 10000);
  try { await _loadAppData(); } finally { clearTimeout(guard); loadingApp = false; booting = false; render(); }
}

async function finishPause(full) {
  if (finishing) return;
  finishing = true;
  if (full) { P.on = false; chime(); }
  try { await _finishPause(full); } finally { finishing = false; }
}

function unlockAudio() {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
  } catch (e) {}
}
['click', 'touchstart', 'keydown'].forEach(n => addEventListener(n, unlockAudio, { passive: true }));

function chime() {
  if (!prefs.sound) return;
  unlockAudio();
  if (!AC) return;
  [880, 1175, 1568, 1175, 1568].forEach((f, i) => {
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * 0.28;
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.5, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    o.connect(g); g.connect(AC.destination);
    o.start(t); o.stop(t + 0.3);
  });
}

async function notify(title, body) {
  chime();
  try { if (prefs.vib && navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 500]); } catch (e) {}
  if ('Notification' in window && Notification.permission === 'granted') {
    const opt = { body, tag: 'mb-pausa', renotify: true, requireInteraction: true, vibrate: [300, 150, 300], icon: 'icon.svg' };
    try {
      const reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : null;
      if (reg) await reg.showNotification(title, opt); else new Notification(title, opt);
    } catch (e) { console.error(e); }
  }
  toast(body);
}

VIEWS.onb = () => `
  <div class="card wel">
    <h3>Vamos configurar sua rotina</h3>
    <p class="mut">Você pode mudar tudo depois na aba Rotina.</p>
    <div class="two" style="gap:0 14px">
      <div><label for="s_start">Início</label><input id="s_start" type="time" value="${S.set.start}"></div>
      <div><label for="s_end">Fim</label><input id="s_end" type="time" value="${S.set.end}"></div>
      <div><label for="s_int">Pausar a cada (min)</label><input id="s_int" type="number" inputmode="numeric" min="1" value="${S.set.interval}"></div>
      <div><label for="s_dur">Duração da pausa (min)</label><input id="s_dur" type="number" inputmode="numeric" min="1" value="${S.set.dur}"></div>
    </div>
    <label for="s_goal">Meta diária (pausas)</label>
    <input id="s_goal" type="number" inputmode="numeric" min="1" value="${S.set.goal}">
    <p class="mut" style="margin-top:14px">Ao continuar, o navegador vai pedir permissão para notificações e vai tocar um som de teste.</p>
    <button class="btn" data-a="finishOnb" style="width:100%">Continuar</button>
  </div>`;

Object.assign(actions, {
  async finishOnb() {
    unlockAudio(); readRoutineForm();
    if (!(await saveRoutine())) return;
    try { if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission(); } catch (e) {}
    chime();
    S.sit = { on: true, acc: 0, t0: Date.now() };
    V = 'home'; render();
    toast('Tudo pronto! O lembrete toca quando for hora da pausa.');
  },
  async testAlert() {
    unlockAudio();
    try { if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission(); } catch (e) {}
    notify('Hora da Pausa Ativa!', 'Este é um teste de lembrete.');
    render();
  },
  togSound() { prefs.sound = !prefs.sound; savePrefs(); if (prefs.sound) chime(); render(); },
  togVib() { prefs.vib = !prefs.vib; savePrefs(); try { navigator.vibrate && navigator.vibrate(200); } catch (e) {} render(); }
});
const _authMode = actions.authMode;
actions.authMode = v => { try { localStorage.setItem('mb:seen', '1'); } catch (e) {} _authMode(v); };

const _render = render;
render = function () {
  _render();
  if (S.user && S.set.id && V === 'set') {
    const card = document.querySelectorAll('#v .card')[1];
    if (card) card.insertAdjacentHTML('beforeend', `
      <div class="chips" style="margin-top:14px">
        <button class="chip ${prefs.sound ? 'on' : ''}" data-a="togSound">Som ${prefs.sound ? 'ligado' : 'desligado'}</button>
        <button class="chip ${prefs.vib ? 'on' : ''}" data-a="togVib">Vibração ${prefs.vib ? 'ligada' : 'desligada'}</button>
      </div>
      <button class="btn s" data-a="testAlert">Testar som e notificação</button>`);
  }
};

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

function loop() {
  tick();
  try { if (S.user) localStorage.setItem('mb:sit:' + S.user.id, JSON.stringify(S.sit)); } catch (e) {}
}
try {
  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),500)'])));
  w.onmessage = loop;
} catch (e) { setInterval(loop, 500); }

function csLoop() {
  if (V === 'home' && S.user && !document.hidden) {
    const el = document.getElementById('cs');
    const b = el && el.querySelector('b');
    const v = p2(formatTime(elapsed()).centiseconds);
    if (b && b.textContent !== v) b.textContent = v;
  }
  requestAnimationFrame(csLoop);
}
requestAnimationFrame(csLoop);
