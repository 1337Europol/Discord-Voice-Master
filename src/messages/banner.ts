import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AttachmentBuilder, MediaGalleryBuilder, MediaGalleryItemBuilder } from 'discord.js';
import { config } from '@/config';

const name = 'banniere.gif';
const bytes = config.banner.url ? undefined : readFileSync(join(import.meta.dir, '..', '..', 'assets', name));

export const bannerGallery = () => new MediaGalleryBuilder()
    .addItems(new MediaGalleryItemBuilder().setURL(config.banner.url ?? `attachment://${name}`));

export const bannerFiles = () => bytes ? [new AttachmentBuilder(bytes, { name })] : [];
