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
      {/* Фоновая иллюстрация — книга + силуэты */}
      <svg
        style={{ position: "absolute", top: 0, right: -8, opacity: 0.14, width: 200, height: 180 }}
        viewBox="0 0 200 180"
        fill="none"
      >
        {/* Открытая книга */}
        <ellipse cx="100" cy="145" rx="75" ry="8" fill={colors.goldDark} />
        <path d="M28 55 Q100 38 172 55 L172 138 Q100 122 28 138 Z" fill={colors.gold} opacity="0.55" />
        <path d="M28 55 Q100 72 172 55" stroke={colors.goldDark} strokeWidth="1.5" fill="none" />
        <path d="M100 50 L100 138" stroke={colors.goldDark} strokeWidth="1.2" />
        {[82,96,110,124].map((y) => (
          <line key={y} x1="38" y1={y} x2="94" y2={y-1} stroke={colors.goldDark} strokeWidth="0.8" opacity="0.4" />
        ))}
        {[82,96,110,124].map((y) => (
          <line key={y+"r"} x1="106" y1={y-1} x2="162" y2={y} stroke={colors.goldDark} strokeWidth="0.8" opacity="0.4" />
        ))}
        {/* Ручка */}
        <g transform="rotate(-28 175 38)">
          <rect x="170" y="18" width="5" height="34" rx="2" fill={colors.gold} />
          <polygon points="170,52 175,52 172.5,64" fill={colors.goldDark} />
          <rect x="169" y="16" width="7" height="5" rx="1" fill={colors.warmBrown} opacity="0.8" />
        </g>
        {/* Деловые силуэты */}
        <g opacity="0.3">
          <circle cx="152" cy="26" r="7" fill={colors.warmBrown} />
          <path d="M142 50 Q152 40 162 50 L164 72 H140 Z" fill={colors.warmBrown} />
          <circle cx="173" cy="22" r="6" fill={colors.goldDark} />
          <path d="M164 44 Q173 35 182 44 L184 65 H162 Z" fill={colors.goldDark} />
          <circle cx="130" cy="30" r="6" fill={colors.warmBrownLight} />
          <path d="M120 53 Q130 44 140 53 L142 72 H118 Z" fill={colors.warmBrownLight} />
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
      {/* Avatar */}
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: 16,
          background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 17,
          fontWeight: 700,
          color: colors.white,
          flexShrink: 0,
          boxShadow: `0 3px 10px ${gradient[1]}50`,
        }}
      >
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
            background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
            color: colors.white,
            border: "none",
            borderRadius: 12,
            padding: "8px 16px",
            fontSize: 12,
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: `0 3px 10px ${colors.shadowGold}`,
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
            background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 700,
            color: colors.white,
            flexShrink: 0,
          }}
        >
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
          background: colors.beige,
          color: colors.goldDark,
          border: `1px solid ${colors.border}`,
          borderRadius: 10,
          padding: "7px",
          fontSize: 11,
          fontWeight: 700,
          cursor: "pointer",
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
