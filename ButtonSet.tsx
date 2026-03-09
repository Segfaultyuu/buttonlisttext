/**
 * ButtonSet — Component Set Showcase
 *
 * Mirrors the Figma component set structure:
 *   Status × Type × Variant × Radius × Icon × Size
 */

import React from 'react';
import { Button } from './Button';
import type { ButtonRadius, ButtonIconPos, ButtonSize, ButtonStatus } from './Button';

// ─── Tokens for section labels ────────────────────────────────────────────────

const STATUSES: ButtonStatus[]   = ['default', 'hover', 'disabled'];
const RADII   : ButtonRadius[]   = [16, 8, 4];
const ICONS   : ButtonIconPos[]  = ['none', 'left', 'right'];
const SIZES   : ButtonSize[]     = [48, 40, 32, 28, 24];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontSize: 11,
      fontFamily: "'Roboto', sans-serif",
      color: 'var(--color-text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
    }}>
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 style={{
      fontSize: 13,
      fontFamily: "'Roboto', sans-serif",
      fontWeight: 600,
      color: 'var(--color-text-secondary)',
      margin: '32px 0 12px',
      borderBottom: '1px solid var(--color-border)',
      paddingBottom: 8,
    }}>
      {children}
    </h3>
  );
}

function GroupTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 style={{
      fontSize: 11,
      fontFamily: "'Roboto', sans-serif",
      fontWeight: 600,
      color: 'var(--color-text-tertiary)',
      margin: '24px 0 10px',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
    }}>
      {children}
    </h4>
  );
}

// ─── Row: all statuses for one configuration ──────────────────────────────────

function StatusRow({
  label,
  btnType,
  variant,
  radius,
  iconPos,
  size,
}: {
  label    : string;
  btnType  : 'primary' | 'secondary';
  variant  : 'filled' | 'outlined';
  radius   : ButtonRadius;
  iconPos  : ButtonIconPos;
  size     : ButtonSize;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Label>{label}</Label>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        {STATUSES.map(status => (
          <div key={status} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <Button
              btnType={btnType}
              variant={variant}
              radius={radius}
              iconPos={iconPos}
              size={size}
              label="Button"
              forceState={status}
            />
            <Label>{status}</Label>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main ButtonSet ───────────────────────────────────────────────────────────

export function ButtonSet() {
  return (
    <div style={{
      backgroundColor: 'var(--color-surface-1)',
      color: 'var(--color-text-primary)',
      fontFamily: "'Roboto', sans-serif",
      padding: 48,
      minHeight: '100vh',
    }}>

      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 4 }}>Button Component Set</h1>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: 14, marginBottom: 40 }}>
        Type × Variant × Status × Radius × Icon × Size
      </p>

      {/* ══ TYPE × VARIANT × STATUS ══════════════════════════════════════════ */}
      <SectionTitle>Type × Variant × Status</SectionTitle>

      {(['primary', 'secondary'] as const).map(type => (
        <div key={type}>
          <GroupTitle>{type}</GroupTitle>
          <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
            {(['filled', 'outlined'] as const).map(variant => (
              <StatusRow
                key={variant}
                label={variant}
                btnType={type}
                variant={variant}
                radius={8}
                iconPos="none"
                size={40}
              />
            ))}
          </div>
        </div>
      ))}

      {/* ══ ROUNDED CORNER ═══════════════════════════════════════════════════ */}
      <SectionTitle>Rounded Corner</SectionTitle>
      <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
        {RADII.map(r => (
          <div key={r} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Label>radius {r}</Label>
            <div style={{ display: 'flex', gap: 12 }}>
              <Button label="Button" radius={r} btnType="primary"   variant="filled"   size={40} />
              <Button label="Button" radius={r} btnType="primary"   variant="outlined" size={40} />
              <Button label="Button" radius={r} btnType="secondary" variant="filled"   size={40} />
              <Button label="Button" radius={r} btnType="secondary" variant="outlined" size={40} />
            </div>
          </div>
        ))}
      </div>

      {/* ══ ICON ═════════════════════════════════════════════════════════════ */}
      <SectionTitle>Icon Position</SectionTitle>
      <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
        {ICONS.map(pos => (
          <div key={pos} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Label>{pos === 'none' ? 'no icon' : `${pos} icon`}</Label>
            <div style={{ display: 'flex', gap: 12 }}>
              <Button label="Button" iconPos={pos} btnType="primary"   variant="filled"   size={40} />
              <Button label="Button" iconPos={pos} btnType="primary"   variant="outlined" size={40} />
              <Button label="Button" iconPos={pos} btnType="secondary" variant="filled"   size={40} />
              <Button label="Button" iconPos={pos} btnType="secondary" variant="outlined" size={40} />
            </div>
          </div>
        ))}
      </div>

      {/* ══ SIZE ═════════════════════════════════════════════════════════════ */}
      <SectionTitle>Button Size</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {SIZES.map(sz => (
          <div key={sz} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Label>size {sz}</Label>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <Button label="Button" size={sz} btnType="primary"   variant="filled"   iconPos="none"  />
              <Button label="Button" size={sz} btnType="primary"   variant="filled"   iconPos="left"  />
              <Button label="Button" size={sz} btnType="primary"   variant="filled"   iconPos="right" />
              <Button label="Button" size={sz} btnType="primary"   variant="outlined" iconPos="none"  />
              <Button label="Button" size={sz} btnType="secondary" variant="filled"   iconPos="none"  />
              <Button label="Button" size={sz} btnType="secondary" variant="outlined" iconPos="none"  />
            </div>
          </div>
        ))}
      </div>

      {/* ══ FULL MATRIX (primary filled) ═════════════════════════════════════ */}
      <SectionTitle>Full Matrix — Primary Filled</SectionTitle>
      {SIZES.map(sz => (
        <div key={sz} style={{ marginBottom: 24 }}>
          <GroupTitle>Size {sz}</GroupTitle>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            {RADII.map(r =>
              ICONS.map(pos =>
                STATUSES.map(st => (
                  <div
                    key={`${sz}-${r}-${pos}-${st}`}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
                  >
                    <Button
                      label="Button"
                      size={sz}
                      radius={r}
                      iconPos={pos}
                      btnType="primary"
                      variant="filled"
                      forceState={st}
                    />
                    <Label>r{r} · {pos} · {st}</Label>
                  </div>
                ))
              )
            )}
          </div>
        </div>
      ))}

      {/* ══ FULL MATRIX (primary outlined) ═══════════════════════════════════ */}
      <SectionTitle>Full Matrix — Primary Outlined</SectionTitle>
      {SIZES.map(sz => (
        <div key={sz} style={{ marginBottom: 24 }}>
          <GroupTitle>Size {sz}</GroupTitle>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            {RADII.map(r =>
              ICONS.map(pos =>
                STATUSES.map(st => (
                  <div
                    key={`${sz}-${r}-${pos}-${st}`}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
                  >
                    <Button
                      label="Button"
                      size={sz}
                      radius={r}
                      iconPos={pos}
                      btnType="primary"
                      variant="outlined"
                      forceState={st}
                    />
                    <Label>r{r} · {pos} · {st}</Label>
                  </div>
                ))
              )
            )}
          </div>
        </div>
      ))}

      {/* ══ FULL MATRIX (secondary filled) ═══════════════════════════════════ */}
      <SectionTitle>Full Matrix — Secondary Filled</SectionTitle>
      {SIZES.map(sz => (
        <div key={sz} style={{ marginBottom: 24 }}>
          <GroupTitle>Size {sz}</GroupTitle>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            {RADII.map(r =>
              ICONS.map(pos =>
                STATUSES.map(st => (
                  <div
                    key={`${sz}-${r}-${pos}-${st}`}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
                  >
                    <Button
                      label="Button"
                      size={sz}
                      radius={r}
                      iconPos={pos}
                      btnType="secondary"
                      variant="filled"
                      forceState={st}
                    />
                    <Label>r{r} · {pos} · {st}</Label>
                  </div>
                ))
              )
            )}
          </div>
        </div>
      ))}

      {/* ══ FULL MATRIX (secondary outlined) ═════════════════════════════════ */}
      <SectionTitle>Full Matrix — Secondary Outlined</SectionTitle>
      {SIZES.map(sz => (
        <div key={sz} style={{ marginBottom: 24 }}>
          <GroupTitle>Size {sz}</GroupTitle>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            {RADII.map(r =>
              ICONS.map(pos =>
                STATUSES.map(st => (
                  <div
                    key={`${sz}-${r}-${pos}-${st}`}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
                  >
                    <Button
                      label="Button"
                      size={sz}
                      radius={r}
                      iconPos={pos}
                      btnType="secondary"
                      variant="outlined"
                      forceState={st}
                    />
                    <Label>r{r} · {pos} · {st}</Label>
                  </div>
                ))
              )
            )}
          </div>
        </div>
      ))}

    </div>
  );
}

export default ButtonSet;
