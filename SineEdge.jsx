import React from 'react';

const SankeyEdge = ({ id, sourceX, sourceY, targetX, targetY, data = {} }) => {
  const {
    edgeMinHeight = 20,
    edgeMaxHeight = 80,
    color = 'rgba(5, 118, 110, 0.3)', // 调整为设计稿的浅青绿色透明度
  } = data;

  // 调整源和目标的 X 偏移，匹配设计稿的节点间距
  sourceX -= 2;
  targetX += 2;

  // 计算上下边的 Y 坐标
  const sourceTopY = sourceY - edgeMinHeight / 2;
  const sourceBottomY = sourceY + edgeMinHeight / 2;
  const targetTopY = targetY - edgeMaxHeight / 2;
  const targetBottomY = targetY + edgeMaxHeight / 2;

  // 调整曲率，让曲线更贴合设计稿的柔和弧度
  const curveStrength = 0.4;
  const cp1x = sourceX + (targetX - sourceX) * (0.35 - curveStrength * 0.05);
  const cp2x = sourceX + (targetX - sourceX) * (0.65 + curveStrength * 0.05);

  // 控制点 Y 偏移，优化上下弧度的自然感
  const offsetY = (targetX - sourceX) * curveStrength * 0.15;
  const cp1TopY = sourceTopY - offsetY;
  const cp2TopY = targetTopY + offsetY;
  const cp1BottomY = sourceBottomY - offsetY;
  const cp2BottomY = targetBottomY + offsetY;

  // 构建 SVG 路径
  const d = `
    M ${sourceX} ${sourceTopY}
    C ${cp1x} ${cp1TopY},
      ${cp2x} ${cp2TopY},
      ${targetX} ${targetTopY}
    L ${targetX} ${targetBottomY}
    C ${cp2x} ${cp2BottomY},
      ${cp1x} ${cp1BottomY},
      ${sourceX} ${sourceBottomY}
    Z
  `;

  return (
    <svg
      style={{
        position: 'absolute',
        overflow: 'visible',
        pointerEvents: 'none',
      }}
    >
      <path
        d={d}
        fill={color}
        fillOpacity="1" // 直接用颜色的透明度控制，更直观
      />
    </svg>
  );
};

export default SankeyEdge;
