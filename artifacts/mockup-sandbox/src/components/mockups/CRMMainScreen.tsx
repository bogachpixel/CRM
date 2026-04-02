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
      {/* Hero: Паук + паутина — символ сетевика */}
      <svg
        style={{ position: "absolute", top: -6, right: -18, width: 256, height: 216, pointerEvents: "none", opacity: 0.68 }}
        viewBox="0 0 248 210"
        fill="none"
      >
        <defs>
          <radialGradient id="webGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8C97A" stopOpacity="0.25" />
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
          <filter id="webGlowFilter">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* ── Фоновое свечение паутины ── */}
        <ellipse cx="168" cy="102" rx="72" ry="72" fill="url(#webGlow)" />

        {/* ── 8 лучей паутины ── */}
        <g stroke="#A07830" strokeLinecap="round" opacity="0.62">
          <line x1="168" y1="102" x2="236" y2="102" strokeWidth="0.9" />
          <line x1="168" y1="102" x2="219" y2="150" strokeWidth="0.85" />
          <line x1="168" y1="102" x2="168" y2="170" strokeWidth="0.85" />
          <line x1="168" y1="102" x2="117" y2="150" strokeWidth="0.85" />
          <line x1="168" y1="102" x2="100" y2="102" strokeWidth="0.9" />
          <line x1="168" y1="102" x2="117" y2="54" strokeWidth="0.85" />
          <line x1="168" y1="102" x2="168" y2="34" strokeWidth="0.9" />
          <line x1="168" y1="102" x2="219" y2="54" strokeWidth="0.85" />
        </g>

        {/* ── Кольцо 1 (r≈14) ── */}
        <polygon
          points="182,102 178,112 168,116 158,112 154,102 158,92 168,88 178,92"
          stroke="#C9A84C" strokeWidth="1.0" fill="none" opacity="0.72"
        />
        {/* ── Кольцо 2 (r≈27) ── */}
        <polygon
          points="195,102 187,121 168,129 149,121 141,102 149,83 168,75 187,83"
          stroke="#C9A84C" strokeWidth="0.9" fill="none" opacity="0.62"
        />
        {/* ── Кольцо 3 (r≈41) ── */}
        <polygon
          points="209,102 197,131 168,143 139,131 127,102 139,73 168,61 197,73"
          stroke="#C9A84C" strokeWidth="0.8" fill="none" opacity="0.50"
        />
        {/* ── Кольцо 4 (r≈55) ── */}
        <polygon
          points="223,102 207,141 168,157 129,141 113,102 129,63 168,47 207,63"
          stroke="#C9A84C" strokeWidth="0.7" fill="none" opacity="0.38"
        />
        {/* ── Кольцо 5 — внешнее (r≈68) ── */}
        <polygon
          points="236,102 219,150 168,170 117,150 100,102 117,54 168,34 219,54"
          stroke="#C9A84C" strokeWidth="0.6" fill="none" opacity="0.26"
        />

        {/* ── Узлы на пересечениях (jewel dots) ── */}
        <g fill="#C9A84C">
          {/* Кольцо 1 */}
          <circle cx="182" cy="102" r="1.8" opacity="0.75" />
          <circle cx="178" cy="112" r="1.5" opacity="0.65" />
          <circle cx="168" cy="116" r="1.5" opacity="0.65" />
          <circle cx="158" cy="112" r="1.5" opacity="0.65" />
          <circle cx="154" cy="102" r="1.8" opacity="0.75" />
          <circle cx="158" cy="92" r="1.5" opacity="0.65" />
          <circle cx="168" cy="88" r="1.5" opacity="0.65" />
          <circle cx="178" cy="92" r="1.5" opacity="0.65" />
          {/* Кольцо 2 */}
          <circle cx="195" cy="102" r="1.5" opacity="0.55" />
          <circle cx="187" cy="121" r="1.4" opacity="0.50" />
          <circle cx="168" cy="129" r="1.4" opacity="0.50" />
          <circle cx="149" cy="121" r="1.4" opacity="0.50" />
          <circle cx="141" cy="102" r="1.5" opacity="0.55" />
          <circle cx="149" cy="83" r="1.4" opacity="0.50" />
          <circle cx="168" cy="75" r="1.4" opacity="0.50" />
          <circle cx="187" cy="83" r="1.4" opacity="0.50" />
          {/* Кольцо 3 */}
          <circle cx="209" cy="102" r="1.3" opacity="0.40" />
          <circle cx="197" cy="131" r="1.2" opacity="0.38" />
          <circle cx="168" cy="143" r="1.2" opacity="0.38" />
          <circle cx="139" cy="131" r="1.2" opacity="0.38" />
          <circle cx="127" cy="102" r="1.3" opacity="0.40" />
          <circle cx="139" cy="73" r="1.2" opacity="0.38" />
          <circle cx="168" cy="61" r="1.2" opacity="0.38" />
          <circle cx="197" cy="73" r="1.2" opacity="0.38" />
        </g>

        {/* ── Нить шёлка сверху (паук спускается) ── */}
        <line x1="168" y1="34" x2="168" y2="88" stroke="#A07830" strokeWidth="0.7" opacity="0.55" strokeDasharray="2 3" />

        {/* ── Паук ── */}
        <g filter="url(#spiderShadow)">
          {/* Лапки — левая сторона (4 штуки) */}
          <g stroke="#5A3A10" strokeWidth="1.3" strokeLinecap="round" opacity="0.85">
            <path d="M 160 96 Q 146 82 130 76" />
            <path d="M 159 100 Q 144 97 128 98" />
            <path d="M 159 106 Q 144 114 130 122" />
            <path d="M 160 110 Q 147 122 138 136" />
          </g>
          {/* Лапки — правая сторона (4 штуки) */}
          <g stroke="#5A3A10" strokeWidth="1.3" strokeLinecap="round" opacity="0.85">
            <path d="M 176 96 Q 190 82 206 76" />
            <path d="M 177 100 Q 192 97 208 98" />
            <path d="M 177 106 Q 192 114 206 122" />
            <path d="M 176 110 Q 189 122 198 136" />
          </g>

          {/* Брюшко (abdomen) — крупный овал внизу */}
          <ellipse cx="168" cy="116" rx="13" ry="17" fill="url(#abdomenGrad)" />
          {/* Узор на брюшке — золотой акцент */}
          <ellipse cx="168" cy="111" rx="5" ry="4" fill="#C9A84C" opacity="0.28" />
          <ellipse cx="168" cy="119" rx="4" ry="3.5" fill="#C9A84C" opacity="0.18" />
          {/* Блик на брюшке */}
          <ellipse cx="164" cy="109" rx="3.5" ry="2.5" fill="rgba(255,255,255,0.18)" />

          {/* Перетяжка (талия паука) */}
          <ellipse cx="168" cy="101" rx="3.8" ry="2.8" fill="url(#spiderBodyGrad)" />

          {/* Головогрудь (cephalothorax) */}
          <ellipse cx="168" cy="93" rx="10.5" ry="11" fill="url(#spiderBodyGrad)" />
          {/* Блик на головогруди */}
          <ellipse cx="164" cy="89" rx="3.5" ry="2.8" fill="rgba(255,255,255,0.20)" />

          {/* Глаза — 4 пары (8 глаз) типичных для паука */}
          <g fill="#E8C97A" opacity="0.90">
            <circle cx="163" cy="87" r="2.0" />
            <circle cx="169" cy="86" r="2.0" />
            <circle cx="175" cy="87" r="1.5" />
            <circle cx="161" cy="89" r="1.2" />
          </g>
          {/* Блики глаз */}
          <g fill="rgba(255,255,255,0.75)">
            <circle cx="162.5" cy="86.4" r="0.7" />
            <circle cx="168.5" cy="85.4" r="0.7" />
          </g>

          {/* Центральная точка паутины / тело */}
          <circle cx="168" cy="102" r="3" fill="#C9A84C" opacity="0.6" />
        </g>

        {/* ── Капли росы на паутине (premium touch) ── */}
        <g opacity="0.75">
          <circle cx="187" cy="83" r="2.2" fill="#E8C97A" opacity="0.55" />
          <circle cx="186.5" cy="82.5" r="0.9" fill="rgba(255,255,255,0.80)" />
          <circle cx="149" cy="121" r="1.8" fill="#E8C97A" opacity="0.45" />
          <circle cx="148.5" cy="120.5" r="0.7" fill="rgba(255,255,255,0.75)" />
          <circle cx="207" cy="141" r="1.6" fill="#E8C97A" opacity="0.38" />
          <circle cx="206.5" cy="140.5" r="0.6" fill="rgba(255,255,255,0.70)" />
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
