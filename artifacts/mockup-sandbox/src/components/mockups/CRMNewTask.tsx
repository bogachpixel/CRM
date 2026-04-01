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
  white: "#FFFFFF",
  border: "#E8DDD0",
  shadow: "rgba(107,78,42,0.08)",
};

function PriorityChip({
  label,
  color,
  active,
  onClick,
}: {
  label: string;
  color: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "7px 14px",
        borderRadius: 20,
        border: active ? `2px solid ${color}` : `1.5px solid ${colors.border}`,
        background: active ? color + "18" : colors.white,
        color: active ? color : colors.textMuted,
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
        transition: "all 0.15s",
      }}
    >
      {label}
    </button>
  );
}

function TypeChip({
  icon,
  label,
  active,
  onClick,
}: {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "8px 14px",
        borderRadius: 20,
        border: active ? `2px solid ${colors.gold}` : `1.5px solid ${colors.border}`,
        background: active ? colors.gold + "15" : colors.white,
        color: active ? colors.goldDark : colors.textMuted,
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

export default function CRMNewTask() {
  const [priority, setPriority] = useState("today");
  const [taskType, setTaskType] = useState("message");
  const [remind, setRemind] = useState(true);

  const priorities = [
    { id: "urgent", label: "Срочно", color: colors.urgent },
    { id: "today", label: "Сегодня", color: colors.gold },
    { id: "later", label: "Позже", color: colors.warmBrownLight },
  ];

  const types = [
    { id: "message", icon: "💬", label: "Написать" },
    { id: "call", icon: "📞", label: "Позвонить" },
    { id: "followup", icon: "↩️", label: "Follow-up" },
    { id: "meeting", icon: "🤝", label: "Встреча" },
    { id: "other", icon: "📝", label: "Другое" },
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
          background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
          padding: "52px 20px 24px",
          borderRadius: "0 0 24px 24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <button
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              background: "rgba(255,255,255,0.2)",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              color: colors.white,
              cursor: "pointer",
            }}
          >
            ←
          </button>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: colors.white,
              fontFamily: "Georgia, serif",
            }}
          >
            Новая задача
          </h2>
        </div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", marginLeft: 48 }}>
          Зафиксируй действие с нужным человеком
        </p>
      </div>

      <div style={{ padding: "20px 16px", flex: 1 }}>
        {/* Task title */}
        <div style={{ marginBottom: 18 }}>
          <label
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: colors.textMuted,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 8,
            }}
          >
            Что сделать
          </label>
          <textarea
            placeholder="Напр.: Позвонить и рассказать о возможностях..."
            style={{
              width: "100%",
              minHeight: 80,
              borderRadius: 16,
              border: `1.5px solid ${colors.border}`,
              background: colors.white,
              padding: "14px",
              fontSize: 14,
              color: colors.text,
              resize: "none",
              outline: "none",
              boxSizing: "border-box",
              fontFamily: "inherit",
              lineHeight: 1.6,
            }}
          />
        </div>

        {/* Type */}
        <div style={{ marginBottom: 18 }}>
          <label
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: colors.textMuted,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 8,
            }}
          >
            Тип действия
          </label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {types.map((t) => (
              <TypeChip
                key={t.id}
                icon={t.icon}
                label={t.label}
                active={taskType === t.id}
                onClick={() => setTaskType(t.id)}
              />
            ))}
          </div>
        </div>

        {/* Contact */}
        <div style={{ marginBottom: 18 }}>
          <label
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: colors.textMuted,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 8,
            }}
          >
            Контакт
          </label>
          <div
            style={{
              background: colors.white,
              border: `1.5px solid ${colors.border}`,
              borderRadius: 14,
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 12,
                background: `linear-gradient(145deg, ${colors.goldLight}C0, ${colors.gold}F0)`,
                border: "1.5px solid rgba(255,255,255,0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                fontWeight: 700,
                color: colors.white,
                position: "relative",
                overflow: "hidden",
                boxShadow: `0 4px 14px ${colors.goldDark}45, inset 0 1.5px 0 rgba(255,255,255,0.65), inset 2px 2px 5px rgba(255,255,255,0.28)`,
              }}
            >
              <div style={{
                position: "absolute", top: 1, left: 1,
                width: "58%", height: "44%",
                background: "linear-gradient(150deg, rgba(255,255,255,0.52), rgba(255,255,255,0.05))",
                borderRadius: "50%", pointerEvents: "none",
              }} />
              МС
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: colors.text }}>
                Марина Соколова
              </div>
              <div style={{ fontSize: 12, color: colors.textMuted }}>Тёплый • Ждёт 14 дней</div>
            </div>
            <div style={{ flex: 1 }} />
            <span style={{ fontSize: 18, color: colors.textLight }}>↓</span>
          </div>
        </div>

        {/* Date & Time */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
          <div>
            <label
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: colors.textMuted,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: 8,
              }}
            >
              Дата
            </label>
            <div
              style={{
                background: colors.white,
                border: `1.5px solid ${colors.border}`,
                borderRadius: 14,
                padding: "12px 14px",
                fontSize: 14,
                color: colors.text,
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>📅</span>
              <span>Сегодня</span>
            </div>
          </div>
          <div>
            <label
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: colors.textMuted,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: 8,
              }}
            >
              Время
            </label>
            <div
              style={{
                background: colors.white,
                border: `1.5px solid ${colors.border}`,
                borderRadius: 14,
                padding: "12px 14px",
                fontSize: 14,
                color: colors.text,
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>🕐</span>
              <span>17:00</span>
            </div>
          </div>
        </div>

        {/* Priority */}
        <div style={{ marginBottom: 18 }}>
          <label
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: colors.textMuted,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 8,
            }}
          >
            Приоритет
          </label>
          <div style={{ display: "flex", gap: 8 }}>
            {priorities.map((p) => (
              <PriorityChip
                key={p.id}
                label={p.label}
                color={p.color}
                active={priority === p.id}
                onClick={() => setPriority(p.id)}
              />
            ))}
          </div>
        </div>

        {/* Reminder toggle */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              background: colors.white,
              border: `1px solid ${colors.border}`,
              borderRadius: 14,
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>🔔</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: colors.text }}>
                  Напомнить заранее
                </div>
                <div style={{ fontSize: 12, color: colors.textMuted }}>За 30 минут</div>
              </div>
            </div>
            <div
              onClick={() => setRemind(!remind)}
              style={{
                width: 48,
                height: 28,
                borderRadius: 14,
                background: remind
                  ? `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`
                  : colors.beigeDeep,
                cursor: "pointer",
                position: "relative",
                transition: "background 0.2s",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 4,
                  left: remind ? 24 : 4,
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background: colors.white,
                  transition: "left 0.2s",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Save button */}
        <button
          style={{
            width: "100%",
            background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
            color: colors.white,
            fontSize: 16,
            fontWeight: 700,
            padding: "17px",
            borderRadius: 18,
            border: "none",
            cursor: "pointer",
            boxShadow: `0 6px 24px ${colors.gold}50`,
            marginBottom: 12,
          }}
        >
          Сохранить задачу
        </button>
        <button
          style={{
            width: "100%",
            background: "none",
            border: "none",
            color: colors.textMuted,
            fontSize: 14,
            cursor: "pointer",
            padding: "8px",
          }}
        >
          Отмена
        </button>
      </div>
    </div>
  );
}
