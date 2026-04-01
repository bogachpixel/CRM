const colors = {
  cream: "#FBF8F3",
  beige: "#F5EFE6",
  beigeDeep: "#EDE3D5",
  gold: "#C9A84C",
  goldLight: "#E8C97A",
  goldDark: "#A07830",
  goldMuted: "#D4B87A",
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

const STATUS_CONFIG: Record<string, { label: string; bg: string; color: string; dot: string }> = {
  warm: { label: "Тёплый", bg: "#FFF3E0", color: "#E65100", dot: "#FF8C00" },
  interested: { label: "Заинтересован", bg: colors.successBg, color: colors.success, dot: "#2E7D32" },
  partner: { label: "Партнёр", bg: "#E8F4FF", color: "#1565C0", dot: "#1976D2" },
  new: { label: "Новый", bg: colors.beige, color: colors.goldDark, dot: colors.gold },
  cold: { label: "Холодный", bg: "#F5F5F5", color: "#757575", dot: "#9E9E9E" },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.new;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: cfg.bg,
        color: cfg.color,
        fontSize: 12,
        fontWeight: 600,
        padding: "5px 12px",
        borderRadius: 20,
      }}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: cfg.dot,
          display: "inline-block",
        }}
      />
      {cfg.label}
    </span>
  );
}

function TouchHistoryItem({
  date,
  type,
  note,
  isLast,
}: {
  date: string;
  type: string;
  note: string;
  isLast?: boolean;
}) {
  const icons: Record<string, string> = {
    message: "💬",
    call: "📞",
    meeting: "🤝",
    followup: "↩️",
    note: "📝",
  };
  return (
    <div style={{ display: "flex", gap: 12, paddingBottom: isLast ? 0 : 16 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 12,
            background: colors.beige,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            flexShrink: 0,
          }}
        >
          {icons[type] || "📌"}
        </div>
        {!isLast && (
          <div
            style={{
              width: 1,
              flex: 1,
              background: colors.border,
              marginTop: 6,
              marginBottom: -6,
            }}
          />
        )}
      </div>
      <div style={{ flex: 1, paddingTop: 4 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: colors.textLight,
            marginBottom: 3,
            letterSpacing: "0.04em",
          }}
        >
          {date}
        </div>
        <div style={{ fontSize: 13, color: colors.text, lineHeight: 1.5 }}>{note}</div>
      </div>
    </div>
  );
}

function ActionButton({
  icon,
  label,
  primary,
}: {
  icon: string;
  label: string;
  primary?: boolean;
}) {
  return (
    <button
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        padding: "12px 8px",
        borderRadius: 14,
        border: primary ? "none" : `1px solid ${colors.border}`,
        background: primary
          ? `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`
          : colors.white,
        cursor: "pointer",
        boxShadow: primary
          ? `0 4px 16px ${colors.gold}40`
          : `0 1px 6px ${colors.shadow}`,
      }}
    >
      <span style={{ fontSize: 22 }}>{icon}</span>
      <span
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: primary ? colors.white : colors.textMuted,
        }}
      >
        {label}
      </span>
    </button>
  );
}

export default function CRMContactCard() {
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
      {/* Top nav */}
      <div
        style={{
          background: colors.white,
          padding: "16px 20px 12px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <button
          style={{
            width: 36,
            height: 36,
            borderRadius: 12,
            background: colors.beige,
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          ←
        </button>
        <span style={{ fontSize: 16, fontWeight: 700, color: colors.text }}>
          Карточка контакта
        </span>
        <div style={{ flex: 1 }} />
        <button
          style={{
            background: "none",
            border: "none",
            fontSize: 20,
            cursor: "pointer",
            color: colors.textMuted,
          }}
        >
          ⋯
        </button>
      </div>

      <div style={{ padding: "20px 16px", flex: 1, overflowY: "auto" }}>
        {/* Profile block */}
        <div
          style={{
            background: colors.white,
            borderRadius: 20,
            padding: "20px",
            marginBottom: 14,
            border: `1px solid ${colors.border}`,
            boxShadow: `0 2px 12px ${colors.shadow}`,
          }}
        >
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 20,
                background: `linear-gradient(145deg, ${colors.goldLight}C0, ${colors.gold}F0)`,
                border: "1.5px solid rgba(255,255,255,0.60)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: 700,
                color: colors.white,
                flexShrink: 0,
                position: "relative",
                overflow: "hidden",
                boxShadow: `0 8px 24px ${colors.goldDark}45, inset 0 2px 0 rgba(255,255,255,0.70), inset 3px 4px 8px rgba(255,255,255,0.32)`,
              }}
            >
              <div style={{
                position: "absolute", top: 2, left: 3,
                width: "58%", height: "44%",
                background: "linear-gradient(150deg, rgba(255,255,255,0.55), rgba(255,255,255,0.06))",
                borderRadius: "50%", pointerEvents: "none",
              }} />
              МС
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: colors.text, marginBottom: 4 }}>
                Марина Соколова
              </div>
              <StatusBadge status="warm" />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { icon: "📞", label: "+7 (916) 234-56-78" },
              { icon: "📱", label: "@marina_sokolova" },
              { icon: "🌍", label: "Москва, ЦАО" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 13,
                  color: colors.textMuted,
                }}
              >
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 10,
            marginBottom: 14,
          }}
        >
          {[
            { value: "14 дн", label: "Последний контакт", warn: true },
            { value: "8", label: "Касаний", warn: false },
            { value: "3 дн", label: "До follow-up", warn: false },
          ].map((m) => (
            <div
              key={m.label}
              style={{
                background: colors.white,
                border: `1px solid ${m.warn ? colors.urgent + "30" : colors.border}`,
                borderRadius: 14,
                padding: "12px 10px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: m.warn ? colors.urgent : colors.gold,
                  marginBottom: 4,
                }}
              >
                {m.value}
              </div>
              <div style={{ fontSize: 10, color: colors.textMuted, lineHeight: 1.3 }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Next action */}
        <div
          style={{
            background: `linear-gradient(135deg, #FFF8EC 0%, #FDF4E3 100%)`,
            border: `1px solid ${colors.goldLight}60`,
            borderRadius: 16,
            padding: "14px 16px",
            marginBottom: 14,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: colors.goldDark,
              letterSpacing: "0.08em",
              marginBottom: 8,
              textTransform: "uppercase",
            }}
          >
            Следующее действие
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: colors.text, marginBottom: 4 }}>
            Написать в WhatsApp, предложить встречу
          </div>
          <div style={{ fontSize: 12, color: colors.textMuted, display: "flex", gap: 8 }}>
            <span>📅 Сегодня, до 18:00</span>
            <span>•</span>
            <span style={{ color: colors.urgent }}>Просрочено на 2 дня</span>
          </div>
        </div>

        {/* Touch history */}
        <div
          style={{
            background: colors.white,
            border: `1px solid ${colors.border}`,
            borderRadius: 16,
            padding: "16px",
            marginBottom: 14,
            boxShadow: `0 2px 8px ${colors.shadow}`,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: colors.text,
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 8,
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
            История касаний
          </div>
          <TouchHistoryItem
            date="28 марта"
            type="call"
            note="Созвонились. Заинтересовалась продуктом, попросила время подумать."
          />
          <TouchHistoryItem
            date="21 марта"
            type="message"
            note="Отправила ссылку на презентацию и каталог."
          />
          <TouchHistoryItem
            date="15 марта"
            type="meeting"
            note="Первая встреча на кофе. Познакомились, рассказала об InLeader."
          />
          <TouchHistoryItem
            date="10 марта"
            type="followup"
            note="Добавила в контакты через Instagram. Написала приветственное сообщение."
            isLast
          />
        </div>

        {/* Notes */}
        <div
          style={{
            background: "#FFFDF8",
            border: `1px dashed ${colors.goldLight}`,
            borderRadius: 16,
            padding: "14px 16px",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: colors.goldDark,
              letterSpacing: "0.08em",
              marginBottom: 6,
              textTransform: "uppercase",
            }}
          >
            Заметка
          </div>
          <div style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.6 }}>
            Двое детей, работает в декрете. Ищет дополнительный доход от 20-30 тыс в мес. Хочет гибкость. Боится сетевого маркетинга — важно снять возражение.
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <ActionButton icon="💬" label="Написать" primary />
          <ActionButton icon="📞" label="Позвонить" />
          <ActionButton icon="↩️" label="Follow-up" />
          <ActionButton icon="🔔" label="Напоминание" />
        </div>
      </div>
    </div>
  );
}
