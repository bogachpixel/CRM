import { useState } from "react";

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
  success: "#3A8A5A",
  successBg: "#F0FAF4",
  white: "#FFFFFF",
  border: "#E8DDD0",
  shadow: "rgba(107,78,42,0.08)",
};

const STATUS_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  urgent: { bg: colors.urgentBg, text: colors.urgent, border: colors.urgent + "30" },
  today: { bg: "#FFF8EC", text: colors.goldDark, border: colors.gold + "40" },
  planned: { bg: colors.beige, text: colors.warmBrownLight, border: colors.border },
  done: { bg: colors.successBg, text: colors.success, border: colors.success + "30" },
};

function ContactCard({
  initials,
  name,
  lastTouch,
  nextAction,
  status,
  daysSince,
  gradientStart,
  gradientEnd,
}: {
  initials: string;
  name: string;
  lastTouch: string;
  nextAction: string;
  status: "urgent" | "today" | "planned" | "done";
  daysSince: number;
  gradientStart: string;
  gradientEnd: string;
}) {
  const sc = STATUS_COLORS[status];
  const statusLabels = {
    urgent: "Срочно",
    today: "Сегодня",
    planned: "Позже",
    done: "Выполнено",
  };

  return (
    <div
      style={{
        background: colors.white,
        borderRadius: 18,
        padding: "16px",
        marginBottom: 10,
        border: `1px solid ${colors.border}`,
        boxShadow: `0 2px 12px ${colors.shadow}`,
      }}
    >
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 15,
            background: `linear-gradient(145deg, ${gradientStart}C0, ${gradientEnd}F0)`,
            border: "1.5px solid rgba(255,255,255,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 700,
            color: colors.white,
            flexShrink: 0,
            position: "relative",
            overflow: "hidden",
            boxShadow: `0 5px 16px ${gradientEnd}50, inset 0 1.5px 0 rgba(255,255,255,0.65), inset 2px 2px 6px rgba(255,255,255,0.28)`,
          }}
        >
          <div style={{
            position: "absolute", top: 1, left: 2,
            width: "60%", height: "46%",
            background: "linear-gradient(150deg, rgba(255,255,255,0.52), rgba(255,255,255,0.06))",
            borderRadius: "50%", pointerEvents: "none",
          }} />
          {initials}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: colors.text }}>
              {name}
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                padding: "4px 10px",
                borderRadius: 12,
                background: sc.bg,
                color: sc.text,
                border: `1px solid ${sc.border}`,
              }}
            >
              {statusLabels[status]}
            </span>
          </div>
          <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 8 }}>
            Последний контакт: {lastTouch} ({daysSince} дн назад)
          </div>
          <div
            style={{
              fontSize: 13,
              color: colors.text,
              background: colors.cream,
              padding: "8px 10px",
              borderRadius: 10,
              marginBottom: 10,
            }}
          >
            {nextAction}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              style={{
                flex: 1,
                background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
                color: colors.white,
                border: "none",
                borderRadius: 12,
                padding: "8px",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ↩ Написать
            </button>
            <button
              style={{
                padding: "8px 14px",
                background: colors.beige,
                color: colors.textMuted,
                border: "none",
                borderRadius: 12,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Отложить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CRMFollowUp() {
  const [tab, setTab] = useState("all");

  const tabs = [
    { id: "all", label: "Все" },
    { id: "urgent", label: "Срочно" },
    { id: "today", label: "Сегодня" },
    { id: "planned", label: "Позже" },
  ];

  const contacts = [
    {
      initials: "НП",
      name: "Нина Петрова",
      lastTouch: "18 марта",
      nextAction: "Презентация продукта — договорились обсудить после Пасхи",
      status: "urgent" as const,
      daysSince: 14,
      gradientStart: "#E8A87C",
      gradientEnd: "#C96B3A",
    },
    {
      initials: "АС",
      name: "Алла Смирнова ✨",
      lastTouch: "25 марта",
      nextAction: "Ждёт от тебя ответ по продукту — горячая заявка!",
      status: "today" as const,
      daysSince: 7,
      gradientStart: "#7CB9E8",
      gradientEnd: "#3A80C9",
    },
    {
      initials: "МП",
      name: "Марина Пастухова",
      lastTouch: "29 марта",
      nextAction: "Первый контакт принят — следующий шаг: отправить каталог",
      status: "planned" as const,
      daysSince: 3,
      gradientStart: colors.goldLight,
      gradientEnd: colors.gold,
    },
    {
      initials: "ДВ",
      name: "Дмитрий Волков",
      lastTouch: "20 марта",
      nextAction: "Созвониться и уточнить решение. Думает уже 2 недели.",
      status: "urgent" as const,
      daysSince: 12,
      gradientStart: "#A8D8A8",
      gradientEnd: "#5A9A5A",
    },
  ];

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
      {/* Header */}
      <div
        style={{
          background: colors.white,
          padding: "52px 20px 0",
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div style={{ marginBottom: 16 }}>
          <h1
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: colors.text,
              fontFamily: "Georgia, serif",
              marginBottom: 4,
            }}
          >
            Follow-up
          </h1>
          <p style={{ fontSize: 13, color: colors.textMuted }}>
            Поддерживай отношения с каждым контактом
          </p>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: 16,
            marginBottom: 16,
            paddingBottom: 16,
            borderBottom: `1px solid ${colors.border}`,
          }}
        >
          {[
            { value: "4", label: "Follow-up сегодня", color: colors.gold },
            { value: "2", label: "Просрочено", color: colors.urgent },
          ].map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 22, fontWeight: 700, color: s.color }}>
                {s.value}
              </span>
              <span style={{ fontSize: 12, color: colors.textMuted }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: "8px 16px",
                borderRadius: "12px 12px 0 0",
                border: "none",
                background: tab === t.id ? colors.cream : "transparent",
                color: tab === t.id ? colors.gold : colors.textMuted,
                fontSize: 13,
                fontWeight: tab === t.id ? 700 : 500,
                cursor: "pointer",
                borderBottom: tab === t.id ? `2px solid ${colors.gold}` : "2px solid transparent",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "16px", flex: 1 }}>
        {contacts.map((c, i) => (
          <ContactCard key={i} {...c} />
        ))}
      </div>

      {/* Bottom CTA */}
      <div
        style={{
          padding: "12px 16px 28px",
          background: colors.white,
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <button
          style={{
            width: "100%",
            background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
            color: colors.white,
            fontSize: 15,
            fontWeight: 700,
            padding: "15px",
            borderRadius: 16,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            boxShadow: `0 4px 20px ${colors.gold}50`,
          }}
        >
          + Новый follow-up
        </button>
      </div>
    </div>
  );
}
