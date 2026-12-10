import { Platform, type TextStyle } from 'react-native';

export const uiFont: TextStyle =
  Platform.OS === 'web'
    ? {
        fontFamily:
          '"Noto Sans CJK SC", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Apple Color Emoji", "Noto Color Emoji", sans-serif',
      }
    : {};
