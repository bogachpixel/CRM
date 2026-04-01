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
  urgentBg: "#FDF0EF",
  success: "#3A8A5A",
  successBg: "#F0FAF4",
  white: "#FFFFFF",
  border: "#E8DDD0",
  shadow: "rgba(107,78,42,0.08)",
};

function ReminderCard({
  icon,
  title,
  person,
  time,
  date,
  status,
  onDone,
}: {
  icon: string;
  title: string;
  person?: string;
  time: string;
  date: string;
  status: "overdue" | "today" | "upcoming";
  onDone?: () => void;
}) {
  const statusConfig = {
    overdue: { label: "Просрочено", bg: colors.urgentBg, color: colors.urgent, border: colors.urgent + "30" },
    today: { label: "Сегодня", bg: "#FFF8EC", color: colors.goldDark, border: colors.gold + "40" },
    upcoming: { label: "Запланировано", bg: colors.beige, color: colors.warmBrownLight, border: colors.border },
  };
  const sc = statusConfig[status];

  return (
    <div
      style={{
        background: colors.white,
        borderRadius: 18,
        padding: "16px",
        marginBottom: 10,
        border: `1px solid ${status === "overdue" ? colors.urgent + "30" : colors.border}`,
        boxShadow: `0 2px 12px ${colors.shadow}`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {status === "overdue" && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 4,
            background: colors.urgent,
            borderRadius: "18px 0 0 18px",
          }}
        />
      )}
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            background: status === "overdue" ? colors.urgentBg : colors.beige,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: colors.text, flex: 1, paddingRight: 8 }}>
              {title}
            </div>
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                padding: "3px 8px",
                borderRadius: 10,
                background: sc.bg,
                color: sc.color,
                border: `1px solid ${sc.border}`,
                whiteSpace: "nowrap",
              }}
            >
              {sc.label}
            </span>
          </div>
          {person && (
            <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 6 }}>
              👤 {person}
            </div>
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <span style={{ fontSize: 12, color: colors.textLight }}>📅 {date}</span>
            <span style={{ fontSize: 12, color: colors.textLight }}>•</span>
            <span style={{ fontSize: 12, color: status === "overdue" ? colors.urgent : colors.textLight, fontWeight: status === "overdue" ? 600 : 400 }}>
              🕐 {time}
            </span>
          </div>
          <button
            style={{
              background: status === "overdue"
                ? `linear-gradient(135deg, ${colors.urgent}, #B03030)`
                : `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
              color: colors.white,
              border: "none",
              borderRadius: 12,
              padding: "8px 18px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Выполнить
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 10,
        marginTop: 16,
      }}
    >
      <div
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: colors.gold,
        }}
      />
      <span style={{ fontSize: 13, fontWeight: 700, color: colors.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
        {title}
      </span>
    </div>
  );
}

export default function CRMReminders() {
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
          padding: "52px 20px 20px",
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <h1
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: colors.text,
            fontFamily: "Georgia, serif",
            marginBottom: 4,
          }}
        >
          Напоминания
        </h1>
        <p style={{ fontSize: 13, color: colors.textMuted }}>
          Управляй своими касаниями вовремя
        </p>

        {/* Summary row */}
        <div
          style={{
            display: "flex",
            gap: 10,
            marginTop: 16,
          }}
        >
          {[
            { val: "2", label: "Просрочено", color: colors.urgent, bg: colors.urgentBg },
            { val: "3", label: "Сегодня", color: colors.goldDark, bg: "#FFF8EC" },
            { val: "4", label: "Далее", color: colors.warmBrownLight, bg: colors.beige },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                flex: 1,
                background: s.bg,
                borderRadius: 12,
                padding: "10px 8px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: 10, color: s.color + "BB", fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "8px 16px", flex: 1 }}>
        <SectionHeader title="Просрочено" />
        <ReminderCard
          icon="📱"
          title="Позвонить Нине по презентации"
          person="Нина Петрова"
          time="10:00"
          date="28 марта"
          status="overdue"
        />
        <ReminderCard
          icon="💬"
          title="Отправить материалы по бизнесу"
          person="Алла Смирнова"
          time="14:00"
          date="30 марта"
          status="overdue"
        />

        <SectionHeader title="Сегодня" />
        <ReminderCard
          icon="↩️"
          title="Follow-up с Мариной"
          person="Марина Соколова"
          time="12:00"
          date="1 апреля"
          status="today"
        />
        <ReminderCard
          icon="🔔"
          title="Напомнить Дмитрию о встрече"
          person="Дмитрий Волков"
          time="15:30"
          date="1 апреля"
          status="today"
        />
        <ReminderCard
          icon="📋"
          title="Вернуться к Борису А. по итогу"
          person="Борис Антонов"
          time="18:00"
          date="1 апреля"
          status="today"
        />

        <SectionHeader title="На этой неделе" />
        <ReminderCard
          icon="📞"
          title="Планёрка с командой лидеров"
          time="11:00"
          date="3 апреля"
          status="upcoming"
        />
        <ReminderCard
          icon="📝"
          title="Написать новому контакту из Инстаграм"
          person="Светлана К."
          time="10:00"
          date="4 апреля"
          status="upcoming"
        />

        {/* Add reminder */}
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
            marginTop: 12,
            marginBottom: 24,
          }}
        >
          + Добавить напоминание
        </button>
      </div>
    </div>
  );
}
