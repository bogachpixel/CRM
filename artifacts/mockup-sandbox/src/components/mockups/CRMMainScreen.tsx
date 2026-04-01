const colors = {
  cream: "#FBF8F3",
  beige: "#F5EFE6",
  beigeDeep: "#EDE3D5",
  gold: "#C9A84C",
  goldLight: "#E8C97A",
  goldDark: "#A07830",
  warmBrown: "#6B4E2A",
  warmBrownLight: "#9B7A52",
  text: "#2C2015",
  textMuted: "#8C7355",
  textLight: "#B09A7A",
  urgent: "#D4453A",
  urgentBg: "#FDF0EF",
  urgentBorder: "#FBBCB8",
  success: "#3A8A5A",
  successBg: "#F0FAF4",
  white: "#FFFFFF",
  border: "#E8DDD0",
  shadow: "rgba(107,78,42,0.08)",
  shadowGold: "rgba(201,168,76,0.25)",
  shadowUrgent: "rgba(212,69,58,0.18)",
};

// ─── Верхний блок дня ────────────────────────────────────────────────────────

function DayHeader() {
  return (
    <div
      style={{
        background: `linear-gradient(160deg, #F5EDE0 0%, #EDD8BC 60%, #E8C97A18 100%)`,
        borderRadius: "0 0 28px 28px",
        padding: "48px 20px 20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Hero-иллюстрация: книга + деловые персонажи + рост */}
      <svg
        style={{ position: "absolute", top: -4, right: -14, width: 248, height: 210, pointerEvents: "none", opacity: 0.55 }}
        viewBox="0 0 248 210"
        fill="none"
      >
        <defs>
          <linearGradient id="bookPageL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDF6EA" />
            <stop offset="100%" stopColor="#EDD8BC" />
          </linearGradient>
          <linearGradient id="bookPageR" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5E8D0" />
            <stop offset="100%" stopColor="#E5CFA8" />
          </linearGradient>
          <linearGradient id="coverGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#A07830" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="person1Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B6940" />
            <stop offset="100%" stopColor="#6B4E2A" />
          </linearGradient>
          <linearGradient id="person2Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A07830" />
            <stop offset="100%" stopColor="#7A5A20" />
          </linearGradient>
          <filter id="softShadow">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#6B4E2A" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* ── Деловой персонаж 1 (задний, чуть темнее) ── */}
        <g opacity="0.28">
          {/* Голова */}
          <ellipse cx="186" cy="28" rx="9" ry="10" fill="url(#person1Grad)" />
          {/* Шея */}
          <rect x="183" y="36" width="6" height="7" rx="2" fill="#9B7A52" />
          {/* Плечи / пиджак */}
          <path d="M168 50 Q175 42 183 44 L189 44 Q197 42 204 50 L208 110 H164 Z" fill="url(#person1Grad)" />
          {/* Лацканы */}
          <path d="M183 44 L179 58 L186 55 L193 58 L189 44" fill="#C9A84C" opacity="0.5" />
          {/* Галстук */}
          <path d="M184 46 L182 66 L186 70 L190 66 L188 46 Z" fill="#C9A84C" opacity="0.6" />
          {/* Рубашка-воротник */}
          <path d="M183 44 L185 50 L187 44" stroke="#EDD8BC" strokeWidth="1.2" fill="none" />
        </g>

        {/* ── Деловой персонаж 2 (передний, ярче) ── */}
        <g opacity="0.38">
          {/* Голова */}
          <ellipse cx="215" cy="35" rx="10" ry="11" fill="url(#person2Grad)" />
          {/* Волосы (тёмный акцент) */}
          <path d="M205 32 Q215 22 225 32 Q222 26 215 24 Q208 26 205 32Z" fill="#5A3A10" opacity="0.5" />
          {/* Шея */}
          <rect x="212" y="44" width="6" height="8" rx="2" fill="#9B7A52" />
          {/* Плечи / пиджак — приталенный */}
          <path d="M195 60 Q205 50 212 52 L218 52 Q225 50 235 60 L240 120 H190 Z" fill="url(#person2Grad)" />
          {/* Лацканы */}
          <path d="M212 52 L207 68 L215 64 L223 68 L218 52" fill="#E8C97A" opacity="0.45" />
          {/* Галстук */}
          <path d="M213 54 L211 76 L215 81 L219 76 L217 54 Z" fill="#C9A84C" opacity="0.65" />
          {/* Пуговицы */}
          <circle cx="215" cy="86" r="1.5" fill="#EDD8BC" opacity="0.5" />
          <circle cx="215" cy="94" r="1.5" fill="#EDD8BC" opacity="0.5" />
        </g>

        {/* ── Открытая книга (фоновый watermark) ── */}
        <g filter="url(#softShadow)" opacity="0.18">
          {/* Тень книги */}
          <ellipse cx="100" cy="170" rx="72" ry="7" fill="#A07830" opacity="0.12" />

          {/* Обложка (нижний слой) */}
          <path d="M22 80 L22 162 Q22 168 28 168 L98 168 L98 74 Q60 68 22 80Z" fill="url(#coverGrad)" />
          <path d="M178 80 L178 162 Q178 168 172 168 L102 168 L102 74 Q140 68 178 80Z" fill="url(#coverGrad)" />

          {/* Левая страница */}
          <path d="M26 82 Q62 72 98 76 L98 164 Q62 160 26 162 Z" fill="url(#bookPageL)" />
          {/* Правая страница */}
          <path d="M102 76 Q138 72 174 82 L174 162 Q138 160 102 164 Z" fill="url(#bookPageR)" />

          {/* Корешок (центр) */}
          <path d="M98 76 Q100 75 102 76 L102 164 Q100 165 98 164 Z" fill="#C9A84C" opacity="0.8" />

          {/* Линии текста — левая страница */}
          {[96,106,116,126,136,146].map((y, i) => (
            <line
              key={`ll${i}`}
              x1="34" y1={y} x2={i < 2 ? 88 : i < 4 ? 82 : 78} y2={y - 1}
              stroke="#A07830" strokeWidth="1.1" opacity="0.22"
            />
          ))}
          {/* Заголовок левой страницы */}
          <rect x="34" y="86" width="42" height="4" rx="2" fill="#A07830" opacity="0.28" />

        </g>

        {/* ── График роста — отдельный яркий блок ── */}
        <g opacity="0.88">
          {/* Оси */}
          <line x1="114" y1="98" x2="114" y2="150" stroke="#A07830" strokeWidth="1.2" opacity="0.45" />
          <line x1="112" y1="150" x2="168" y2="150" stroke="#A07830" strokeWidth="1.2" opacity="0.45" />
          {/* Столбики роста */}
          <rect x="119" y="134" width="9" height="16" rx="2.5" fill="#E8C97A" />
          <rect x="132" y="122" width="9" height="28" rx="2.5" fill="#D4A840" />
          <rect x="145" y="109" width="9" height="41" rx="2.5" fill="#C9A84C" />
          <rect x="158" y="98" width="9" height="52" rx="2.5" fill="#A07830" />
          {/* Линия тренда */}
          <path d="M123 135 L136 123 L149 111 L162 99" stroke="#6B4E2A" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 2.5" />
          {/* Стрелка вверх */}
          <polyline points="158,104 162,97 166,104" stroke="#6B4E2A" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* ── Перьевая ручка ── */}
        <g opacity="0.55" transform="rotate(-22 88 62)">
          {/* Корпус ручки */}
          <rect x="56" y="52" width="8" height="46" rx="4" fill="#C9A84C" />
          {/* Зажим */}
          <rect x="62" y="54" width="2" height="38" rx="1" fill="#A07830" opacity="0.7" />
          {/* Кольцо */}
          <rect x="55" y="74" width="10" height="4" rx="1" fill="#A07830" opacity="0.8" />
          {/* Наконечник */}
          <path d="M57 98 L63 98 L60 112 Z" fill="#7A5A20" />
          {/* Блик */}
          <rect x="57" y="56" width="2.5" height="18" rx="1.5" fill="#FDF6EA" opacity="0.5" />
        </g>

        {/* ── Акцент: звёздочки / блик света (premium touch) ── */}
        <g opacity="0.3">
          <circle cx="32" cy="48" r="2" fill="#C9A84C" />
          <circle cx="36" cy="44" r="1" fill="#C9A84C" />
          <circle cx="28" cy="45" r="1.2" fill="#C9A84C" />
        </g>
        <g opacity="0.22">
          <circle cx="168" cy="52" r="2.5" fill="#E8C97A" />
          <circle cx="173" cy="47" r="1.2" fill="#E8C97A" />
        </g>
      </svg>

      {/* Дата */}
      <div style={{ fontSize: 11, fontWeight: 600, color: colors.warmBrownLight, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>
        РАБОЧИЙ ДЕНЬ · 1 АПРЕЛЯ
      </div>

      {/* Заголовок + прогресс */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: colors.text, lineHeight: 1.1, fontFamily: "Georgia, serif", margin: 0 }}>
            CRM сетевика
          </h1>
          <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 4 }}>
            Сегодня 7 действий · выполнено 1
          </div>
        </div>
        {/* Круговой прогресс */}
        <div style={{ position: "relative", width: 52, height: 52, flexShrink: 0 }}>
          <svg width="52" height="52" viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="22" fill="none" stroke={colors.beigeDeep} strokeWidth="5" />
            <circle
              cx="26" cy="26" r="22" fill="none"
              stroke={colors.gold} strokeWidth="5"
              strokeDasharray={`${2 * Math.PI * 22 * 0.14} ${2 * Math.PI * 22}`}
              strokeLinecap="round"
              transform="rotate(-90 26 26)"
            />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: colors.goldDark }}>14%</span>
          </div>
        </div>
      </div>

      {/* 4 счётчика */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
        {[
          { val: "3", label: "В фокусе", color: colors.gold, bg: "rgba(201,168,76,0.12)" },
          { val: "2", label: "Просрочено", color: colors.urgent, bg: colors.urgentBg },
          { val: "5", label: "Follow-up", color: colors.goldDark, bg: "rgba(160,120,48,0.1)" },
          { val: "1", label: "Готово", color: colors.success, bg: colors.successBg },
        ].map((c) => (
          <div
            key={c.label}
            style={{
              background: c.bg,
              borderRadius: 12,
              padding: "8px 6px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, color: c.color, lineHeight: 1 }}>{c.val}</div>
            <div style={{ fontSize: 9, color: c.color + "BB", fontWeight: 600, marginTop: 2, lineHeight: 1.2 }}>{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Блок просрочки ───────────────────────────────────────────────────────────

function OverdueBlock() {
  return (
    <div
      style={{
        margin: "12px 16px 0",
        background: colors.urgentBg,
        border: `1.5px solid ${colors.urgentBorder}`,
        borderRadius: 18,
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 13,
          background: colors.urgent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          flexShrink: 0,
          boxShadow: `0 4px 12px ${colors.shadowUrgent}`,
        }}
      >
        ⚠️
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: colors.urgent, marginBottom: 2 }}>
          2 задачи просрочены
        </div>
        <div style={{ fontSize: 12, color: colors.urgent + "AA" }}>
          Нина Петрова и Дмитрий Волков ждут с прошлой недели
        </div>
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: colors.urgent }}>→</div>
    </div>
  );
}

// ─── Блок "Сделай сейчас" ─────────────────────────────────────────────────────

function DoItNowCard({
  initials,
  name,
  context,
  daysSilent,
  gradient,
  isTop,
}: {
  initials: string;
  name: string;
  context: string;
  daysSilent: number;
  gradient: [string, string];
  isTop?: boolean;
}) {
  return (
    <div
      style={{
        background: colors.white,
        borderRadius: 18,
        padding: "14px 16px",
        marginBottom: 10,
        border: isTop ? `2px solid ${colors.gold}50` : `1px solid ${colors.border}`,
        boxShadow: isTop
          ? `0 4px 20px ${colors.shadowGold}`
          : `0 2px 10px ${colors.shadow}`,
        display: "flex",
        gap: 12,
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {isTop && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, ${colors.gold}, ${colors.goldLight})`,
            borderRadius: "18px 18px 0 0",
          }}
        />
      )}
      {/* Avatar — glass neumorphism */}
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: 16,
          background: `linear-gradient(145deg, ${gradient[0]}C0, ${gradient[1]}F0)`,
          border: "1.5px solid rgba(255,255,255,0.55)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 17,
          fontWeight: 700,
          color: colors.white,
          flexShrink: 0,
          position: "relative",
          overflow: "hidden",
          boxShadow: `0 6px 20px ${gradient[1]}55, inset 0 1.5px 0 rgba(255,255,255,0.65), inset 2px 3px 7px rgba(255,255,255,0.28)`,
        }}
      >
        <div style={{
          position: "absolute", top: 1, left: 2,
          width: "62%", height: "48%",
          background: "linear-gradient(150deg, rgba(255,255,255,0.55), rgba(255,255,255,0.05))",
          borderRadius: "50%", pointerEvents: "none",
        }} />
        {initials}
      </div>
      {/* Info */}
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: colors.text }}>{name}</span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: daysSilent >= 10 ? colors.urgent : colors.warmBrownLight,
              background: daysSilent >= 10 ? colors.urgentBg : colors.beige,
              padding: "2px 7px",
              borderRadius: 8,
            }}
          >
            {daysSilent} дн
          </span>
        </div>
        <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 10 }}>{context}</div>
        <button
          style={{
            background: `linear-gradient(145deg, ${colors.goldLight}B8, ${colors.goldDark}F5)`,
            color: colors.white,
            border: "1.5px solid rgba(255,255,255,0.42)",
            borderRadius: 12,
            padding: "8px 16px",
            fontSize: 12,
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: `0 6px 18px ${colors.shadowGold}, inset 0 1.5px 0 rgba(255,255,255,0.52), inset 0 -1px 0 rgba(0,0,0,0.12)`,
            textShadow: "0 1px 2px rgba(120,80,20,0.25)",
          }}
        >
          💬 Написать сейчас
        </button>
      </div>
    </div>
  );
}

// ─── AI-подсказка ─────────────────────────────────────────────────────────────

function AIHint() {
  return (
    <div
      style={{
        margin: "0 16px 12px",
        background: `linear-gradient(135deg, #FFF9EF 0%, #FDF4E3 100%)`,
        border: `1px solid ${colors.goldLight}55`,
        borderRadius: 16,
        padding: "12px 14px",
        display: "flex",
        gap: 10,
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 11,
          background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 16,
          flexShrink: 0,
        }}
      >
        ✨
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: colors.goldDark, letterSpacing: "0.08em", marginBottom: 3, textTransform: "uppercase" }}>
          Следующий лучший шаг
        </div>
        <div style={{ fontSize: 13, color: colors.text, lineHeight: 1.45 }}>
          Напиши Марине — она думает 14 дней. Именно сейчас самый высокий шанс получить ответ.
        </div>
      </div>
    </div>
  );
}

// ─── Follow-up в фокусе ───────────────────────────────────────────────────────

function FollowUpFocusCard({
  initials,
  name,
  action,
  tag,
  tagColor,
  gradient,
}: {
  initials: string;
  name: string;
  action: string;
  tag: string;
  tagColor: string;
  gradient: [string, string];
}) {
  return (
    <div
      style={{
        background: colors.white,
        border: `1px solid ${colors.border}`,
        borderRadius: 18,
        padding: "14px",
        minWidth: 200,
        maxWidth: 220,
        flexShrink: 0,
        boxShadow: `0 2px 10px ${colors.shadow}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            background: `linear-gradient(145deg, ${gradient[0]}C0, ${gradient[1]}F0)`,
            border: "1.5px solid rgba(255,255,255,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 700,
            color: colors.white,
            flexShrink: 0,
            position: "relative",
            overflow: "hidden",
            boxShadow: `0 4px 14px ${gradient[1]}50, inset 0 1.5px 0 rgba(255,255,255,0.65), inset 1.5px 2px 5px rgba(255,255,255,0.25)`,
          }}
        >
          <div style={{
            position: "absolute", top: 1, left: 1,
            width: "58%", height: "45%",
            background: "linear-gradient(150deg, rgba(255,255,255,0.52), rgba(255,255,255,0.05))",
            borderRadius: "50%", pointerEvents: "none",
          }} />
          {initials}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: colors.text }}>{name}</div>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: tagColor,
              background: tagColor + "18",
              padding: "2px 7px",
              borderRadius: 8,
            }}
          >
            {tag}
          </span>
        </div>
      </div>
      <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 10, lineHeight: 1.4 }}>
        {action}
      </div>
      <button
        style={{
          width: "100%",
          background: `linear-gradient(145deg, #FFFFFF, ${colors.beige})`,
          color: colors.goldDark,
          border: `1.5px solid rgba(201,168,76,0.22)`,
          borderRadius: 10,
          padding: "7px",
          fontSize: 11,
          fontWeight: 700,
          cursor: "pointer",
          boxShadow: `3px 3px 7px rgba(107,78,42,0.12), -1px -1px 4px rgba(255,255,255,0.90), inset 1px 1px 3px rgba(107,78,42,0.05)`,
        }}
      >
        ↩ Follow-up
      </button>
    </div>
  );
}

// ─── Раздел с заголовком ─────────────────────────────────────────────────────

function SectionTitle({ title, count, action }: { title: string; count?: number; action?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "16px 16px 10px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 4, height: 18, background: colors.gold, borderRadius: 2 }} />
        <span style={{ fontSize: 15, fontWeight: 700, color: colors.text }}>{title}</span>
        {count !== undefined && (
          <span
            style={{
              background: colors.gold,
              color: colors.white,
              fontSize: 11,
              fontWeight: 700,
              width: 20,
              height: 20,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {count}
          </span>
        )}
      </div>
      {action && (
        <span style={{ fontSize: 12, color: colors.goldDark, fontWeight: 600 }}>{action}</span>
      )}
    </div>
  );
}

// ─── Нижняя навигация ─────────────────────────────────────────────────────────

function BottomNav() {
  const items = [
    { icon: "🏠", label: "Главная", active: true },
    { icon: "👥", label: "Контакты", active: false },
    { icon: "↩️", label: "Follow-up", active: false },
    { icon: "🔔", label: "Напомн.", active: false },
  ];
  return (
    <div
      style={{
        background: colors.white,
        borderTop: `1px solid ${colors.border}`,
        padding: "12px 8px 22px",
        display: "flex",
        justifyContent: "space-around",
        boxShadow: `0 -4px 20px ${colors.shadow}`,
        position: "sticky",
        bottom: 0,
      }}
    >
      {items.map((item) => (
        <div key={item.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, position: "relative" }}>
          <span style={{ fontSize: 22 }}>{item.icon}</span>
          <span style={{ fontSize: 10, fontWeight: 600, color: item.active ? colors.gold : colors.textLight }}>
            {item.label}
          </span>
          {item.active && (
            <div style={{ position: "absolute", bottom: -8, width: 4, height: 4, borderRadius: "50%", background: colors.gold }} />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Главный экран ─────────────────────────────────────────────────────────────

export default function CRMMainScreen() {
  return (
    <div
      style={{
        maxWidth: 390,
        margin: "0 auto",
        minHeight: "100vh",
        background: colors.cream,
        fontFamily: "'Inter', -apple-system, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 1. Верхний блок дня */}
      <DayHeader />

      {/* 2. Просрочка — жёстко и сразу */}
      <OverdueBlock />

      {/* 3. Сделай сейчас */}
      <SectionTitle title="Сделай сейчас" count={3} />
      <div style={{ padding: "0 16px" }}>
        <DoItNowCard
          initials="МС"
          name="Марина Соколова"
          context="Думает 14 дней. Заинтересована, ждёт твоего слова."
          daysSilent={14}
          gradient={[colors.goldLight, colors.gold]}
          isTop
        />
        <DoItNowCard
          initials="НП"
          name="Нина Петрова"
          context="Просила перезвонить после Пасхи. Горячий момент."
          daysSilent={12}
          gradient={["#E8A87C", "#C96B3A"]}
        />
        <DoItNowCard
          initials="АС"
          name="Алла Смирнова"
          context="Ждёт ответ по продукту — написала 7 дней назад."
          daysSilent={7}
          gradient={["#7CB9E8", "#3A80C9"]}
        />
      </div>

      {/* 4. AI-подсказка */}
      <AIHint />

      {/* 5. Follow-up в фокусе — горизонтальный скролл */}
      <SectionTitle title="Follow-up в фокусе" count={5} action="Все →" />
      <div
        style={{
          display: "flex",
          gap: 10,
          overflowX: "auto",
          padding: "0 16px 4px",
          scrollbarWidth: "none",
        }}
      >
        <FollowUpFocusCard
          initials="МП"
          name="Марина П."
          action="Отправить каталог после первой встречи"
          tag="Сегодня"
          tagColor={colors.goldDark}
          gradient={[colors.goldLight, colors.gold]}
        />
        <FollowUpFocusCard
          initials="ДВ"
          name="Дмитрий В."
          action="Уточнить решение — думает 2 недели"
          tag="Срочно"
          tagColor={colors.urgent}
          gradient={["#A8D8A8", "#5A9A5A"]}
        />
        <FollowUpFocusCard
          initials="ОК"
          name="Ольга К."
          action="Вернуться после отпуска"
          tag="Позже"
          tagColor={colors.warmBrownLight}
          gradient={["#D8B4A8", "#C08070"]}
        />
      </div>

      {/* Spacer */}
      <div style={{ flex: 1, minHeight: 16 }} />

      {/* 6. Главная CTA */}
      <div style={{ padding: "8px 16px 12px" }}>
        <button
          style={{
            width: "100%",
            background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
            color: colors.white,
            fontSize: 15,
            fontWeight: 700,
            padding: "16px",
            borderRadius: 18,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            boxShadow: `0 6px 24px ${colors.shadowGold}`,
          }}
        >
          + Добавить действие
        </button>
      </div>

      {/* 7. Нижняя навигация */}
      <BottomNav />
    </div>
  );
}
