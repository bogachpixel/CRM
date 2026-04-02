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
      {/* Hero: Паутина на весь экран + паук */}
      <svg
        style={{ position: "absolute", top: 0, left: 0, right: 0, width: "100%", height: 220, pointerEvents: "none", opacity: 0.68 }}
        viewBox="0 0 390 220"
        fill="none"
      >
        <defs>
          <radialGradient id="webGlow" cx="76%" cy="48%" r="60%">
            <stop offset="0%" stopColor="#E8C97A" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#A07830" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="spiderBodyGrad" cx="38%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#9B7A40" />
            <stop offset="50%" stopColor="#6B4E2A" />
            <stop offset="100%" stopColor="#3A2408" />
          </radialGradient>
          <radialGradient id="abdomenGrad" cx="40%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#8B6230" />
            <stop offset="60%" stopColor="#5A3A10" />
            <stop offset="100%" stopColor="#2C1A04" />
          </radialGradient>
          <filter id="spiderShadow">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#6B4E2A" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Фоновое свечение */}
        <ellipse cx="295" cy="105" rx="100" ry="100" fill="url(#webGlow)" />

        {/* 8 лучей — от центра (295,105) до краёв, SVG клипирует */}
        <g stroke="#A07830" strokeLinecap="round" opacity="0.52">
          <line x1="295" y1="105" x2="295" y2="-135" strokeWidth="0.85" />
          <line x1="295" y1="105" x2="465" y2="-65" strokeWidth="0.80" />
          <line x1="295" y1="105" x2="535" y2="105" strokeWidth="0.85" />
          <line x1="295" y1="105" x2="465" y2="275" strokeWidth="0.80" />
          <line x1="295" y1="105" x2="295" y2="345" strokeWidth="0.85" />
          <line x1="295" y1="105" x2="125" y2="275" strokeWidth="0.90" />
          <line x1="295" y1="105" x2="55"  y2="105" strokeWidth="1.05" />
          <line x1="295" y1="105" x2="125" y2="-65" strokeWidth="0.90" />
        </g>

        {/* Кольцо 1 r=30 */}
        <polygon points="295,75 316,84 325,105 316,126 295,135 274,126 265,105 274,84"
          stroke="#C9A84C" strokeWidth="1.10" fill="none" opacity="0.82" />
        {/* Кольцо 2 r=65 */}
        <polygon points="295,40 341,59 360,105 341,151 295,170 249,151 230,105 249,59"
          stroke="#C9A84C" strokeWidth="0.95" fill="none" opacity="0.68" />
        {/* Кольцо 3 r=105 */}
        <polygon points="295,0 369,31 400,105 369,179 295,210 221,179 190,105 221,31"
          stroke="#C9A84C" strokeWidth="0.85" fill="none" opacity="0.54" />
        {/* Кольцо 4 r=155 */}
        <polygon points="295,-50 405,-5 450,105 405,215 295,260 185,215 140,105 185,-5"
          stroke="#C9A84C" strokeWidth="0.75" fill="none" opacity="0.40" />
        {/* Кольцо 5 r=200 */}
        <polygon points="295,-95 436,-36 495,105 436,246 295,305 154,246 95,105 154,-36"
          stroke="#C9A84C" strokeWidth="0.65" fill="none" opacity="0.28" />
        {/* Кольцо 6 r=240 — внешнее */}
        <polygon points="295,-135 465,-65 535,105 465,275 295,345 125,275 55,105 125,-65"
          stroke="#C9A84C" strokeWidth="0.55" fill="none" opacity="0.18" />

        {/* Узлы пересечений */}
        <g fill="#C9A84C">
          <circle cx="295" cy="75"  r="1.9" opacity="0.78" />
          <circle cx="316" cy="84"  r="1.6" opacity="0.70" />
          <circle cx="325" cy="105" r="1.9" opacity="0.78" />
          <circle cx="316" cy="126" r="1.6" opacity="0.70" />
          <circle cx="295" cy="135" r="1.9" opacity="0.78" />
          <circle cx="274" cy="126" r="1.6" opacity="0.70" />
          <circle cx="265" cy="105" r="1.9" opacity="0.78" />
          <circle cx="274" cy="84"  r="1.6" opacity="0.70" />

          <circle cx="295" cy="40"  r="1.5" opacity="0.62" />
          <circle cx="341" cy="59"  r="1.4" opacity="0.56" />
          <circle cx="360" cy="105" r="1.5" opacity="0.62" />
          <circle cx="341" cy="151" r="1.4" opacity="0.56" />
          <circle cx="295" cy="170" r="1.5" opacity="0.62" />
          <circle cx="249" cy="151" r="1.4" opacity="0.56" />
          <circle cx="230" cy="105" r="1.5" opacity="0.62" />
          <circle cx="249" cy="59"  r="1.4" opacity="0.56" />

          <circle cx="369" cy="31"  r="1.3" opacity="0.44" />
          <circle cx="369" cy="179" r="1.3" opacity="0.44" />
          <circle cx="295" cy="210" r="1.3" opacity="0.44" />
          <circle cx="221" cy="179" r="1.3" opacity="0.44" />
          <circle cx="190" cy="105" r="1.3" opacity="0.44" />
          <circle cx="221" cy="31"  r="1.3" opacity="0.44" />

          <circle cx="140" cy="105" r="1.2" opacity="0.34" />
          <circle cx="185" cy="215" r="1.1" opacity="0.28" />
          <circle cx="95"  cy="105" r="1.2" opacity="0.26" />
          <circle cx="55"  cy="105" r="1.5" opacity="0.20" />
        </g>

        {/* Нить шёлка — паук спускается */}
        <line x1="295" y1="0" x2="295" y2="93"
          stroke="#A07830" strokeWidth="0.7" opacity="0.52" strokeDasharray="2 3" />

        {/* ПАУК */}
        <g filter="url(#spiderShadow)">
          {/* Лапки левые */}
          <g stroke="#5A3A10" strokeWidth="1.3" strokeLinecap="round" opacity="0.90">
            <path d="M 287 99 Q 271 85 255 79" />
            <path d="M 286 103 Q 270 100 254 101" />
            <path d="M 286 109 Q 270 117 255 126" />
            <path d="M 287 113 Q 273 126 263 140" />
          </g>
          {/* Лапки правые */}
          <g stroke="#5A3A10" strokeWidth="1.3" strokeLinecap="round" opacity="0.90">
            <path d="M 303 99 Q 319 85 335 79" />
            <path d="M 304 103 Q 320 100 336 101" />
            <path d="M 304 109 Q 320 117 334 126" />
            <path d="M 303 113 Q 317 126 327 140" />
          </g>
          {/* Брюшко */}
          <ellipse cx="295" cy="118" rx="13" ry="17" fill="url(#abdomenGrad)" />
          <ellipse cx="295" cy="113" rx="5" ry="4" fill="#C9A84C" opacity="0.28" />
          <ellipse cx="291" cy="112" rx="3.5" ry="2.5" fill="rgba(255,255,255,0.18)" />
          {/* Перетяжка */}
          <ellipse cx="295" cy="103" rx="3.8" ry="2.8" fill="url(#spiderBodyGrad)" />
          {/* Головогрудь */}
          <ellipse cx="295" cy="95" rx="10.5" ry="11" fill="url(#spiderBodyGrad)" />
          <ellipse cx="291" cy="91" rx="3.5" ry="2.8" fill="rgba(255,255,255,0.20)" />
          {/* Глаза */}
          <g fill="#E8C97A" opacity="0.92">
            <circle cx="290" cy="89" r="2.0" />
            <circle cx="296" cy="88" r="2.0" />
            <circle cx="302" cy="89" r="1.5" />
          </g>
          <g fill="rgba(255,255,255,0.78)">
            <circle cx="289.5" cy="88.4" r="0.7" />
            <circle cx="295.5" cy="87.4" r="0.7" />
          </g>
          <circle cx="295" cy="105" r="3.2" fill="#C9A84C" opacity="0.68" />
        </g>

        {/* Капли росы */}
        <g>
          <circle cx="249" cy="59"  r="2.4" fill="#E8C97A" opacity="0.62" />
          <circle cx="248.5" cy="58.5" r="0.95" fill="rgba(255,255,255,0.88)" />
          <circle cx="190" cy="105" r="2.0" fill="#E8C97A" opacity="0.52" />
          <circle cx="189.5" cy="104.5" r="0.80" fill="rgba(255,255,255,0.80)" />
          <circle cx="221" cy="179" r="1.7" fill="#E8C97A" opacity="0.42" />
          <circle cx="220.5" cy="178.5" r="0.68" fill="rgba(255,255,255,0.72)" />
          <circle cx="140" cy="105" r="1.5" fill="#E8C97A" opacity="0.36" />
          <circle cx="139.5" cy="104.5" r="0.60" fill="rgba(255,255,255,0.66)" />
        </g>
      </svg>

      {/* Дата */}
      <div style={{ fontSize: 11, fontWeight: 600, color: colors.warmBrownLight, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>
        РАБОЧИЙ ДЕНЬ · 1 АПРЕЛЯ
      </div>

      {/* Заголовок — без прогресса */}
      <div style={{ marginBottom: 14 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: colors.text, lineHeight: 1.1, fontFamily: "Georgia, serif", margin: 0 }}>
          CRM сетевика
        </h1>
        <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 4 }}>
          Сегодня 7 действий · выполнено 1
        </div>
      </div>

      {/* 4 счётчика + прогресс-круг справа от «Готово» */}
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
          {[
            { val: "3", label: "В фокусе",   color: colors.gold,    bg: "rgba(201,168,76,0.12)" },
            { val: "2", label: "Просрочено", color: colors.urgent,  bg: colors.urgentBg },
            { val: "5", label: "Follow-up",  color: colors.goldDark, bg: "rgba(160,120,48,0.10)" },
            { val: "1", label: "Готово",     color: colors.success, bg: colors.successBg },
          ].map((c) => (
            <div
              key={c.label}
              style={{ background: c.bg, borderRadius: 12, padding: "8px 4px", textAlign: "center" }}
            >
              <div style={{ fontSize: 20, fontWeight: 700, color: c.color, lineHeight: 1 }}>{c.val}</div>
              <div style={{ fontSize: 9, color: c.color + "BB", fontWeight: 600, marginTop: 2, lineHeight: 1.2 }}>{c.label}</div>
            </div>
          ))}
        </div>

        {/* Прогресс-круг справа от Готово */}
        <div style={{ position: "relative", width: 46, height: 46, flexShrink: 0 }}>
          <svg width="46" height="46" viewBox="0 0 46 46">
            <circle cx="23" cy="23" r="19" fill="none" stroke={colors.beigeDeep} strokeWidth="4" />
            <circle
              cx="23" cy="23" r="19" fill="none"
              stroke={colors.gold} strokeWidth="4"
              strokeDasharray={`${2 * Math.PI * 19 * 0.14} ${2 * Math.PI * 19}`}
              strokeLinecap="round"
              transform="rotate(-90 23 23)"
            />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: colors.goldDark }}>14%</span>
          </div>
        </div>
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
