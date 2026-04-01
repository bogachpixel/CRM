import CRMMainScreen from "./CRMMainScreen";
import CRMContactCard from "./CRMContactCard";
import CRMNewTask from "./CRMNewTask";
import CRMFollowUp from "./CRMFollowUp";
import CRMReminders from "./CRMReminders";
import CRMEmptyStates from "./CRMEmptyStates";
import CRMDesignSystem from "./CRMDesignSystem";

const screens = [
  { id: 1, label: "Главный экран", sublabel: "Command center дня", component: <CRMMainScreen /> },
  { id: 2, label: "Карточка контакта", sublabel: "История + следующий шаг", component: <CRMContactCard /> },
  { id: 3, label: "Новая задача", sublabel: "Форма создания действия", component: <CRMNewTask /> },
  { id: 4, label: "Follow-up", sublabel: "Список с приоритетом", component: <CRMFollowUp /> },
  { id: 5, label: "Напоминания", sublabel: "Срочные + запланированные", component: <CRMReminders /> },
  { id: 6, label: "Empty States", sublabel: "4 состояния пустых экранов", component: <CRMEmptyStates /> },
  { id: 7, label: "Дизайн-система", sublabel: "Цвета, типографика, компоненты", component: <CRMDesignSystem /> },
];

export default function CRMGallery() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#1A1410",
        fontFamily: "'Inter', -apple-system, sans-serif",
        padding: "32px 0 48px",
      }}
    >
      {/* Заголовок */}
      <div style={{ textAlign: "center", marginBottom: 36, padding: "0 24px" }}>
        <div
          style={{
            display: "inline-block",
            background: "rgba(201,168,76,0.15)",
            border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: 20,
            padding: "6px 16px",
            fontSize: 11,
            fontWeight: 700,
            color: "#C9A84C",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          InLeader CRM · Design Pack
        </div>
        <h1
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: "#FBF8F3",
            fontFamily: "Georgia, serif",
            margin: "0 0 8px",
          }}
        >
          CRM сетевика
        </h1>
        <p style={{ fontSize: 14, color: "#8C7355", margin: 0 }}>
          7 экранов · Premium mobile-first · Тёплая бежево-золотая палитра
        </p>
      </div>

      {/* Горизонтальная прокрутка экранов */}
      <div
        style={{
          display: "flex",
          gap: 28,
          overflowX: "auto",
          padding: "0 32px 16px",
          scrollbarWidth: "thin",
          scrollbarColor: "#C9A84C44 transparent",
          alignItems: "flex-start",
        }}
      >
        {screens.map((screen) => (
          <div
            key={screen.id}
            style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            {/* Метка экрана */}
            <div style={{ marginBottom: 12, textAlign: "center" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 20,
                  padding: "5px 14px",
                }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: "#C9A84C",
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {screen.id}
                </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#FBF8F3" }}>
                  {screen.label}
                </span>
              </div>
              <div style={{ fontSize: 11, color: "#6B5038", marginTop: 5 }}>
                {screen.sublabel}
              </div>
            </div>

            {/* Контейнер телефона */}
            <div
              style={{
                width: 375,
                background: "#111",
                borderRadius: 44,
                padding: "14px 12px",
                boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.04)",
                position: "relative",
              }}
            >
              {/* Notch */}
              <div
                style={{
                  width: 120,
                  height: 28,
                  background: "#111",
                  borderRadius: "0 0 20px 20px",
                  position: "absolute",
                  top: 14,
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#1A1A1A", border: "1px solid #333" }} />
                <div style={{ width: 34, height: 8, borderRadius: 4, background: "#1A1A1A", border: "1px solid #333" }} />
              </div>

              {/* Экран */}
              <div
                style={{
                  width: "100%",
                  height: 720,
                  borderRadius: 34,
                  overflow: "hidden",
                  background: "#FBF8F3",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    overflowY: "auto",
                    overflowX: "hidden",
                    scrollbarWidth: "none",
                  }}
                >
                  {screen.component}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Подвал */}
      <div
        style={{
          textAlign: "center",
          marginTop: 40,
          padding: "0 24px",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            gap: 24,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: "14px 28px",
          }}
        >
          {[
            { label: "Экранов", val: "7" },
            { label: "Стиль", val: "Premium Mobile" },
            { label: "Палитра", val: "Beige / Gold" },
            { label: "Статус", val: "Ready to dev" },
          ].map((item) => (
            <div key={item.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#C9A84C" }}>{item.val}</div>
              <div style={{ fontSize: 10, color: "#6B5038", marginTop: 2, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
