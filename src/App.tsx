import { useState } from 'react';

const OCCASIONS = ['上班', '約會', '運動', '休閒', '正式', '旅遊'];
const OCCASION_EMOJI = {
  上班: '💼',
  約會: '🌹',
  運動: '🏃',
  休閒: '☀️',
  正式: '🎩',
  旅遊: '✈️',
};
const CATEGORIES = ['全部', '上衣', '下身', '外套', '連身', '鞋子', '配件'];

const SAMPLE_CLOTHES = [
  {
    id: 1,
    name: '白色寬版襯衫',
    category: '上衣',
    color: '#f5f5f0',
    emoji: '👕',
    occasions: ['上班', '休閒', '約會'],
  },
  {
    id: 2,
    name: '黑色高腰牛仔褲',
    category: '下身',
    color: '#2d2d2d',
    emoji: '👖',
    occasions: ['休閒', '約會', '旅遊'],
  },
  {
    id: 3,
    name: '米色風衣',
    category: '外套',
    color: '#c8b89a',
    emoji: '🧥',
    occasions: ['上班', '約會', '正式'],
  },
  {
    id: 4,
    name: '海軍藍西裝外套',
    category: '外套',
    color: '#1a2a4a',
    emoji: '🧥',
    occasions: ['上班', '正式'],
  },
  {
    id: 5,
    name: '花卉洋裝',
    category: '連身',
    color: '#d4a5b5',
    emoji: '👗',
    occasions: ['約會', '旅遊'],
  },
  {
    id: 6,
    name: '白色帆布鞋',
    category: '鞋子',
    color: '#f0ede8',
    emoji: '👟',
    occasions: ['休閒', '旅遊', '運動'],
  },
  {
    id: 7,
    name: '條紋針織衫',
    category: '上衣',
    color: '#e8e0d4',
    emoji: '👔',
    occasions: ['休閒', '約會'],
  },
  {
    id: 8,
    name: '卡其色寬褲',
    category: '下身',
    color: '#b5a882',
    emoji: '👖',
    occasions: ['休閒', '上班'],
  },
  {
    id: 9,
    name: '運動短褲',
    category: '下身',
    color: '#4a7a5a',
    emoji: '🩳',
    occasions: ['運動'],
  },
  {
    id: 10,
    name: '運動背心',
    category: '上衣',
    color: '#2a2a2a',
    emoji: '🎽',
    occasions: ['運動'],
  },
  {
    id: 11,
    name: '黑色高跟鞋',
    category: '鞋子',
    color: '#1a1a1a',
    emoji: '👠',
    occasions: ['正式', '約會', '上班'],
  },
  {
    id: 12,
    name: '棒球帽',
    category: '配件',
    color: '#8a6a4a',
    emoji: '🧢',
    occasions: ['運動', '休閒', '旅遊'],
  },
];

const AI_SUGGESTIONS = {
  上班: {
    icon: '💼',
    mood: '專業自信',
    tip: '深色系打底，加上俐落外套，展現職場自信感。',
    combos: [
      { name: '經典通勤', items: [1, 4, 2, 11] },
      { name: '輕鬆上班日', items: [7, 8, 6] },
    ],
  },
  約會: {
    icon: '🌹',
    mood: '優雅迷人',
    tip: '選擇有質感的單品，花卉或柔和色調讓人印象深刻。',
    combos: [
      { name: '浪漫法式', items: [5, 3] },
      { name: '甜美休閒', items: [7, 2, 6] },
    ],
  },
  運動: {
    icon: '🏃',
    mood: '活力充沛',
    tip: '機能性優先，透氣舒適是重點，顏色大膽一點更有活力！',
    combos: [
      { name: '健身房穿搭', items: [10, 9, 6] },
      { name: '戶外慢跑', items: [10, 9, 6, 12] },
    ],
  },
  休閒: {
    icon: '☀️',
    mood: '輕鬆自在',
    tip: '百搭單品自由組合，舒適為主，展現你的個人風格。',
    combos: [
      { name: '週末出遊', items: [7, 8, 6] },
      { name: '慵懶日常', items: [1, 2, 6, 12] },
    ],
  },
  正式: {
    icon: '🎩',
    mood: '莊重得體',
    tip: '整體一致性最重要，深色系搭配正式鞋款，細節決定品味。',
    combos: [
      { name: '商務正裝', items: [1, 4, 11] },
      { name: '晚宴造型', items: [5, 3, 11] },
    ],
  },
  旅遊: {
    icon: '✈️',
    mood: '自由探索',
    tip: '輕便好搭是王道，選可混搭的單品，一週行李裝半箱！',
    combos: [
      { name: '輕裝探索', items: [1, 2, 6, 12] },
      { name: '度假風', items: [5, 6] },
    ],
  },
};

export default function WardrobeApp() {
  const [view, setView] = useState('衣櫃');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedOccasionFilter, setSelectedOccasionFilter] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [activeOccasion, setActiveOccasion] = useState(null);
  const [expandedCombo, setExpandedCombo] = useState(null);
  const [addingOccasions, setAddingOccasions] = useState([]);

  const filtered = SAMPLE_CLOTHES.filter((c) => {
    const catOk =
      selectedCategory === '全部' || c.category === selectedCategory;
    const occOk =
      !selectedOccasionFilter || c.occasions.includes(selectedOccasionFilter);
    return catOk && occOk;
  });

  const toggleItem = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const selectedClothes = SAMPLE_CLOTHES.filter((c) =>
    selectedItems.includes(c.id)
  );

  const currentSuggestion = activeOccasion
    ? AI_SUGGESTIONS[activeOccasion]
    : null;

  return (
    <div
      style={{
        fontFamily: "'Georgia', serif",
        minHeight: '100vh',
        background: '#faf8f5',
        color: '#2a2118',
        maxWidth: 860,
        margin: '0 auto',
        display: 'grid',
        gridTemplateRows: 'auto auto 1fr',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: '#1e1a15',
          color: '#faf8f5',
          padding: '28px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -40,
            right: 60,
            width: 200,
            height: 200,
            background: 'rgba(255,255,255,0.03)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
        <div>
          <div
            style={{
              fontSize: 11,
              letterSpacing: 5,
              opacity: 0.4,
              marginBottom: 6,
            }}
          >
            DIGITAL WARDROBE
          </div>
          <div style={{ fontSize: 30, fontStyle: 'italic', letterSpacing: 1 }}>
            衣櫃管家
          </div>
        </div>
        <div style={{ textAlign: 'right', opacity: 0.5, fontSize: 13 }}>
          <div>{SAMPLE_CLOTHES.length} 件衣物</div>
          <div style={{ fontSize: 11, marginTop: 2 }}>6 個場合標籤</div>
        </div>
      </div>

      {/* Nav */}
      <div
        style={{
          display: 'flex',
          background: '#fff',
          borderBottom: '1px solid #e8e4de',
          padding: '0 40px',
        }}
      >
        {['衣櫃', '搭配預覽', 'AI 場合推薦'].map((tab) => (
          <button
            key={tab}
            onClick={() => setView(tab)}
            style={{
              padding: '16px 20px',
              border: 'none',
              background: 'none',
              fontSize: 13,
              letterSpacing: 1,
              cursor: 'pointer',
              color: view === tab ? '#1e1a15' : '#a09080',
              borderBottom:
                view === tab ? '2px solid #1e1a15' : '2px solid transparent',
              fontFamily: 'Georgia, serif',
              fontWeight: view === tab ? 'bold' : 'normal',
              transition: 'all 0.2s',
              marginBottom: -1,
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main */}
      <div style={{ padding: '32px 40px', display: 'grid', gap: 24 }}>
        {/* ===== 衣櫃 ===== */}
        {view === '衣櫃' && (
          <>
            {/* Filters Row */}
            <div
              style={{
                display: 'flex',
                gap: 24,
                alignItems: 'flex-start',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: 2,
                    color: '#a09080',
                    marginBottom: 8,
                  }}
                >
                  類別
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 20,
                        border: '1px solid',
                        borderColor:
                          selectedCategory === cat ? '#1e1a15' : '#d8d0c4',
                        background:
                          selectedCategory === cat ? '#1e1a15' : 'transparent',
                        color: selectedCategory === cat ? '#fff' : '#7a6a58',
                        fontSize: 12,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: 2,
                    color: '#a09080',
                    marginBottom: 8,
                  }}
                >
                  場合
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {OCCASIONS.map((occ) => (
                    <button
                      key={occ}
                      onClick={() =>
                        setSelectedOccasionFilter(
                          selectedOccasionFilter === occ ? null : occ
                        )
                      }
                      style={{
                        padding: '6px 14px',
                        borderRadius: 20,
                        border: '1px solid',
                        borderColor:
                          selectedOccasionFilter === occ
                            ? '#c8602a'
                            : '#d8d0c4',
                        background:
                          selectedOccasionFilter === occ
                            ? '#c8602a'
                            : 'transparent',
                        color:
                          selectedOccasionFilter === occ ? '#fff' : '#7a6a58',
                        fontSize: 12,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      {OCCASION_EMOJI[occ]} {occ}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                gap: 14,
              }}
            >
              {filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  style={{
                    background: '#fff',
                    borderRadius: 14,
                    padding: 16,
                    cursor: 'pointer',
                    border: '2px solid',
                    borderColor: selectedItems.includes(item.id)
                      ? '#1e1a15'
                      : 'transparent',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                    transition: 'all 0.18s',
                    position: 'relative',
                    transform: selectedItems.includes(item.id)
                      ? 'translateY(-2px)'
                      : 'none',
                  }}
                >
                  {selectedItems.includes(item.id) && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        width: 20,
                        height: 20,
                        background: '#1e1a15',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 11,
                        color: '#fff',
                      }}
                    >
                      ✓
                    </div>
                  )}
                  <div
                    style={{
                      width: '100%',
                      height: 90,
                      background: item.color,
                      borderRadius: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 36,
                      marginBottom: 12,
                    }}
                  >
                    {item.emoji}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 'bold',
                      marginBottom: 4,
                    }}
                  >
                    {item.name}
                  </div>
                  <div
                    style={{ fontSize: 11, color: '#a09080', marginBottom: 8 }}
                  >
                    {item.category}
                  </div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {item.occasions.slice(0, 2).map((occ) => (
                      <span
                        key={occ}
                        style={{
                          fontSize: 10,
                          padding: '2px 7px',
                          background: '#f5f0ea',
                          borderRadius: 10,
                          color: '#7a6a58',
                        }}
                      >
                        {OCCASION_EMOJI[occ]} {occ}
                      </span>
                    ))}
                    {item.occasions.length > 2 && (
                      <span style={{ fontSize: 10, color: '#a09080' }}>
                        +{item.occasions.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Add Button */}
              <div
                onClick={() => setShowUpload(true)}
                style={{
                  background: '#fff',
                  borderRadius: 14,
                  padding: 16,
                  cursor: 'pointer',
                  border: '2px dashed #d8d0c4',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  minHeight: 200,
                  color: '#b0a090',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ fontSize: 32 }}>📸</div>
                <div
                  style={{ fontSize: 12, textAlign: 'center', lineHeight: 1.6 }}
                >
                  拍照新增
                  <br />
                  衣物
                </div>
              </div>
            </div>
          </>
        )}

        {/* ===== 搭配預覽 ===== */}
        {view === '搭配預覽' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 24,
              alignItems: 'start',
            }}
          >
            {/* Left: selection */}
            <div>
              <div style={{ fontSize: 13, color: '#7a6a58', marginBottom: 16 }}>
                從衣櫃點選單品來組合搭配 👆
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                }}
              >
                {SAMPLE_CLOTHES.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    style={{
                      background: '#fff',
                      borderRadius: 12,
                      padding: 12,
                      cursor: 'pointer',
                      border: '2px solid',
                      borderColor: selectedItems.includes(item.id)
                        ? '#c8602a'
                        : 'transparent',
                      boxShadow: '0 1px 8px rgba(0,0,0,0.05)',
                      transition: 'all 0.15s',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        flexShrink: 0,
                        background: item.color,
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 20,
                      }}
                    >
                      {item.emoji}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 'bold' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: 10, color: '#a09080' }}>
                        {item.category}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: preview */}
            <div style={{ position: 'sticky', top: 20 }}>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: 2,
                  color: '#a09080',
                  marginBottom: 14,
                }}
              >
                搭配預覽
              </div>
              <div
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  padding: 24,
                  minHeight: 300,
                  boxShadow: '0 2px 20px rgba(0,0,0,0.07)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {selectedClothes.length === 0 ? (
                  <div
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#c0b0a0',
                    }}
                  >
                    <div style={{ fontSize: 48, marginBottom: 12 }}>👗</div>
                    <div style={{ fontSize: 13 }}>選取衣物後顯示搭配</div>
                  </div>
                ) : (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 12,
                        marginBottom: 20,
                      }}
                    >
                      {selectedClothes.map((item) => (
                        <div key={item.id} style={{ textAlign: 'center' }}>
                          <div
                            style={{
                              width: 72,
                              height: 72,
                              background: item.color,
                              borderRadius: 12,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 30,
                              marginBottom: 6,
                            }}
                          >
                            {item.emoji}
                          </div>
                          <div
                            style={{
                              fontSize: 10,
                              color: '#7a6a58',
                              maxWidth: 72,
                            }}
                          >
                            {item.name}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Occasion tags of selected items */}
                    {(() => {
                      const allOcc = [
                        ...new Set(selectedClothes.flatMap((c) => c.occasions)),
                      ];
                      return (
                        <div style={{ marginBottom: 16 }}>
                          <div
                            style={{
                              fontSize: 11,
                              color: '#a09080',
                              marginBottom: 6,
                            }}
                          >
                            適合場合
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              gap: 6,
                              flexWrap: 'wrap',
                            }}
                          >
                            {allOcc.map((occ) => (
                              <span
                                key={occ}
                                style={{
                                  fontSize: 11,
                                  padding: '4px 10px',
                                  background: '#f5f0ea',
                                  borderRadius: 12,
                                  color: '#5a4a38',
                                }}
                              >
                                {OCCASION_EMOJI[occ]} {occ}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })()}

                    <div
                      style={{
                        background: '#f5f0ea',
                        borderRadius: 10,
                        padding: 14,
                        fontSize: 13,
                        color: '#5a4a38',
                        lineHeight: 1.6,
                      }}
                    >
                      💡 這套搭配色調和諧，建議可以參考 AI
                      推薦頁面獲得更多靈感！
                    </div>

                    <button
                      onClick={() => setSelectedItems([])}
                      style={{
                        marginTop: 14,
                        padding: '10px',
                        background: 'transparent',
                        border: '1px solid #d8d0c4',
                        borderRadius: 10,
                        fontSize: 12,
                        cursor: 'pointer',
                        color: '#7a6a58',
                      }}
                    >
                      清除選取
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===== AI 場合推薦 ===== */}
        {view === 'AI 場合推薦' && (
          <div>
            <div style={{ fontSize: 13, color: '#7a6a58', marginBottom: 24 }}>
              選擇今天的場合，AI 根據你的衣櫃為你量身推薦 ✨
            </div>

            {/* Occasion Picker */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 12,
                marginBottom: 32,
              }}
            >
              {OCCASIONS.map((occ) => (
                <button
                  key={occ}
                  onClick={() => {
                    setActiveOccasion(occ);
                    setExpandedCombo(null);
                  }}
                  style={{
                    padding: '20px 16px',
                    borderRadius: 16,
                    border: '2px solid',
                    borderColor: activeOccasion === occ ? '#c8602a' : '#e8e4de',
                    background: activeOccasion === occ ? '#c8602a' : '#fff',
                    color: activeOccasion === occ ? '#fff' : '#2a2118',
                    cursor: 'pointer',
                    fontSize: 14,
                    textAlign: 'center',
                    boxShadow:
                      activeOccasion === occ
                        ? '0 4px 20px rgba(200,96,42,0.3)'
                        : '0 2px 8px rgba(0,0,0,0.05)',
                    transition: 'all 0.2s',
                    transform:
                      activeOccasion === occ ? 'translateY(-2px)' : 'none',
                  }}
                >
                  <div style={{ fontSize: 28, marginBottom: 6 }}>
                    {OCCASION_EMOJI[occ]}
                  </div>
                  <div style={{ fontWeight: 'bold', letterSpacing: 1 }}>
                    {occ}
                  </div>
                </button>
              ))}
            </div>

            {/* Recommendations */}
            {currentSuggestion && (
              <div>
                <div
                  style={{
                    background: '#fff',
                    borderRadius: 16,
                    padding: 24,
                    marginBottom: 20,
                    boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ fontSize: 24 }}>
                      {currentSuggestion.icon}
                    </span>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 'bold' }}>
                        {activeOccasion} 穿搭建議
                      </div>
                      <div style={{ fontSize: 12, color: '#a09080' }}>
                        風格：{currentSuggestion.mood}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      background: '#f5f0ea',
                      borderRadius: 10,
                      padding: 14,
                      fontSize: 13,
                      color: '#5a4a38',
                      lineHeight: 1.7,
                    }}
                  >
                    💡 {currentSuggestion.tip}
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 16,
                  }}
                >
                  {currentSuggestion.combos.map((combo, i) => {
                    const items = SAMPLE_CLOTHES.filter((c) =>
                      combo.items.includes(c.id)
                    );
                    const isExpanded = expandedCombo === i;
                    return (
                      <div
                        key={i}
                        style={{
                          background: '#fff',
                          borderRadius: 16,
                          padding: 20,
                          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                          border: '2px solid',
                          borderColor: isExpanded ? '#c8602a' : 'transparent',
                          transition: 'all 0.2s',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 14,
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 'bold' }}>
                              方案 {i + 1}：{combo.name}
                            </div>
                            <div
                              style={{
                                fontSize: 11,
                                color: '#a09080',
                                marginTop: 2,
                              }}
                            >
                              {items.length} 件單品
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            gap: 10,
                            flexWrap: 'wrap',
                            marginBottom: 16,
                          }}
                        >
                          {items.map((item) => (
                            <div key={item.id} style={{ textAlign: 'center' }}>
                              <div
                                style={{
                                  width: 60,
                                  height: 60,
                                  background: item.color,
                                  borderRadius: 10,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: 24,
                                  marginBottom: 4,
                                }}
                              >
                                {item.emoji}
                              </div>
                              <div
                                style={{
                                  fontSize: 10,
                                  color: '#7a6a58',
                                  maxWidth: 60,
                                  lineHeight: 1.3,
                                }}
                              >
                                {item.name}
                              </div>
                            </div>
                          ))}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedItems(combo.items);
                            setView('搭配預覽');
                          }}
                          style={{
                            width: '100%',
                            padding: '10px',
                            background: '#1e1a15',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 10,
                            fontSize: 12,
                            cursor: 'pointer',
                            letterSpacing: 1,
                          }}
                        >
                          套用此搭配 →
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {!activeOccasion && (
              <div
                style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  color: '#b0a090',
                }}
              >
                <div style={{ fontSize: 52, marginBottom: 12 }}>👆</div>
                <div style={{ fontSize: 14 }}>請先選擇一個場合</div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
          }}
          onClick={() => setShowUpload(false)}
        >
          <div
            style={{
              background: '#fff',
              width: 400,
              borderRadius: 20,
              padding: 36,
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: 20, fontStyle: 'italic', marginBottom: 6 }}>
              新增衣物
            </div>
            <div style={{ fontSize: 13, color: '#a09080', marginBottom: 24 }}>
              上傳你的衣物照片
            </div>

            {[
              { icon: '📸', label: '拍照上傳', sub: '立即用相機拍攝' },
              { icon: '🖼️', label: '從相簿選取', sub: '選擇已有的照片' },
              { icon: '✏️', label: '手動輸入資訊', sub: '填寫衣物詳細資料' },
            ].map((opt) => (
              <div
                key={opt.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '14px 0',
                  borderBottom: '1px solid #f0ede8',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: 28 }}>{opt.icon}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 'bold' }}>
                    {opt.label}
                  </div>
                  <div style={{ fontSize: 12, color: '#a09080' }}>
                    {opt.sub}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', color: '#c0b0a0' }}>→</div>
              </div>
            ))}

            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 12, color: '#a09080', marginBottom: 10 }}>
                上傳後選擇場合標籤
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {OCCASIONS.map((occ) => (
                  <button
                    key={occ}
                    onClick={() =>
                      setAddingOccasions((prev) =>
                        prev.includes(occ)
                          ? prev.filter((o) => o !== occ)
                          : [...prev, occ]
                      )
                    }
                    style={{
                      padding: '5px 12px',
                      borderRadius: 16,
                      border: '1px solid',
                      borderColor: addingOccasions.includes(occ)
                        ? '#c8602a'
                        : '#d8d0c4',
                      background: addingOccasions.includes(occ)
                        ? '#c8602a'
                        : 'transparent',
                      color: addingOccasions.includes(occ) ? '#fff' : '#7a6a58',
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    {OCCASION_EMOJI[occ]} {occ}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setShowUpload(false);
                setAddingOccasions([]);
              }}
              style={{
                width: '100%',
                marginTop: 24,
                padding: '13px',
                background: '#1e1a15',
                color: '#fff',
                border: 'none',
                borderRadius: 12,
                fontSize: 14,
                cursor: 'pointer',
                letterSpacing: 1,
              }}
            >
              確認新增
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
