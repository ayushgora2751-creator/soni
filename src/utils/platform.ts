// Platform and Responsive Dimensions
import { Platform, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const isWeb = Platform.OS === 'web';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

export const windowWidth = width;
export const windowHeight = height;

export const isSmallPhone = width < 375;
export const isTablet = width >= 768;
export const isDesktop = isWeb && width >= 1024;

export function responsiveValue<T>(mobile: T, tablet?: T, desktop?: T): T {
  if (isDesktop && desktop !== undefined) return desktop;
  if (isTablet && tablet !== undefined) return tablet;
  return mobile;
}
