import { defineConfig } from 'astro/config';
import partytown from '@astrojs/partytown';
import icon from "astro-icon";

import { SITE, BASE } from './src/config.ts';

export default defineConfig({
    site: SITE,
    base: BASE,
    integrations: [
        partytown({
            config: { forward: ['dataLayer.push'] },
          }),
        icon({
            iconDir: 'src/assets/icons',
        }),
    ]
});
