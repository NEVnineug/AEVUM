/** Фото продуктів лінійки AEVUM: main — головне (перший екран, картки), detail — друге (огляд). */
import edge from '../assets/images/product-edge.jpg';
import edgePro from '../assets/images/product-edge-pro.jpg';
import edgeProLine from '../assets/images/product-edge-pro-line.jpg';
import cutPro from '../assets/images/product-cut-pro.jpg';
import cutProDetail from '../assets/images/product-cut-pro-detail.jpg';

export const productImages = {
  edge: { main: edge, detail: edge },
  'edge-pro': { main: edgePro, detail: edgeProLine },
  'cut-pro': { main: cutPro, detail: cutProDetail },
} as const;

export type ProductId = keyof typeof productImages;
