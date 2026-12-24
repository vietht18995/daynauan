/**
 * Tổng hợp toàn bộ hướng dẫn nấu ăn cầm tay chỉ việc siêu chi tiết cho 67 công thức Việt Nam & Thế giới.
 */
import { GUIDES_VN_NORTH_CENTRAL } from './guides_vn_north_central.js';
import { GUIDES_VN_SOUTH_WORLD_ASIA } from './guides_vn_south_world_asia.js';
import { GUIDES_WESTERN_HOTPOT } from './guides_western_hotpot.js';
import { GUIDES_SOUPS_BBQ } from './guides_soups_bbq.js';

export const DETAILED_GUIDES = {
  ...GUIDES_VN_NORTH_CENTRAL,
  ...GUIDES_VN_SOUTH_WORLD_ASIA,
  ...GUIDES_WESTERN_HOTPOT,
  ...GUIDES_SOUPS_BBQ,
};
