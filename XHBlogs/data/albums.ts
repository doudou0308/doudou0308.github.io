// 🛡️ 本文件由 XingHuiSama 控制台自动生成，请勿手动修改
export interface Photo { url: string; caption?: string; }
export interface Album { id: string; title: string; description: string; cover: string; date: string; photos: Photo[]; }

const minecraftPhoto = '/images/photowall/minecraft-group-photo.webp';

export const albums: Album[] = [
  {
    id: 'minecraft-group-photo',
    title: 'Minecraft 合照',
    description: 'Minecraft 里的玩家合影。',
    cover: minecraftPhoto,
    date: '2020.03',
    photos: [
      { url: minecraftPhoto, caption: 'Minecraft 玩家合影' },
    ],
  },
];