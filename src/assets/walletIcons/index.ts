// Export wallet icon paths
// These can be used directly in img src attributes
// Images are automatically bundled as data URLs when package is installed
// @ts-expect-error - image imports handled by bundler
import starkeyIcon from './Starkey.png';
// @ts-expect-error - image imports handled by bundler
import ribbitIcon from './Ribbit.jpg';

export const WALLET_ICONS = {
  starkey: starkeyIcon,
  ribbit: ribbitIcon,
} as const;

export { starkeyIcon, ribbitIcon };
