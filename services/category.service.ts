import { axiosInstance } from '@/api/axios';
import { Category } from '@/types';

// Helper to remove Vietnamese accents and generate slug
function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function mapCategory(cat: { id: string; name: string }): Category {
  const name = cat.name;
  let slug = slugify(name);
  let icon = 'FolderTree';

  if (name.includes('Tất cả')) {
    slug = 'tat-ca';
    icon = 'Sparkles';
  } else if (name.includes('Mẹo dân gian') || name.includes('Mẹo Việt')) {
    slug = 'dan-gian';
    icon = 'Scroll';
  } else if (name.includes('Nấu ăn')) {
    slug = 'nau-an';
    icon = 'Utensils';
  } else if (name.includes('Sức khỏe')) {
    slug = 'suc-khoe';
    icon = 'HeartPulse';
  } else if (name.includes('Gia đình')) {
    slug = 'gia-dinh';
    icon = 'Home';
  } else if (name.includes('Làm vườn')) {
    slug = 'lam-vuon';
    icon = 'Leaf';
  } else if (name.includes('Điện nước')) {
    slug = 'dien-nuoc';
    icon = 'Droplet';
  } else if (name.includes('Công nghệ')) {
    slug = 'cong-nghe';
    icon = 'Cpu';
  } else if (name.includes('Xe cộ')) {
    slug = 'xe-co';
    icon = 'Car';
  } else if (name.includes('Đồ điện tử')) {
    slug = 'do-dien-tu';
    icon = 'Tv';
  } else if (name.includes('Tiết kiệm')) {
    slug = 'tiet-kiem';
    icon = 'Coins';
  } else if (name.includes('Học tập') || name.includes('học tập')) {
    slug = 'hoc-tap';
    icon = 'GraduationCap';
  } else if (name.includes('Văn phòng') || name.includes('văn phòng')) {
    slug = 'van-phong';
    icon = 'Briefcase';
  }

  return {
    id: cat.id,
    name,
    slug,
    icon,
  };
}

export const CategoryService = {
  async getCategories(): Promise<Category[]> {
    const response = await axiosInstance.get<{ id: string; name: string }[]>('/categories/list');
    const mapped = response.data.map(mapCategory);
    return [
      { id: 'cat_all', name: 'Tất cả', slug: 'tat-ca', icon: 'Sparkles' },
      ...mapped
    ];
  }
};
