import { useState } from "react";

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

function HeroBlock() {
  return (
    <div
      style={{
        background: `linear-gradient(160deg, #F5EDE0 0%, #EDD8BC 60%, #E8C97A22 100%)`,
        borderRadius: "0 0 28px 28px",
        padding: "52px 20px 28px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decorative illustration */}
      <svg
        style={{
          position: "absolute",
          top: 0,
          right: -10,
          opacity: 0.18,
          width: 220,
          height: 200,
        }}
        viewBox="0 0 220 200"
        fill="none"
      >
        {/* Book open */}
        <ellipse cx="110" cy="155" rx="85" ry="10" fill={colors.goldDark} />
        <path
          d="M30 60 Q110 40 190 60 L190 150 Q110 130 30 150 Z"
          fill="#C9A84C"
          opacity="0.6"
        />
        <path
          d="M30 60 Q110 80 190 60"
          stroke={colors.goldDark}
          strokeWidth="2"
          fill="none"
        />
        <path d="M110 55 L110 150" stroke={colors.goldDark} strokeWidth="1.5" />
        {/* Left page lines */}
        <line x1="45" y1="90" x2="100" y2="88" stroke="#A07830" strokeWidth="1" opacity="0.5" />
        <line x1="45" y1="100" x2="100" y2="98" stroke="#A07830" strokeWidth="1" opacity="0.5" />
        <line x1="45" y1="110" x2="100" y2="108" stroke="#A07830" strokeWidth="1" opacity="0.5" />
        <line x1="45" y1="120" x2="100" y2="118" stroke="#A07830" strokeWidth="1" opacity="0.5" />
        {/* Right page lines */}
        <line x1="120" y1="88" x2="175" y2="90" stroke="#A07830" strokeWidth="1" opacity="0.5" />
        <line x1="120" y1="98" x2="175" y2="100" stroke="#A07830" strokeWidth="1" opacity="0.5" />
        <line x1="120" y1="108" x2="175" y2="110" stroke="#A07830" strokeWidth="1" opacity="0.5" />
        {/* Pen */}
        <g transform="rotate(-30, 185, 45)">
          <rect x="178" y="20" width="6" height="40" rx="2" fill="#C9A84C" />
          <polygon points="178,60 184,60 181,72" fill="#A07830" />
          <rect x="177" y="20" width="8" height="5" rx="1" fill="#8B6914" />
        </g>
        {/* Business silhouettes */}
        <g opacity="0.35">
          {/* Person 1 */}
          <circle cx="160" cy="28" r="8" fill={colors.warmBrown} />
          <path d="M148 55 Q160 42 172 55 L175 80 H145 Z" fill={colors.warmBrown} />
          {/* Person 2 */}
          <circle cx="185" cy="24" r="7" fill={colors.goldDark} />
          <path d="M174 50 Q185 38 196 50 L198 72 H172 Z" fill={colors.goldDark} />
          {/* Person 3 */}
          <circle cx="135" cy="32" r="7" fill={colors.warmBrownLight} />
          <path d="M124 58 Q135 46 146 58 L148 80 H122 Z" fill={colors.warmBrownLight} />
        </g>
      </svg>

      {/* Date badge */}
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.12em",
          color: colors.warmBrownLight,
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        РАБОЧИЙ ДЕНЬ · 1 АПРЕЛЯ
      </div>

      {/* Title */}
      <h1
        style={{
          fontSize: 32,
          fontWeight: 700,
          color: colors.text,
          lineHeight: 1.1,
          marginBottom: 8,
          fontFamily: "Georgia, serif",
        }}
      >
        CRM сетевика
      </h1>
      <p
        style={{
          fontSize: 14,
          color: colors.textMuted,
          marginBottom: 20,
        }}
      >
        Управляй касаниями, follow-up и задачами<br />каждый день.
      </p>

      {/* Stats badges */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <span
          style={{
            background: colors.gold,
            color: colors.white,
            fontSize: 12,
            fontWeight: 600,
            padding: "6px 14px",
            borderRadius: 20,
          }}
        >
          3 главные задачи
        </span>
        <span
          style={{
            background: "rgba(201,168,76,0.15)",
            color: colors.goldDark,
            fontSize: 12,
            fontWeight: 500,
            padding: "6px 14px",
            borderRadius: 20,
            border: `1px solid ${colors.goldLight}40`,
          }}
        >
          5 follow-up
        </span>
        <span
          style={{
            background: colors.urgentBg,
            color: colors.urgent,
            fontSize: 12,
            fontWeight: 500,
            padding: "6px 14px",
            borderRadius: 20,
            border: `1px solid ${colors.urgent}20`,
          }}
        >
          2 просрочено
        </span>
      </div>
    </div>
  );
}

function TaskCard({
  icon,
  title,
  subtitle,
  status,
  urgent,
}: {
  icon: string;
  title: string;
  subtitle: string;
  status?: string;
  urgent?: boolean;
}) {
  return (
    <div
      style={{
        background: colors.white,
        borderRadius: 16,
        padding: "14px 16px",
        marginBottom: 10,
        boxShadow: `0 2px 12px ${colors.shadow}`,
        border: `1px solid ${colors.border}`,
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          background: urgent ? colors.urgentBg : colors.beige,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: colors.text,
            marginBottom: 3,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 12, color: colors.textMuted }}>{subtitle}</div>
      </div>
      {status && (
        <span
          style={{
            background: urgent ? colors.urgent : colors.gold,
            color: colors.white,
            fontSize: 10,
            fontWeight: 600,
            padding: "4px 10px",
            borderRadius: 12,
            whiteSpace: "nowrap",
            alignSelf: "center",
          }}
        >
          {status}
        </span>
      )}
    </div>
  );
}

function AIHint({ text }: { text: string }) {
  return (
    <div
      style={{
        background: `linear-gradient(135deg, #FFF8EC 0%, #FDF4E3 100%)`,
        border: `1px solid ${colors.goldLight}60`,
        borderRadius: 16,
        padding: "14px 16px",
        marginBottom: 10,
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 10,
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
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: colors.goldDark, marginBottom: 3, letterSpacing: "0.05em" }}>
          AI-ПОДСКАЗКА
        </div>
        <div style={{ fontSize: 13, color: colors.text, lineHeight: 1.5 }}>{text}</div>
      </div>
    </div>
  );
}

function SectionTitle({ title, action }: { title: string; action?: string }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
        marginTop: 6,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: colors.gold,
          }}
        />
        <span style={{ fontSize: 15, fontWeight: 700, color: colors.text }}>
          {title}
        </span>
      </div>
      {action && (
        <span style={{ fontSize: 12, color: colors.goldDark, fontWeight: 500 }}>
          {action}
        </span>
      )}
    </div>
  );
}

function QuickActions() {
  const actions = [
    { icon: "✍️", label: "Задача" },
    { icon: "🔔", label: "Напоминание" },
    { icon: "↩️", label: "Follow-up" },
    { icon: "👤", label: "Контакт" },
  ];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 10,
        marginBottom: 8,
      }}
    >
      {actions.map((a) => (
        <div
          key={a.label}
          style={{
            background: colors.white,
            border: `1px solid ${colors.border}`,
            borderRadius: 14,
            padding: "12px 8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            boxShadow: `0 1px 6px ${colors.shadow}`,
          }}
        >
          <span style={{ fontSize: 22 }}>{a.icon}</span>
          <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500 }}>
            {a.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function BottomNav() {
  return (
    <div
      style={{
        position: "sticky",
        bottom: 0,
        background: colors.white,
        borderTop: `1px solid ${colors.border}`,
        padding: "12px 20px 20px",
        display: "flex",
        justifyContent: "space-around",
        boxShadow: `0 -4px 20px ${colors.shadow}`,
      }}
    >
      {[
        { icon: "🏠", label: "Главная", active: true },
        { icon: "👥", label: "Контакты", active: false },
        { icon: "📋", label: "Задачи", active: false },
        { icon: "📊", label: "Итоги", active: false },
      ].map((item) => (
        <div
          key={item.label}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          }}
        >
          <span style={{ fontSize: 22 }}>{item.icon}</span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: item.active ? colors.gold : colors.textLight,
            }}
          >
            {item.label}
          </span>
          {item.active && (
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: colors.gold,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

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
      <HeroBlock />

      <div style={{ padding: "20px 16px 0", flex: 1 }}>
        {/* Quick actions */}
        <SectionTitle title="Фокус дня" action="Главные действия прямо сейчас" />
        <QuickActions />

        {/* Today's focus tasks */}
        <div style={{ marginTop: 16 }}>
          <TaskCard
            icon="✉️"
            title="Написать новым контактам"
            subtitle="Первое касание открывает диалог"
          />
          <TaskCard
            icon="↩️"
            title="Сделать follow-up"
            subtitle="Не потерять тёплые контакты"
          />
          <TaskCard
            icon="⚠️"
            title="Вернуться к тёплым людям"
            subtitle="Кто заинтересовался — нужно закрыть"
            status="Срочно"
            urgent
          />
        </div>

        {/* AI hint */}
        <div style={{ marginTop: 4 }}>
          <AIHint text="У вас 3 человека ждут ответа больше 3 дней. Лучшее время написать — сегодня утром." />
        </div>

        {/* Today section */}
        <div style={{ marginTop: 8 }}>
          <SectionTitle title="Сегодня" />
          {[
            {
              time: "10:00",
              task: "Отправить ссылку на презентацию",
              person: "Анна Т.",
              done: true,
            },
            {
              time: "13:00",
              task: "Отправить информацию новым партнёрам",
              person: "3 контакта",
              done: false,
            },
            {
              time: "16:30",
              task: "Вернуться к Марине Соколовой",
              person: "Марина С.",
              done: false,
            },
            {
              time: "Позже",
              task: "Созвониться с Иваном для обсуждения",
              person: "Иван В.",
              done: false,
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
                padding: "10px 0",
                borderBottom: `1px solid ${colors.border}`,
                opacity: item.done ? 0.5 : 1,
              }}
            >
              <div
                style={{
                  width: 46,
                  fontSize: 11,
                  fontWeight: 600,
                  color: colors.gold,
                  paddingTop: 2,
                  flexShrink: 0,
                }}
              >
                {item.time}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: colors.text,
                    textDecoration: item.done ? "line-through" : "none",
                    marginBottom: 2,
                  }}
                >
                  {item.task}
                </div>
                <div style={{ fontSize: 12, color: colors.textMuted }}>
                  {item.person}
                </div>
              </div>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 7,
                  border: `2px solid ${item.done ? colors.success : colors.border}`,
                  background: item.done ? colors.successBg : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  flexShrink: 0,
                }}
              >
                {item.done ? "✓" : ""}
              </div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div
          style={{
            marginTop: 20,
            background: colors.white,
            borderRadius: 16,
            padding: "16px",
            border: `1px solid ${colors.border}`,
            boxShadow: `0 2px 8px ${colors.shadow}`,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 600, color: colors.text }}>
              Прогресс дня
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: colors.gold }}>
              1 / 4
            </span>
          </div>
          <div
            style={{
              height: 8,
              background: colors.beigeDeep,
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "25%",
                height: "100%",
                background: `linear-gradient(90deg, ${colors.gold}, ${colors.goldLight})`,
                borderRadius: 8,
              }}
            />
          </div>
          <div style={{ fontSize: 11, color: colors.textMuted, marginTop: 6 }}>
            3 задачи ещё ждут тебя сегодня
          </div>
        </div>

        {/* Bottom action button */}
        <div style={{ marginBottom: 16 }}>
          <button
            style={{
              width: "100%",
              background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
              color: colors.white,
              fontSize: 15,
              fontWeight: 700,
              padding: "16px",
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
            + Добавить задачу
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
