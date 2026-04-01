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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 14,
          paddingBottom: 10,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div style={{ width: 4, height: 18, background: colors.gold, borderRadius: 2 }} />
        <span style={{ fontSize: 13, fontWeight: 700, color: colors.text, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 10, color: colors.textLight, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
      {children}
    </div>
  );
}

const statuses = [
  { id: "urgent", label: "Срочно", bg: colors.urgentBg, color: colors.urgent, dot: colors.urgent },
  { id: "today", label: "Сегодня", bg: "#FFF8EC", color: colors.goldDark, dot: colors.gold },
  { id: "later", label: "Позже", bg: colors.beige, color: colors.warmBrownLight, dot: colors.warmBrownLight },
  { id: "done", label: "Выполнено", bg: colors.successBg, color: colors.success, dot: colors.success },
  { id: "overdue", label: "Просрочено", bg: colors.urgentBg, color: colors.urgent, dot: colors.urgent },
];

const contactStatuses = [
  { id: "warm", label: "Тёплый", bg: "#FFF3E0", color: "#E65100", dot: "#FF8C00" },
  { id: "interested", label: "Заинтересован", bg: colors.successBg, color: colors.success, dot: colors.success },
  { id: "partner", label: "Партнёр", bg: "#E8F4FF", color: "#1565C0", dot: "#1976D2" },
  { id: "new", label: "Новый", bg: colors.beige, color: colors.goldDark, dot: colors.gold },
  { id: "cold", label: "Холодный", bg: "#F5F5F5", color: "#757575", dot: "#9E9E9E" },
];

export default function CRMDesignSystem() {
  return (
    <div
      style={{
        maxWidth: 390,
        margin: "0 auto",
        minHeight: "100vh",
        background: colors.cream,
        fontFamily: "'Inter', -apple-system, sans-serif",
        padding: "52px 16px 40px",
      }}
    >
      {/* Header */}
      <div
        style={{
          marginBottom: 30,
          padding: "20px",
          background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
          borderRadius: 20,
          textAlign: "center",
          boxShadow: `0 6px 24px ${colors.gold}40`,
        }}
      >
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: "0.12em", marginBottom: 6, textTransform: "uppercase" }}>
          InLeader CRM
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: colors.white, fontFamily: "Georgia, serif", marginBottom: 4 }}>
          Дизайн-система
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>
          Мини-гид по компонентам и стилям
        </div>
      </div>

      {/* Color palette */}
      <Section title="Цветовая палитра">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 12 }}>
          {[
            { name: "Gold", hex: colors.gold },
            { name: "Gold Dark", hex: colors.goldDark },
            { name: "Gold Light", hex: colors.goldLight },
            { name: "Cream", hex: colors.cream },
            { name: "Beige", hex: colors.beige },
            { name: "Text", hex: colors.text },
            { name: "Urgent", hex: colors.urgent },
            { name: "Success", hex: colors.success },
          ].map((c) => (
            <div key={c.name} style={{ textAlign: "center" }}>
              <div
                style={{
                  width: "100%",
                  height: 40,
                  borderRadius: 10,
                  background: c.hex,
                  border: `1px solid ${colors.border}`,
                  marginBottom: 4,
                }}
              />
              <div style={{ fontSize: 9, color: colors.textMuted, fontWeight: 600 }}>{c.name}</div>
              <div style={{ fontSize: 8, color: colors.textLight }}>{c.hex}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section title="Типографика">
        <div style={{ background: colors.white, borderRadius: 16, padding: 16, border: `1px solid ${colors.border}` }}>
          {[
            { label: "H1 — Заголовок", style: { fontSize: 28, fontWeight: 700, fontFamily: "Georgia, serif", color: colors.text } },
            { label: "H2 — Подзаголовок", style: { fontSize: 20, fontWeight: 700, color: colors.text } },
            { label: "Body — Основной текст", style: { fontSize: 14, color: colors.text } },
            { label: "Caption — Дата / метка", style: { fontSize: 11, fontWeight: 600, color: colors.textMuted, letterSpacing: "0.08em", textTransform: "uppercase" as const } },
            { label: "Muted — Подсказка", style: { fontSize: 12, color: colors.textLight } },
          ].map((t, i) => (
            <div key={i} style={{ marginBottom: i < 4 ? 12 : 0 }}>
              <div style={{ fontSize: 9, color: colors.textLight, marginBottom: 3, textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>
                {t.label}
              </div>
              <div style={t.style}>InLeader CRM сетевика</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Buttons */}
      <Section title="Кнопки">
        <Label>Главный CTA</Label>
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
            boxShadow: `0 4px 20px ${colors.gold}50`,
            marginBottom: 10,
          }}
        >
          + Добавить задачу
        </button>

        <Label>Вторичная кнопка</Label>
        <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
          <button
            style={{
              flex: 1,
              background: colors.white,
              color: colors.goldDark,
              fontSize: 14,
              fontWeight: 600,
              padding: "13px",
              borderRadius: 14,
              border: `1.5px solid ${colors.gold}60`,
              cursor: "pointer",
            }}
          >
            Отложить
          </button>
          <button
            style={{
              flex: 1,
              background: colors.beige,
              color: colors.text,
              fontSize: 14,
              fontWeight: 600,
              padding: "13px",
              borderRadius: 14,
              border: `1px solid ${colors.border}`,
              cursor: "pointer",
            }}
          >
            Отмена
          </button>
        </div>

        <Label>Срочное действие</Label>
        <button
          style={{
            width: "100%",
            background: `linear-gradient(135deg, ${colors.urgent}, #B03030)`,
            color: colors.white,
            fontSize: 14,
            fontWeight: 700,
            padding: "13px",
            borderRadius: 14,
            border: "none",
            cursor: "pointer",
            marginBottom: 10,
          }}
        >
          Выполнить срочно
        </button>
      </Section>

      {/* Task statuses */}
      <Section title="Статусы задач">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
          {statuses.map((s) => (
            <span
              key={s.id}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: s.bg,
                color: s.color,
                fontSize: 12,
                fontWeight: 600,
                padding: "6px 14px",
                borderRadius: 20,
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
              {s.label}
            </span>
          ))}
        </div>
      </Section>

      {/* Contact statuses */}
      <Section title="Статусы контактов">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {contactStatuses.map((s) => (
            <span
              key={s.id}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: s.bg,
                color: s.color,
                fontSize: 12,
                fontWeight: 600,
                padding: "6px 14px",
                borderRadius: 20,
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
              {s.label}
            </span>
          ))}
        </div>
      </Section>

      {/* Task card */}
      <Section title="Карточка задачи">
        <div
          style={{
            background: colors.white,
            borderRadius: 18,
            padding: "16px",
            border: `1px solid ${colors.border}`,
            boxShadow: `0 2px 12px ${colors.shadow}`,
            display: "flex",
            gap: 12,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 13,
              background: colors.beige,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
            }}
          >
            💬
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: colors.text, marginBottom: 3 }}>
              Написать Марине Соколовой
            </div>
            <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 10 }}>
              Follow-up после звонка 28 марта
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, color: colors.textLight }}>📅 Сегодня, 12:00</span>
              <span
                style={{
                  background: "#FFF8EC",
                  color: colors.goldDark,
                  fontSize: 10,
                  fontWeight: 600,
                  padding: "3px 9px",
                  borderRadius: 10,
                }}
              >
                Сегодня
              </span>
            </div>
          </div>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 8,
              border: `2px solid ${colors.border}`,
              flexShrink: 0,
            }}
          />
        </div>
      </Section>

      {/* Contact card mini */}
      <Section title="Карточка контакта (мини)">
        <div
          style={{
            background: colors.white,
            borderRadius: 18,
            padding: "16px",
            border: `1px solid ${colors.border}`,
            boxShadow: `0 2px 12px ${colors.shadow}`,
            display: "flex",
            gap: 12,
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 16,
              background: `linear-gradient(135deg, ${colors.goldLight}, ${colors.gold})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
              color: colors.white,
              flexShrink: 0,
            }}
          >
            МС
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: colors.text, marginBottom: 3 }}>
              Марина Соколова
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF8C00", display: "inline-block" }} />
              <span style={{ fontSize: 12, color: "#E65100", fontWeight: 600 }}>Тёплый</span>
            </div>
            <div style={{ fontSize: 12, color: colors.textMuted }}>Последний контакт: 14 дн назад</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: colors.urgent,
                marginBottom: 2,
              }}
            >
              14
            </div>
            <div style={{ fontSize: 10, color: colors.textLight }}>дней</div>
          </div>
        </div>
      </Section>

      {/* AI hint */}
      <Section title="AI-подсказка">
        <div
          style={{
            background: `linear-gradient(135deg, #FFF8EC 0%, #FDF4E3 100%)`,
            border: `1px solid ${colors.goldLight}60`,
            borderRadius: 16,
            padding: "14px 16px",
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldDark})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              flexShrink: 0,
            }}
          >
            ✨
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: colors.goldDark, letterSpacing: "0.08em", marginBottom: 4, textTransform: "uppercase" }}>
              AI-ПОДСКАЗКА
            </div>
            <div style={{ fontSize: 13, color: colors.text, lineHeight: 1.5 }}>
              3 человека ждут ответа больше 3 дней. Лучшее время написать — сегодня.
            </div>
          </div>
        </div>
      </Section>

      {/* Progress */}
      <Section title="Счётчики / Прогресс">
        <div
          style={{
            background: colors.white,
            borderRadius: 16,
            padding: "16px",
            border: `1px solid ${colors.border}`,
            boxShadow: `0 2px 8px ${colors.shadow}`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: colors.text }}>Прогресс дня</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: colors.gold }}>3 / 7</span>
          </div>
          <div
            style={{
              height: 10,
              background: colors.beigeDeep,
              borderRadius: 8,
              overflow: "hidden",
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: "42%",
                height: "100%",
                background: `linear-gradient(90deg, ${colors.gold}, ${colors.goldLight})`,
                borderRadius: 8,
              }}
            />
          </div>
          <div style={{ fontSize: 12, color: colors.textMuted }}>42% выполнено. Ещё 4 задачи сегодня.</div>

          {/* Counters */}
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            {[
              { val: "5", label: "Follow-up", color: colors.gold },
              { val: "2", label: "Срочных", color: colors.urgent },
              { val: "12", label: "Контактов", color: colors.success },
            ].map((c) => (
              <div
                key={c.label}
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "10px 6px",
                  background: colors.cream,
                  borderRadius: 12,
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 700, color: c.color }}>{c.val}</div>
                <div style={{ fontSize: 10, color: colors.textMuted }}>{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Spacing & radius */}
      <Section title="Радиусы и тени">
        <div
          style={{
            background: colors.white,
            borderRadius: 16,
            padding: 16,
            border: `1px solid ${colors.border}`,
          }}
        >
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
            {[
              { r: 8, label: "sm" },
              { r: 14, label: "md" },
              { r: 18, label: "lg" },
              { r: 24, label: "xl" },
            ].map((item) => (
              <div key={item.label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: item.r,
                    background: colors.beige,
                    border: `1px solid ${colors.border}`,
                    boxShadow: `0 2px 8px ${colors.shadow}`,
                    marginBottom: 6,
                  }}
                />
                <div style={{ fontSize: 10, color: colors.textMuted }}>{item.label}</div>
                <div style={{ fontSize: 9, color: colors.textLight }}>{item.r}px</div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
