import { css } from '@emotion/react';

export const glassCard = css`
  background: rgba(255, 255, 255, 0.58);
  backdrop-filter: blur(22px) saturate(185%);
  -webkit-backdrop-filter: blur(22px) saturate(185%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow:
    0 12px 32px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
`;

export const glassCardHover = css`
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  &:hover {
    transform: translateY(-2px);
    background: rgba(255, 255, 255, 0.72);
    box-shadow:
      0 18px 40px rgba(26, 67, 191, 0.12),
      inset 0 1px 0 rgba(255, 255, 255, 0.95);
  }
`;

export const glassHero = css`
  background: linear-gradient(
    135deg,
    rgba(26, 67, 191, 0.78) 0%,
    rgba(37, 99, 235, 0.68) 55%,
    rgba(67, 56, 202, 0.74) 100%
  );
  backdrop-filter: blur(28px) saturate(200%);
  -webkit-backdrop-filter: blur(28px) saturate(200%);
  border: 1px solid rgba(255, 255, 255, 0.42);
  box-shadow:
    0 24px 48px rgba(26, 67, 191, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 0.52);
`;

export const glassModal = css`
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(28px) saturate(190%);
  -webkit-backdrop-filter: blur(28px) saturate(190%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow:
    0 28px 64px rgba(15, 23, 42, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
`;

export const glassPill = css`
  background: rgba(255, 255, 255, 0.62);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow:
    0 4px 12px rgba(15, 23, 42, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
`;

export const glassPrimaryBtn = css`
  background: linear-gradient(135deg, rgba(26, 67, 191, 0.92) 0%, rgba(37, 99, 235, 0.88) 100%);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow:
    0 8px 20px rgba(26, 67, 191, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  &:hover {
    transform: translateY(-1px);
    box-shadow:
      0 10px 24px rgba(26, 67, 191, 0.34),
      inset 0 1px 0 rgba(255, 255, 255, 0.45);
  }
`;

export const liquidGlassSurface = css`
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.68) 0%,
    rgba(255, 255, 255, 0.34) 55%,
    rgba(255, 255, 255, 0.52) 100%
  );
  backdrop-filter: blur(24px) saturate(200%);
  -webkit-backdrop-filter: blur(24px) saturate(200%);
  border: 1px solid rgba(255, 255, 255, 0.82);
  box-shadow:
    0 12px 32px rgba(15, 23, 42, 0.1),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(255, 255, 255, 0.35);
`;

export const liquidGlassDock = css`
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.72) 0%,
    rgba(255, 255, 255, 0.54) 100%
  );
  backdrop-filter: blur(30px) saturate(210%);
  -webkit-backdrop-filter: blur(30px) saturate(210%);
  border: 1px solid rgba(255, 255, 255, 0.88);
  box-shadow:
    0 14px 36px rgba(15, 23, 42, 0.16),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.96),
    inset 0 -1px 0 rgba(255, 255, 255, 0.4);
`;

export const liquidGlassPill = css`
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.72) 0%,
    rgba(255, 255, 255, 0.46) 100%
  );
  backdrop-filter: blur(18px) saturate(190%);
  -webkit-backdrop-filter: blur(18px) saturate(190%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow:
    0 6px 16px rgba(15, 23, 42, 0.1),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.95);
`;
