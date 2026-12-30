import { Platform, type TextStyle } from 'react-native';

/**
 * UI chrome: titles, labels, numbers — monospace (Claude Code terminal feel).
 * CJK glyphs fall back to system Chinese fonts in the stack.
 */
export const monoFont: TextStyle =
  Platform.OS === 'web'
    ? {
        fontFamily:
          'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "Microsoft YaHei", monospace',
      }
    : Platform.OS === 'ios'
      ? { fontFamily: 'Menlo' }
      : { fontFamily: 'monospace' };

/** Chinese body copy — readable sans, not mono. */
export const bodyFont: TextStyle =
  Platform.OS === 'web'
    ? {
        fontFamily:
          '"Noto Sans CJK SC", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Apple Color Emoji", "Noto Color Emoji", sans-serif',
      }
    : Platform.OS === 'ios'
      ? { fontFamily: 'PingFang SC' }
      : {};

/** @deprecated Prefer bodyFont or monoFont. Kept for older call sites. */
export const uiFont = bodyFont;
