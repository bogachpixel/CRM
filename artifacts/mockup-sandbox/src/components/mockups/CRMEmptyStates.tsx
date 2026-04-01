const colors = {
  cream: "#FBF8F3",
  beige: "#F5EFE6",
  beigeDeep: "#EDE3D5",
  gold: "#C9A84C",
  goldLight: "#E8C97A",
  goldDark: "#A07830",
  warmBrownLight: "#9B7A52",
  text: "#2C2015",
  textMuted: "#8C7355",
  textLight: "#B09A7A",
  urgent: "#D4453A",
  success: "#3A8A5A",
  successBg: "#F0FAF4",
  white: "#FFFFFF",
  border: "#E8DDD0",
  shadow: "rgba(107,78,42,0.08)",
};

function EmptyStateCard({
  title,
  illustration,
  heading,
  subheading,
  ctaLabel,
  type,
}: {
  title: string;
  illustration: React.ReactNode;
  heading: string;
  subheading: string;
  ctaLabel: string;
  type?: "success";
}) {
  return (
    <div
      style={{
        background: colors.white,
        border: `1px solid ${colors.border}`,
        borderRadius: 24,
        padding: "32px 24px",
        marginBottom: 16,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        boxShadow: `0 2px 16px ${colors.shadow}`,
      }}
    >
      <div style={{ fontSize: 11, fontWeight: 600, color: colors.textLight, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>
        {title}
      </div>

      {/* Illustration */}
      <div style={{ marginBottom: 20, position: "relative" }}>
        {illustration}
      </div>

      <div
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: colors.text,
          marginBottom: 8,
          fontFamily: "Georgia, serif",
        }}
      >
        {heading}
      </div>
      <div style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.6, marginBottom: 20 }}>
        {subheading}
      </div>

      <button
        style={{
          background: type === "success"
            ? `linear-gradient(135deg, ${colors.success}, #2A6A40)`
            : `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
          color: colors.white,
          border: "none",
          borderRadius: 14,
          padding: "13px 28px",
          fontSize: 14,
          fontWeight: 700,
          cursor: "pointer",
          boxShadow: type === "success"
            ? `0 4px 16px ${colors.success}40`
            : `0 4px 16px ${colors.gold}40`,
        }}
      >
        {ctaLabel}
      </button>
    </div>
  );
}

function BookIllustration() {
  return (
    <svg width="120" height="90" viewBox="0 0 120 90" fill="none">
      <ellipse cx="60" cy="82" rx="48" ry="6" fill={colors.beigeDeep} />
      <path d="M12 22 Q60 8 108 22 L108 78 Q60 64 12 78 Z" fill={colors.beige} />
      <path d="M12 22 Q60 36 108 22" stroke={colors.border} strokeWidth="1.5" fill="none" />
      <path d="M60 16 L60 78" stroke={colors.goldLight} strokeWidth="1.5" />
      {[40, 50, 60, 70].map((y) => (
        <line key={y} x1="18" y1={y} x2="55" y2={y - 2} stroke={colors.border} strokeWidth="1" />
      ))}
      {[40, 50, 60, 70].map((y) => (
        <line key={y + "r"} x1="65" y1={y - 2} x2="102" y2={y} stroke={colors.border} strokeWidth="1" />
      ))}
      <circle cx="92" cy="26" r="14" fill={colors.beige} stroke={colors.goldLight} strokeWidth="1.5" />
      <text x="92" y="31" textAnchor="middle" fontSize="16" fill={colors.textMuted}>📋</text>
    </svg>
  );
}

function CheckIllustration() {
  return (
    <svg width="120" height="90" viewBox="0 0 120 90" fill="none">
      <ellipse cx="60" cy="82" rx="40" ry="5" fill={colors.successBg} />
      <circle cx="60" cy="42" r="30" fill={colors.successBg} />
      <circle cx="60" cy="42" r="30" stroke={colors.success + "40"} strokeWidth="2" />
      <path d="M44 42 L56 54 L76 30" stroke={colors.success} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="90" cy="22" r="8" fill={colors.goldLight + "60"} />
      <circle cx="30" cy="28" r="5" fill={colors.goldLight + "60"} />
      <circle cx="95" cy="58" r="4" fill={colors.goldLight + "40"} />
    </svg>
  );
}

function BellIllustration() {
  return (
    <svg width="120" height="90" viewBox="0 0 120 90" fill="none">
      <ellipse cx="60" cy="82" rx="42" ry="5" fill={colors.beigeDeep} />
      <path d="M35 56 Q35 30 60 28 Q85 30 85 56 L88 62 H32 Z" fill={colors.beige} stroke={colors.border} strokeWidth="1.5" />
      <rect x="55" y="62" width="10" height="6" rx="3" fill={colors.goldMuted} />
      <circle cx="60" cy="25" r="5" fill={colors.beige} stroke={colors.border} strokeWidth="1.5" />
      <circle cx="90" cy="28" r="10" fill={colors.gold} />
      <text x="90" y="33" textAnchor="middle" fontSize="12" fontWeight="bold" fill={colors.white}>✓</text>
    </svg>
  );
}

const goldMuted = "#D4B87A";

function StarIllustration() {
  return (
    <svg width="120" height="90" viewBox="0 0 120 90" fill="none">
      <ellipse cx="60" cy="82" rx="42" ry="5" fill={colors.beigeDeep} />
      <polygon
        points="60,15 67,40 94,40 72,56 80,82 60,66 40,82 48,56 26,40 53,40"
        fill={colors.goldLight}
        stroke={colors.gold}
        strokeWidth="1.5"
      />
      <circle cx="60" cy="45" r="12" fill={colors.gold} opacity="0.8" />
      <text x="60" y="51" textAnchor="middle" fontSize="14" fill={colors.white}>🏆</text>
    </svg>
  );
}

export default function CRMEmptyStates() {
  return (
    <div
      style={{
        maxWidth: 390,
        margin: "0 auto",
        minHeight: "100vh",
        background: colors.cream,
        fontFamily: "'Inter', -apple-system, sans-serif",
        padding: "52px 16px 32px",
      }}
    >
      <div style={{ marginBottom: 24, textAlign: "center" }}>
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: colors.text,
            fontFamily: "Georgia, serif",
            marginBottom: 6,
          }}
        >
          Empty States
        </h1>
        <p style={{ fontSize: 13, color: colors.textMuted }}>
          Состояния пустых экранов CRM
        </p>
      </div>

      <EmptyStateCard
        title="НЕТ ЗАДАЧ"
        illustration={<BookIllustration />}
        heading="Задач на сегодня нет"
        subheading="Добавь первую задачу — и твой рабочий день начнёт выстраиваться в систему."
        ctaLabel="+ Добавить задачу"
      />

      <EmptyStateCard
        title="НЕТ FOLLOW-UP"
        illustration={<BellIllustration />}
        heading="Список follow-up пуст"
        subheading="Добавь контакты, которым нужно вернуться. Система напомнит в нужный момент."
        ctaLabel="+ Добавить follow-up"
      />

      <EmptyStateCard
        title="НЕТ НАПОМИНАНИЙ"
        illustration={<BellIllustration />}
        heading="Напоминаний нет"
        subheading="Создай напоминание, чтобы не забыть ни об одном контакте в нужный момент."
        ctaLabel="+ Добавить напоминание"
      />

      <EmptyStateCard
        type="success"
        title="ВСЁ ВЫПОЛНЕНО"
        illustration={<CheckIllustration />}
        heading="Отличный день!"
        subheading="Ты выполнил все задачи на сегодня. Твои контакты под контролем — молодец!"
        ctaLabel="Посмотреть завтра"
      />
    </div>
  );
}
