import { useState, useEffect, useRef } from "react";

const C = {
  bg: '#0a0a12',
  card: '#14142a',
  card2: '#1c1c38',
  border: '#2a2a50',
  blue: '#3b7eff',
  blueDark: '#2356cc',
  gold: '#fbbf24',
  goldDark: '#d97706',
  purple: '#8b5cf6',
  text: '#ffffff',
  muted: '#6868a0',
  danger: '#ef4444',
  success: '#22c55e',
  orange: '#f97316',
};

const base = {
  page: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  card: {
    background: C.card,
    borderRadius: 20,
    border: `1px solid ${C.border}`,
    padding: 16,
  },
  btn: {
    background: C.blue,
    color: 'white',
    border: 'none',
    borderRadius: 14,
    padding: '14px 20px',
    fontSize: 16,
    fontWeight: 700,
    cursor: 'pointer',
    width: '100%',
    fontFamily: 'inherit',
    transition: 'opacity 0.15s',
  },
  input: {
    background: C.card2,
    color: 'white',
    border: `1px solid ${C.border}`,
    borderRadius: 12,
    padding: '12px 16px',
    fontSize: 16,
    width: '100%',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    outline: 'none',
  },
};

function BalanceBadge({ balance }) {
  return (
    <div style={{
      background: C.card2,
      border: `1px solid ${C.border}`,
      borderRadius: 20,
      padding: '6px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
    }}>
      <span style={{ fontSize: 13, color: C.muted }}>Всего</span>
      <span style={{ fontSize: 16 }}>⭐</span>
      <span style={{ fontSize: 13, fontWeight: 700 }}>{Number(balance).toFixed(2)}</span>
    </div>
  );
}

function PageTitle({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '8px 0 4px' }}>
      <span style={{ color: C.purple, fontSize: 20 }}>✦</span>
      <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: C.text }}>{children}</h1>
      <span style={{ color: C.purple, fontSize: 20 }}>✦</span>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState('profile');
  const [balance, setBalance] = useState(1798.05);
  const [adminUsers, setAdminUsers] = useState([
    { id: 1, name: '@MuhammadaminMirabrorov', balance: 1798.05, avatar: 'MM' },
    { id: 2, name: '@koji122', balance: 28.0, avatar: 'KO' },
    { id: 3, name: '@walmeNZ', balance: 17.0, avatar: 'WA' },
    { id: 4, name: '@Loodak93', balance: 8.3, avatar: 'LO' },
    { id: 5, name: '@Maria_Antonia', balance: 5.0, avatar: 'MA' },
  ]);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const tapTimer = useRef(null);

  const handleTitleTap = () => {
    const n = tapCount + 1;
    setTapCount(n);
    clearTimeout(tapTimer.current);
    if (n >= 5) {
      setAdminUnlocked(true);
      setTapCount(0);
    } else {
      tapTimer.current = setTimeout(() => setTapCount(0), 2000);
    }
  };

  const isGamePage = page === 'hotstar' || page === 'crash';

  return (
    <div style={{
      background: C.bg,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      color: C.text,
      maxWidth: 430,
      margin: '0 auto',
    }}>
      {page === 'profile' && (
        <ProfilePage
          balance={balance}
          adminUsers={adminUsers}
          onTitleTap={handleTitleTap}
          adminUnlocked={adminUnlocked}
          setPage={setPage}
        />
      )}
      {page === 'games' && <GamesPage setPage={setPage} />}
      {page === 'tasks' && <TasksPage />}
      {page === 'wallet' && <WalletPage balance={balance} />}
      {page === 'hotstar' && (
        <HotStarGame balance={balance} setBalance={setBalance} setPage={setPage} />
      )}
      {page === 'crash' && (
        <CrashGame balance={balance} setBalance={setBalance} setPage={setPage} />
      )}
      {page === 'admin' && (
        <AdminPage users={adminUsers} setUsers={setAdminUsers} setPage={setPage} setBalance={setBalance} />
      )}

      {!isGamePage && (
        <BottomNav page={page} setPage={setPage} adminUnlocked={adminUnlocked} />
      )}
    </div>
  );
}

function BottomNav({ page, setPage, adminUnlocked }) {
  const tabs = [
    { id: 'games', label: 'Игры', icon: '🎲' },
    { id: 'tasks', label: 'Задания', icon: '✅' },
    { id: 'wallet', label: 'Кошелёк', icon: '💰' },
    { id: 'profile', label: 'Профиль', icon: '👤' },
  ];
  if (adminUnlocked) tabs.push({ id: 'admin', label: 'Админ', icon: '⚙️' });

  return (
    <div style={{
      background: '#0d0d22',
      borderTop: `1px solid ${C.border}`,
      display: 'flex',
      padding: '8px 0 16px',
      flexShrink: 0,
    }}>
      {tabs.map(t => {
        const active = page === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setPage(t.id)}
            style={{
              flex: 1, background: 'none', border: 'none',
              color: active ? C.blue : C.muted,
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 3, cursor: 'pointer', padding: '4px 0',
              fontFamily: 'inherit', fontSize: 10,
            }}
          >
            <div style={{
              width: active ? 40 : 32, height: active ? 40 : 32,
              borderRadius: active ? 14 : '50%',
              background: active ? 'rgba(59,127,255,0.2)' : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}>
              <span style={{ fontSize: active ? 22 : 20 }}>{t.icon}</span>
            </div>
            <span style={{ fontWeight: active ? 600 : 400, color: active ? C.blue : C.muted }}>
              {t.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ProfilePage({ balance, adminUsers, onTitleTap, adminUnlocked, setPage }) {
  const leaderboard = [...adminUsers].sort((a, b) => b.balance - a.balance);

  return (
    <div style={{ ...base.page }}>
      <div style={{ textAlign: 'center', paddingTop: 8 }}>
        <h1
          onClick={onTitleTap}
          style={{ margin: 0, fontSize: 22, fontWeight: 700, cursor: 'default', userSelect: 'none' }}
        >
          Профиль
        </h1>
        {adminUnlocked && (
          <div style={{ fontSize: 10, color: C.purple, marginTop: 2 }}>Режим администратора активен</div>
        )}
      </div>

      <div style={{
        background: 'linear-gradient(140deg, #1a3fa8 0%, #7c3aed 100%)',
        borderRadius: 24, padding: 24, textAlign: 'center',
        border: '1px solid #3a3a7a',
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'rgba(255,255,255,0.18)',
          margin: '0 auto 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, fontWeight: 700, color: 'white',
          border: '3px solid rgba(255,255,255,0.35)',
        }}>MM</div>
        <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: 0.3 }}>@MuhammadaminMirabrorov</div>
      </div>

      <div style={{
        background: 'linear-gradient(90deg, #b91c1c 0%, #c2410c 100%)',
        borderRadius: 18, padding: '14px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
        border: '1px solid #dc2626',
      }}>
        <span style={{ fontSize: 28 }}>🔥</span>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>Серия:</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>37 Дней</div>
        </div>
        <span style={{ fontSize: 28 }}>🔥</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <div style={{ background: '#14532d', borderRadius: 18, padding: '12px 10px', textAlign: 'center', border: '1px solid #166534' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', marginBottom: 4 }}>Заработок</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{Math.round(balance)}</div>
          <div style={{ fontSize: 18 }}>⭐</div>
          <div style={{ fontSize: 9, color: '#86efac', marginTop: 2 }}>≈ ${(balance * 0.018).toFixed(2)}</div>
        </div>
        <div style={{ ...base.card, padding: '12px 10px', textAlign: 'center', gap: 0 }}>
          <div style={{ fontSize: 10, color: C.muted }}>В боте</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>352</div>
          <div style={{ fontSize: 10, color: C.muted, marginTop: 6 }}>В прил.</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>1190</div>
        </div>
        <div style={{ background: '#4c1d95', borderRadius: 18, padding: '12px 10px', textAlign: 'center', border: '1px solid #6d28d9' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', marginBottom: 4 }}>Друзей</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>172</div>
          <div style={{ fontSize: 20 }}>👥</div>
        </div>
      </div>

      <div style={{ background: '#0e2a5c', borderRadius: 22, padding: 16, border: '1px solid #1e4a9c' }}>
        <h2 style={{ margin: '0 0 12px', fontSize: 16, textAlign: 'center' }}>Лидеры</h2>
        {leaderboard.map((u, i) => (
          <div key={u.id} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'rgba(255,255,255,0.06)', borderRadius: 14,
            padding: '10px 12px', marginBottom: 6,
          }}>
            <span style={{ color: C.muted, fontSize: 13, minWidth: 16 }}>{i + 1}</span>
            <div style={{
              width: 34, height: 34, borderRadius: '50%', background: C.blue,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700, flexShrink: 0,
            }}>{u.avatar}</div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div style={{ fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.name}</div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ color: C.success, fontWeight: 700, fontSize: 13 }}>{u.balance.toFixed(1)} ⭐</div>
              <div style={{ color: C.muted, fontSize: 10 }}>≈ ${(u.balance * 0.018).toFixed(3)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GamesPage({ setPage }) {
  return (
    <div style={{ ...base.page }}>
      <PageTitle>Игры</PageTitle>

      <div
        onClick={() => setPage('hotstar')}
        style={{
          background: 'linear-gradient(140deg, #1a0a3e 0%, #2d1b69 100%)',
          borderRadius: 22, padding: 20,
          border: '1px solid #4a2a9a', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 16,
        }}
      >
        <div style={{ fontSize: 52, lineHeight: 1 }}>🦆</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{
              background: '#ef4444', color: 'white', fontSize: 9, fontWeight: 800,
              padding: '2px 7px', borderRadius: 6,
            }}>NEW</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Горячая Звезда</div>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>
            PvP игра — держи звезду и зарабатывай каждую мс!
          </div>
          <div style={{ fontSize: 11, color: C.gold }}>мин 0.05⭐ · макс 30⭐/раунд · комиссия 5%</div>
        </div>
      </div>

      <div
        onClick={() => setPage('crash')}
        style={{
          background: 'linear-gradient(140deg, #0a1a3e 0%, #0f2a6a 100%)',
          borderRadius: 22, padding: 20,
          border: '1px solid #1e4a9c', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 16,
        }}
      >
        <div style={{ fontSize: 52, lineHeight: 1 }}>🚀</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>КРАШ</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>
            Ракета взлетает — успей забрать выигрыш до краша!
          </div>
          <div style={{ fontSize: 11, color: C.gold }}>ставки 15 сек · ×0 до ×100 · комиссия 5%</div>
        </div>
      </div>

      <div style={{
        background: C.card, borderRadius: 18, border: `1px solid ${C.border}`,
        padding: 20, textAlign: 'center', opacity: 0.5,
      }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>🎰</div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Колесо фортуны</div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>Скоро</div>
      </div>
    </div>
  );
}

function HotStarGame({ balance, setBalance, setPage }) {
  const [state, setState] = useState('idle');
  const [betInput, setBetInput] = useState('');
  const [bet, setBet] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const [hasStar, setHasStar] = useState(false);
  const [earnings, setEarnings] = useState(0);
  const [burnPct, setBurnPct] = useState(100);
  const [won, setWon] = useState(false);
  const [resultMsg, setResultMsg] = useState('');

  const hasSstarRef = useRef(false);
  const earningsRef = useRef(0);
  const burnRef = useRef(100);
  const mainInterval = useRef(null);
  const passTimeout = useRef(null);

  const cleanup = () => {
    clearInterval(mainInterval.current);
    clearTimeout(passTimeout.current);
  };

  useEffect(() => () => cleanup(), []);

  const startSearch = () => {
    const b = parseFloat(betInput);
    if (!b || b < 0.05 || b > balance) return;
    setBet(b);
    setBalance(p => Math.round((p - b) * 1000) / 1000);
    setState('searching');
    setTimeout(() => {
      setState('countdown');
      setCountdown(3);
    }, 2500);
  };

  useEffect(() => {
    if (state !== 'countdown') return;
    const t = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) {
          clearInterval(t);
          launchGame();
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [state]);

  const launchGame = () => {
    const userStart = Math.random() > 0.5;
    hasSstarRef.current = userStart;
    earningsRef.current = 0;
    burnRef.current = 100;
    setHasStar(userStart);
    setEarnings(0);
    setBurnPct(100);
    setState('playing');

    const tickRate = 80;
    const burnDecrement = 100 / ((9000 + Math.random() * 8000) / tickRate);
    const earnPerTick = bet * 0.0008;

    mainInterval.current = setInterval(() => {
      if (hasSstarRef.current) {
        earningsRef.current += earnPerTick;
        setEarnings(Math.round(earningsRef.current * 10000) / 10000);
      }
      burnRef.current -= burnDecrement;
      const pct = Math.max(0, burnRef.current);
      setBurnPct(pct);
      if (pct <= 0) {
        clearInterval(mainInterval.current);
        clearTimeout(passTimeout.current);
        if (hasSstarRef.current) {
          setWon(false);
          setResultMsg(`Звезда сгорела у тебя! Потерял ставку 💥`);
        } else {
          const win = Math.round((bet * 2 * 0.95) * 1000) / 1000;
          setBalance(p => Math.round((p + win) * 1000) / 1000);
          setWon(true);
          setResultMsg(`Звезда сгорела у оппонента! Выиграл ${win} ⭐ 🎉`);
        }
        setState('result');
      }
    }, tickRate);

    if (!userStart) scheduleOpponentPass();
  };

  const scheduleOpponentPass = () => {
    const delay = 1200 + Math.random() * 3500;
    passTimeout.current = setTimeout(() => {
      if (burnRef.current > 10) {
        hasSstarRef.current = true;
        setHasStar(true);
      }
    }, delay);
  };

  const passStar = () => {
    if (!hasSstarRef.current || state !== 'playing') return;
    hasSstarRef.current = false;
    setHasStar(false);
    scheduleOpponentPass();
  };

  const cashOut = () => {
    if (!hasSstarRef.current || state !== 'playing') return;
    cleanup();
    const earned = Math.round(earningsRef.current * 1000) / 1000;
    const win = Math.round((bet + earned * 0.95) * 1000) / 1000;
    setBalance(p => Math.round((p + win) * 1000) / 1000);
    setWon(true);
    setResultMsg(`Ты вышел вовремя! Заработал +${earned.toFixed(4)} ⭐ (итого ${win} ⭐) 🌟`);
    setState('result');
  };

  const burnColor = burnPct > 55 ? C.success : burnPct > 25 ? C.gold : C.danger;
  const burnIntense = burnPct < 25;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }
        @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-4px)} 75%{transform:translateX(4px)} }
        @keyframes floatUp { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(-30px);opacity:0} }
      `}</style>
      <div style={{ display: 'flex', alignItems: 'center', padding: '16px 16px 10px', gap: 10, flexShrink: 0 }}>
        <button onClick={() => { cleanup(); setPage('games'); }} style={{
          background: C.card2, border: `1px solid ${C.border}`,
          borderRadius: 10, color: 'white', padding: '8px 12px',
          cursor: 'pointer', fontFamily: 'inherit', fontSize: 14,
        }}>←</button>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <span style={{ color: C.purple, fontSize: 18 }}>✦</span>
          <span style={{ fontSize: 17, fontWeight: 700 }}>Горячая Звезда</span>
          <span style={{ color: C.purple, fontSize: 18 }}>✦</span>
        </div>
        <BalanceBadge balance={balance} />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>

        {state === 'idle' && (
          <>
            <div style={{
              ...base.card, flex: 1, minHeight: 260,
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: 14, textAlign: 'center',
            }}>
              <div style={{ fontSize: 80 }}>🦆</div>
              <div style={{ fontSize: 16, color: C.muted }}>Сделай ставку, чтобы начать раунд</div>
              <div style={{ fontSize: 12, color: C.muted, maxWidth: 280, lineHeight: 1.6 }}>
                Держи звезду на руке — зарабатывай каждую мс.
                Передай другому до того, как она сгорит!🔥
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{
                flex: 1, background: C.card2, borderRadius: 14,
                border: `1px solid ${C.border}`,
                display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px',
              }}>
                <span style={{ fontSize: 20 }}>⭐</span>
                <input
                  type="number"
                  placeholder="10"
                  value={betInput}
                  onChange={e => setBetInput(e.target.value)}
                  style={{ ...base.input, border: 'none', background: 'transparent', padding: '14px 0' }}
                />
              </div>
              <button
                onClick={startSearch}
                style={{ ...base.btn, width: 'auto', padding: '14px 24px', borderRadius: 14 }}
              >
                Поставить
              </button>
            </div>
            <div style={{ textAlign: 'center', fontSize: 11, color: C.muted }}>
              мин 0.05⭐ · макс 30⭐/раунд · комиссия 5%
            </div>
          </>
        )}

        {state === 'searching' && (
          <div style={{ flex: 1, minHeight: 340, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
            <div style={{ fontSize: 60, animation: 'spin 1.4s linear infinite' }}>⭐</div>
            <div style={{
              background: 'rgba(59,127,255,0.15)',
              border: `1px solid ${C.blue}`,
              borderRadius: 14, padding: '10px 22px',
              fontSize: 14, color: C.blue, fontWeight: 600,
            }}>Ждём второго игрока...</div>
            <div style={{ fontSize: 13, color: C.muted }}>Ставка: {bet} ⭐</div>
          </div>
        )}

        {state === 'countdown' && (
          <div style={{ flex: 1, minHeight: 340, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{
              ...base.card, width: '100%', padding: 24, textAlign: 'center',
              display: 'flex', flexDirection: 'column', gap: 20,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, margin: '0 auto 8px' }}>Я</div>
                  <div style={{ fontSize: 12, color: C.muted }}>Ты</div>
                  <div style={{ fontSize: 11, color: C.gold, marginTop: 3 }}>⭐ {bet} (50%)</div>
                </div>
                <div style={{ fontSize: 22, color: C.muted, fontWeight: 700 }}>VS</div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, margin: '0 auto 8px' }}>MA</div>
                  <div style={{ fontSize: 12, color: C.muted }}>María Antonia</div>
                  <div style={{ fontSize: 11, color: C.gold, marginTop: 3 }}>⭐ {bet} (50%)</div>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 72, fontWeight: 900, color: C.blue, lineHeight: 1 }}>{countdown}</div>
                <div style={{ fontSize: 13, color: C.muted, marginTop: 6 }}>Игра начнётся через...</div>
              </div>
            </div>
          </div>
        )}

        {state === 'playing' && (
          <>
            <div style={{
              ...base.card, padding: '10px 14px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 12 }}>
                <span style={{ color: C.muted }}>🔥 Звезда сгорит</span>
                <span style={{ color: burnColor, fontWeight: 700 }}>{burnPct.toFixed(0)}%</span>
              </div>
              <div style={{ background: '#0a0a1a', borderRadius: 8, height: 10, overflow: 'hidden' }}>
                <div style={{
                  width: `${burnPct}%`, height: '100%',
                  background: burnColor,
                  transition: 'width 0.08s linear, background 0.3s',
                  borderRadius: 8,
                  animation: burnIntense ? 'pulse 0.4s ease-in-out infinite' : 'none',
                }} />
              </div>
            </div>

            <div style={{
              ...base.card, flex: 1, minHeight: 240,
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: 14, textAlign: 'center',
            }}>
              {hasStar ? (
                <>
                  <div style={{
                    fontSize: 12, color: C.gold, fontWeight: 700,
                    background: 'rgba(251,191,36,0.1)', borderRadius: 10, padding: '4px 12px',
                    border: '1px solid rgba(251,191,36,0.3)',
                  }}>🔥 ЗВЕЗДА У ТЕБЯ!</div>
                  <div style={{
                    fontSize: 82,
                    animation: burnIntense ? 'shake 0.3s ease infinite' : 'pulse 1.5s ease infinite',
                    filter: burnIntense ? 'drop-shadow(0 0 12px #ef4444)' : 'drop-shadow(0 0 6px #fbbf24)',
                  }}>🦆⭐</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: C.gold }}>
                    +{earnings.toFixed(4)} ⭐
                  </div>
                  <div style={{ fontSize: 11, color: C.muted }}>
                    +{(bet * 0.0008).toFixed(5)} ⭐ каждые 80мс
                  </div>
                </>
              ) : (
                <>
                  <div style={{
                    fontSize: 12, color: C.muted, fontWeight: 600,
                    background: 'rgba(255,255,255,0.05)', borderRadius: 10, padding: '4px 12px',
                  }}>Звезда у оппонента</div>
                  <div style={{ fontSize: 82, opacity: 0.7 }}>🦆</div>
                  <div style={{ fontSize: 13, color: C.muted }}>Жди — оппонент держит звезду</div>
                  <div style={{ fontSize: 12, color: C.success, marginTop: 4 }}>
                    Если она сгорит у него — ты выиграешь весь банк!
                  </div>
                </>
              )}
            </div>

            <div style={{
              ...base.card, padding: '10px 14px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontSize: 12, color: C.muted }}>Твоя ставка ⭐ {bet}</span>
              <span style={{ fontSize: 12 }}>Баланс: {balance.toFixed(2)} ⭐</span>
            </div>

            {hasStar && (
              <>
                <button
                  onClick={passStar}
                  style={{ ...base.btn, background: 'linear-gradient(90deg, #dc2626, #ea580c)' }}
                >
                  🔥 Передать звезду оппоненту
                </button>
                <button onClick={cashOut} style={{
                  ...base.btn, background: 'linear-gradient(90deg, #16a34a, #15803d)',
                }}>
                  💰 Забрать выигрыш (+{earnings.toFixed(4)} ⭐)
                </button>
              </>
            )}
          </>
        )}

        {state === 'result' && (
          <div style={{ flex: 1, minHeight: 340, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{ fontSize: won ? 80 : 70 }}>{won ? '🏆' : '💥'}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: won ? C.success : C.danger }}>
              {won ? 'Победа!' : 'Поражение!'}
            </div>
            <div style={{
              ...base.card, textAlign: 'center', padding: 20, fontSize: 14, lineHeight: 1.7,
            }}>
              {resultMsg}
            </div>
            <div style={{ fontSize: 14, color: C.muted }}>Баланс: {balance.toFixed(2)} ⭐</div>
            <button onClick={() => { setBetInput(''); setBet(0); setEarnings(0); setBurnPct(100); setState('idle'); }} style={{ ...base.btn }}>
              Играть снова
            </button>
            <button onClick={() => { cleanup(); setPage('games'); }} style={{
              ...base.btn, background: 'transparent', border: `1px solid ${C.border}`,
            }}>
              Выйти
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CrashGame({ balance, setBalance, setPage }) {
  const [phase, setPhase] = useState('betting');
  const [betInput, setBetInput] = useState('');
  const [bet, setBet] = useState(0);
  const [betPlaced, setBetPlaced] = useState(false);
  const [timer, setTimer] = useState(15);
  const [mult, setMult] = useState(1.00);
  const [cashedOut, setCashedOut] = useState(false);
  const [cashMult, setCashMult] = useState(null);
  const [crashAt, setCrashAt] = useState(2);
  const [rocketHeight, setRocketHeight] = useState(0);
  const [otherBets] = useState([
    { name: 'koji122', amount: 0.5, avatar: 'KO', color: C.blue },
    { name: 'walmeNZ', amount: 2.0, avatar: 'WA', color: '#7c3aed' },
    { name: 'Loodak93', amount: 0.8, avatar: 'LO', color: '#dc2626' },
  ]);
  const [otherCashouts, setOtherCashouts] = useState({});

  const multRef = useRef(1.0);
  const cashedRef = useRef(false);
  const crashRef = useRef(2);
  const bettingTimer = useRef(null);
  const flyTimer = useRef(null);

  const cleanup = () => {
    clearInterval(bettingTimer.current);
    clearInterval(flyTimer.current);
  };

  useEffect(() => {
    bettingTimer.current = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          clearInterval(bettingTimer.current);
          doLaunch();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => cleanup();
  }, []);

  const genCrash = () => {
    const r = Math.random();
    if (r < 0.33) return 1 + Math.random() * 0.7;
    if (r < 0.66) return 1.7 + Math.random() * 2;
    if (r < 0.88) return 3.7 + Math.random() * 5;
    return 8.7 + Math.random() * 12;
  };

  const placeBet = () => {
    const b = parseFloat(betInput);
    if (!b || b < 0.05 || b > balance || betPlaced || phase !== 'betting') return;
    setBalance(p => Math.round((p - b) * 1000) / 1000);
    setBet(b);
    setBetPlaced(true);
  };

  const doLaunch = () => {
    setPhase('launching');
    const cp = genCrash();
    crashRef.current = cp;
    setCrashAt(cp);
    setTimeout(() => {
      multRef.current = 1.0;
      cashedRef.current = false;
      setMult(1.00);
      setRocketHeight(0);
      setCashedOut(false);
      setCashMult(null);
      setPhase('flying');
      startFly();
    }, 2200);
  };

  const startFly = () => {
    flyTimer.current = setInterval(() => {
      multRef.current += 0.012 + multRef.current * 0.003;
      const m = Math.round(multRef.current * 100) / 100;
      setMult(m);
      setRocketHeight(h => Math.min(h + 1.8, 180));

      // Simulate others cashing out
      setOtherCashouts(prev => {
        const updated = { ...prev };
        ['koji122', 'walmeNZ', 'Loodak93'].forEach(name => {
          if (!updated[name] && Math.random() < 0.008 && multRef.current > 1.3) {
            updated[name] = multRef.current.toFixed(2);
          }
        });
        return updated;
      });

      if (multRef.current >= crashRef.current) {
        clearInterval(flyTimer.current);
        setPhase('crashed');
        setTimeout(() => setPhase('result'), 1800);
      }
    }, 60);
  };

  const doCashOut = () => {
    if (cashedRef.current || phase !== 'flying' || !betPlaced) return;
    cashedRef.current = true;
    const cm = Math.round(multRef.current * 100) / 100;
    setCashedOut(true);
    setCashMult(cm);
    const win = Math.round(bet * cm * 0.95 * 1000) / 1000;
    setBalance(p => Math.round((p + win) * 1000) / 1000);
  };

  const winAmount = cashMult ? (bet * cashMult * 0.95).toFixed(3) : '0';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <style>{`
        @keyframes rocketFly { 0%{transform:translateY(0) rotate(-45deg)} 100%{transform:translateY(-180px) rotate(-45deg)} }
        @keyframes explode { 0%{transform:scale(1)} 50%{transform:scale(1.4)} 100%{transform:scale(0.6) translateY(-20px);opacity:0} }
        @keyframes countPulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.06)} }
      `}</style>
      <div style={{ display: 'flex', alignItems: 'center', padding: '16px 16px 10px', gap: 10, flexShrink: 0 }}>
        <button onClick={() => { cleanup(); setPage('games'); }} style={{
          background: C.card2, border: `1px solid ${C.border}`,
          borderRadius: 10, color: 'white', padding: '8px 12px',
          cursor: 'pointer', fontFamily: 'inherit', fontSize: 14,
        }}>←</button>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <span style={{ color: C.purple, fontSize: 18 }}>✦</span>
          <span style={{ fontSize: 17, fontWeight: 700 }}>КРАШ</span>
          <span style={{ color: C.purple, fontSize: 18 }}>✦</span>
        </div>
        <BalanceBadge balance={balance} />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>

        {/* Main game area */}
        <div style={{
          ...base.card, minHeight: 220,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', overflow: 'hidden', padding: 20,
        }}>
          {phase === 'betting' && (
            <>
              <div style={{ fontSize: 52 }}>🚀</div>
              <div style={{ fontSize: 13, color: C.muted, marginTop: 8 }}>Следующий раунд через</div>
              <div style={{ fontSize: 52, fontWeight: 900, color: C.blue, animation: 'countPulse 0.5s ease infinite', lineHeight: 1 }}>{timer}</div>
              <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>сек — делай ставки!</div>
            </>
          )}
          {phase === 'launching' && (
            <>
              <div style={{ fontSize: 60, transform: 'rotate(-45deg)' }}>🚀</div>
              <div style={{ fontSize: 18, color: C.gold, marginTop: 12, fontWeight: 700, animation: 'countPulse 0.4s ease infinite' }}>
                Запуск! 🔥
              </div>
            </>
          )}
          {phase === 'flying' && (
            <>
              <div style={{
                fontSize: 60,
                transform: `translateY(-${rocketHeight * 0.4}px) rotate(-45deg)`,
                transition: 'transform 0.06s',
                filter: cashedOut ? 'grayscale(0.7)' : 'none',
              }}>🚀</div>
              <div style={{
                fontSize: 42, fontWeight: 900,
                color: cashedOut ? C.success : C.blue,
                marginTop: 8,
                animation: cashedOut ? 'none' : 'countPulse 0.3s ease infinite',
              }}>
                {mult.toFixed(2)}x
              </div>
              {cashedOut && (
                <div style={{ color: C.success, fontSize: 13, fontWeight: 700, marginTop: 6 }}>
                  Вышел на {cashMult}x — +{winAmount} ⭐
                </div>
              )}
            </>
          )}
          {phase === 'crashed' && (
            <>
              <div style={{ fontSize: 64, animation: 'explode 0.5s ease forwards' }}>💥</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: C.danger, marginTop: 8 }}>КРАШ!</div>
              <div style={{ fontSize: 18, color: C.muted }}>{crashAt.toFixed(2)}x</div>
              {cashedOut && <div style={{ color: C.success, fontSize: 13, marginTop: 8, fontWeight: 600 }}>Ты вышел! +{winAmount} ⭐</div>}
              {!cashedOut && betPlaced && <div style={{ color: C.danger, fontSize: 13, marginTop: 8, fontWeight: 600 }}>Не успел... -{bet} ⭐</div>}
            </>
          )}
          {phase === 'result' && (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 56 }}>{cashedOut ? '💰' : '💥'}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: cashedOut ? C.success : C.danger, marginTop: 8 }}>
                {cashedOut ? `+${winAmount} ⭐` : betPlaced ? `-${bet} ⭐` : 'Раунд завершён'}
              </div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>
                Краш на {crashAt.toFixed(2)}x
              </div>
            </div>
          )}
        </div>

        {/* Other players */}
        <div style={{ ...base.card, padding: '12px 14px' }}>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>Другие игроки</div>
          {otherBets.map((ob, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: i < otherBets.length - 1 ? 8 : 0 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: ob.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, flexShrink: 0 }}>
                {ob.avatar}
              </div>
              <span style={{ flex: 1, fontSize: 12 }}>@{ob.name}</span>
              <span style={{ fontSize: 12, color: C.gold }}>⭐ {ob.amount}</span>
              {otherCashouts[ob.name] && (
                <span style={{ fontSize: 11, color: C.success, background: '#14532d', padding: '2px 7px', borderRadius: 6, fontWeight: 600 }}>
                  {otherCashouts[ob.name]}x
                </span>
              )}
              {!otherCashouts[ob.name] && (phase === 'flying' || phase === 'crashed') && (
                <span style={{ fontSize: 10, color: C.muted }}>
                  {phase === 'flying' ? 'в игре' : '💥'}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Bet controls */}
        {phase === 'betting' && !betPlaced && (
          <>
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{
                flex: 1, background: C.card2, borderRadius: 14,
                border: `1px solid ${C.border}`,
                display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px',
              }}>
                <span style={{ fontSize: 18 }}>⭐</span>
                <input
                  type="number"
                  placeholder="Ставка"
                  value={betInput}
                  onChange={e => setBetInput(e.target.value)}
                  style={{ ...base.input, border: 'none', background: 'transparent', padding: '13px 0' }}
                />
              </div>
              <button onClick={placeBet} style={{ ...base.btn, width: 'auto', padding: '13px 20px', borderRadius: 14 }}>
                Ставить
              </button>
            </div>
            <div style={{ textAlign: 'center', fontSize: 11, color: C.muted }}>
              Ставки принимаются {timer} сек · комиссия 5%
            </div>
          </>
        )}
        {phase === 'betting' && betPlaced && (
          <div style={{
            background: '#14532d', borderRadius: 14, padding: 14,
            textAlign: 'center', border: '1px solid #16a34a',
          }}>
            <div style={{ color: C.success, fontWeight: 700, fontSize: 14 }}>Ставка принята: {bet} ⭐ ✓</div>
            <div style={{ fontSize: 12, color: '#86efac', marginTop: 4 }}>Ожидаем запуска через {timer} сек</div>
          </div>
        )}
        {phase === 'flying' && betPlaced && !cashedOut && (
          <button onClick={doCashOut} style={{
            ...base.btn,
            background: 'linear-gradient(90deg, #16a34a, #15803d)',
            fontSize: 17, padding: 16,
          }}>
            💰 Забрать {(bet * mult * 0.95).toFixed(3)} ⭐ ({mult.toFixed(2)}x)
          </button>
        )}
        {phase === 'flying' && betPlaced && cashedOut && (
          <div style={{ background: '#14532d', borderRadius: 14, padding: 14, textAlign: 'center', border: '1px solid #16a34a' }}>
            <div style={{ color: C.success, fontWeight: 700 }}>Выбрал на {cashMult}x 🎉 Ожидаем конца раунда...</div>
          </div>
        )}
        {(phase === 'result') && (
          <>
            <div style={{
              ...base.card, padding: 14, textAlign: 'center',
            }}>
              <div style={{ fontSize: 13, color: C.muted }}>Баланс: {balance.toFixed(2)} ⭐</div>
            </div>
            <button onClick={() => { cleanup(); setPage('games'); }} style={{ ...base.btn }}>
              Назад к играм
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function WalletPage({ balance }) {
  const txs = [
    { type: '+', label: 'Выигрыш Горячая Звезда', amount: 2.5, date: 'сегодня' },
    { type: '-', label: 'Проигрыш КРАШ', amount: 1.0, date: 'сегодня' },
    { type: '+', label: 'Бонус за серию 37 дней', amount: 5.0, date: 'вчера' },
    { type: '+', label: 'Реферальный бонус', amount: 3.0, date: '11 мая' },
  ];
  return (
    <div style={{ ...base.page }}>
      <PageTitle>Кошелёк</PageTitle>
      <div style={{
        background: 'linear-gradient(140deg, #1a3fa8 0%, #7c3aed 100%)',
        borderRadius: 24, padding: 28, textAlign: 'center',
        border: '1px solid #3a3a7a',
      }}>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', marginBottom: 4 }}>Общий баланс</div>
        <div style={{ fontSize: 44, fontWeight: 900 }}>⭐ {balance.toFixed(2)}</div>
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', marginTop: 6 }}>
          ≈ ${(balance * 0.018).toFixed(2)} USDT
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button style={{ ...base.btn, background: '#16a34a', borderRadius: 14 }}>Пополнить</button>
        <button style={{ ...base.btn, background: '#7c3aed', borderRadius: 14 }}>Вывести</button>
      </div>
      <div style={{ ...base.card }}>
        <h3 style={{ margin: '0 0 14px', fontSize: 14 }}>История транзакций</h3>
        {txs.map((t, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            marginBottom: i < txs.length - 1 ? 12 : 0,
            paddingBottom: i < txs.length - 1 ? 12 : 0,
            borderBottom: i < txs.length - 1 ? `1px solid ${C.border}` : 'none',
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              background: t.type === '+' ? '#14532d' : '#450a0a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, color: t.type === '+' ? C.success : C.danger, fontSize: 16,
            }}>{t.type}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13 }}>{t.label}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{t.date}</div>
            </div>
            <div style={{ color: t.type === '+' ? C.success : C.danger, fontWeight: 700, fontSize: 13 }}>
              {t.type}{t.amount} ⭐
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TasksPage() {
  return (
    <div style={{ ...base.page }}>
      <PageTitle>Задания</PageTitle>
      <div style={{ ...base.card, textAlign: 'center', padding: 28 }}>
        <div style={{ fontSize: 80, marginBottom: 12 }}>🦆</div>
        <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>Ежедневные задания</h2>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 20, lineHeight: 1.6 }}>
          Выполняй задания и получай звёзды бесплатно!
        </div>
        <button style={{ ...base.btn }}>⭐ Начать ⭐</button>
      </div>
      <h3 style={{ margin: '4px 0', fontSize: 13, color: C.muted }}>Доп. задания</h3>
      {[
        { icon: '🎮', label: 'Free Entry Win real USDT', reward: '5' },
        { icon: '👥', label: 'Пригласи 3 друзей', reward: '10' },
        { icon: '⭐', label: 'Купи Telegram Stars', reward: '2' },
        { icon: '🏆', label: 'Выиграй 5 игр подряд', reward: '15' },
        { icon: '🔥', label: 'Поддержи серию 40 дней', reward: '20' },
      ].map((t, i) => (
        <div key={i} style={{
          ...base.card, padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <span style={{ fontSize: 22, flexShrink: 0 }}>{t.icon}</span>
          <div style={{ flex: 1, fontSize: 13 }}>{t.label}</div>
          <div style={{ fontSize: 12, color: C.gold, marginRight: 6, fontWeight: 600, flexShrink: 0 }}>+{t.reward} ⭐</div>
          <button style={{ ...base.btn, width: 'auto', padding: '6px 16px', fontSize: 13, borderRadius: 10, flexShrink: 0 }}>
            Go
          </button>
        </div>
      ))}
    </div>
  );
}

function AdminPage({ users, setUsers, setPage, setBalance }) {
  const [unlocked, setUnlocked] = useState(false);
  const [pass, setPass] = useState('');
  const [editId, setEditId] = useState(null);
  const [editVal, setEditVal] = useState('');
  const [saved, setSaved] = useState(null);

  const tryUnlock = () => {
    if (pass === 'admin2024') setUnlocked(true);
  };

  const saveBalance = (id) => {
    const val = parseFloat(editVal);
    if (isNaN(val)) return;
    setUsers(prev => prev.map(u => u.id === id ? { ...u, balance: Math.round(val * 100) / 100 } : u));
    if (id === 1) setBalance(Math.round(val * 100) / 100);
    setSaved(id);
    setEditId(null);
    setTimeout(() => setSaved(null), 2000);
  };

  if (!unlocked) return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 24 }}>
      <div style={{ ...base.card, padding: 28 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 48, marginBottom: 10 }}>⚙️</div>
          <h2 style={{ margin: 0, fontSize: 20 }}>Панель администратора</h2>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 6 }}>Введите пароль для доступа</div>
        </div>
        <input
          type="password"
          placeholder="Пароль"
          value={pass}
          onChange={e => setPass(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && tryUnlock()}
          style={{ ...base.input, marginBottom: 12 }}
        />
        <button onClick={tryUnlock} style={{ ...base.btn }}>Войти</button>
        <button onClick={() => setPage('profile')} style={{ ...base.btn, background: 'transparent', border: `1px solid ${C.border}`, marginTop: 10 }}>
          Назад
        </button>
      </div>
    </div>
  );

  const totalBalance = users.reduce((s, u) => s + u.balance, 0);

  return (
    <div style={{ ...base.page }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 8 }}>
        <button onClick={() => setPage('profile')} style={{
          background: C.card2, border: `1px solid ${C.border}`,
          borderRadius: 10, color: 'white', padding: '8px 12px',
          cursor: 'pointer', fontFamily: 'inherit',
        }}>←</button>
        <h1 style={{ margin: 0, fontSize: 20, flex: 1, textAlign: 'center' }}>⚙️ Админ панель</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={{ ...base.card, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>Пользователей</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{users.length}</div>
        </div>
        <div style={{ ...base.card, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>Всего баланс</div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{totalBalance.toFixed(2)} ⭐</div>
        </div>
      </div>

      <h3 style={{ margin: '4px 0', fontSize: 14 }}>Управление балансами</h3>

      {users.map(u => (
        <div key={u.id} style={{ ...base.card, padding: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%', background: C.blue,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 700, flexShrink: 0,
            }}>{u.avatar}</div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div style={{ fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.name}</div>
              <div style={{ fontSize: 12, color: C.gold }}>⭐ {u.balance.toFixed(2)}</div>
            </div>
            {saved === u.id && (
              <span style={{ fontSize: 11, color: C.success }}>Сохранено ✓</span>
            )}
            <button onClick={() => {
              setEditId(editId === u.id ? null : u.id);
              setEditVal(u.balance.toString());
            }} style={{
              background: C.card2, border: `1px solid ${C.border}`,
              borderRadius: 8, color: 'white', padding: '6px 12px',
              cursor: 'pointer', fontFamily: 'inherit', fontSize: 12,
            }}>Изменить</button>
          </div>
          {editId === u.id && (
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <input
                type="number"
                value={editVal}
                onChange={e => setEditVal(e.target.value)}
                style={{ ...base.input, flex: 1 }}
              />
              <button onClick={() => saveBalance(u.id)} style={{
                ...base.btn, width: 'auto', padding: '10px 16px', borderRadius: 10, fontSize: 13,
              }}>Сохранить</button>
            </div>
          )}
        </div>
      ))}

      <div style={{ ...base.card, padding: 16, textAlign: 'center' }}>
        <div style={{ fontSize: 11, color: C.muted, marginBottom: 12 }}>Быстрые действия</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button onClick={() => setUsers(prev => prev.map(u => ({ ...u, balance: Math.round((u.balance * 1.1) * 100) / 100 })))} style={{
            ...base.btn, fontSize: 13, padding: '10px 0', background: '#7c3aed', borderRadius: 10,
          }}>+10% всем</button>
          <button onClick={() => setUsers(prev => prev.map(u => ({ ...u, balance: 0 })))} style={{
            ...base.btn, fontSize: 13, padding: '10px 0', background: '#dc2626', borderRadius: 10,
          }}>Обнулить всех</button>
        </div>
      </div>
    </div>
  );
}
