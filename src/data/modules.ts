// import dungeonBuilderImg from '@site/src/assets/dungeon-builder.jpg';
import triggersImg from '@site/docs/premium-modules/triggers/img/triggers-config.png';
import statusEffectsImg from '@site/docs/premium-modules/status-effects/img/status-effects.png';
import clipboardImg from '@site/docs/premium-modules/clipboard/img/clipboard-tokens.png';
import pickyUiImg from '@site/docs/premium-modules/picky-ui/img/picky-ui.png';
import comprehensiveKeybindsImg from '@site/docs/premium-modules/comprehensive-keybinds/img/keybindings.png';

import convenientEffectsImg from '@site/docs/free-modules/convenient-effects/img/convenient-effects-app.png';
import effectsPanelImg from '@site/docs/free-modules/effects-panel/img/effects-panel.png';
import droppablesImg from '@site/docs/free-modules/droppables/img/droppables.gif';
import notificationsImg from '@site/docs/free-modules/notifications/img/notifications.png';
import chatPinsImg from '@site/docs/free-modules/chat-pins/img/chat-pins.png';
import pocketChangeImg from '@site/docs/free-modules/pocket-change/img/generate-currency.png';
import effectsToChatImg from '@site/docs/free-modules/effects-to-chat/img/showcase.png';
import hiddenTokenEffectsImg from '@site/docs/free-modules/hidden-token-effects/img/hidden-token-effects.png';
import obviousSettingsImg from '@site/docs/free-modules/obvious-settings/img/showcase.png';

export type ModuleTier = 'Early Access' | 'Supporter' | 'Free';

export interface ModuleItem {
  id: string;
  name: string;
  description: string;
  tier: ModuleTier;
  docPath: string;
  foundryUrl: string;
  image: string;
  imagePosition?: string;
}

export const PATREON_URL = 'https://www.patreon.com/dfreds';
export const DISCORD_URL = 'https://discord.gg/Wq8AEV9bWb';
export const GITHUB_URL = 'https://github.com/DFreds';

export const PREMIUM_MODULES: ModuleItem[] = [
  // {
  //   id: 'dungeon-builder',
  //   name: 'Dungeon Builder',
  //   description:
  //     'Adds scene drawing tools that edit Foundry walls directly. Paint organic caves with a brush or draw rooms with shapes, then click any wall to place doors or windows.',
  //   tier: 'Early Access',
  //   docPath: '/premium-modules/dungeon-builder/',
  //   foundryUrl: 'https://foundryvtt.com/packages/dfreds-dungeon-builder',
  //   image: dungeonBuilderImg,
  //   imagePosition: 'center center',
  // },
  {
    id: 'triggers',
    name: 'Triggers',
    description:
      'Build game automation through a visual interface without writing macros. Watch for document, combat, status, or token events, filter with conditions, and run actions.',
    tier: 'Supporter',
    docPath: '/premium-modules/triggers/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-triggers',
    image: triggersImg,
    imagePosition: 'center top',
  },
  {
    id: 'status-effects',
    name: 'Status Effects',
    description:
      'Take full control over which status effects appear on the token HUD. Create custom statuses, edit existing ones, duplicate entries, and drag-and-drop to reorder them.',
    tier: 'Supporter',
    docPath: '/premium-modules/status-effects/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-status-effects',
    image: statusEffectsImg,
    imagePosition: 'center center',
  },
  {
    id: 'clipboard',
    name: 'Clipboard',
    description:
      'Keeps a searchable history of copied tokens, tiles, walls, lights, sounds, and other layer objects. Paste back any entry individually or all at once, even across scenes.',
    tier: 'Supporter',
    docPath: '/premium-modules/clipboard/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-clipboard',
    image: clipboardImg,
    imagePosition: 'center top',
  },
  {
    id: 'picky-ui',
    name: 'Picky UI',
    description:
      'Choose exactly which HUD buttons, sidebar directories, scene controls, and interface panels stay visible. Preferences are saved per player and per game system.',
    tier: 'Supporter',
    docPath: '/premium-modules/picky-ui/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-picky-ui',
    image: pickyUiImg,
    imagePosition: 'center top',
  },
  {
    id: 'comprehensive-keybinds',
    name: 'Comprehensive Keybinds',
    description:
      'Adds rebindable keybindings for switching scene controls, selecting tools, jumping between sidebar directories, changing chat modes, and closing windows.',
    tier: 'Supporter',
    docPath: '/premium-modules/comprehensive-keybinds/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-comprehensive-keybinds',
    image: comprehensiveKeybindsImg,
    imagePosition: 'center top',
  },
];

export const FREE_MODULES: ModuleItem[] = [
  {
    id: 'convenient-effects',
    name: 'Convenient Effects',
    description:
      'Collects toggleable active effects in their own sidebar directory so applying or removing effects takes one click. Ships with pre-built sets for dnd5e and sw5e.',
    tier: 'Free',
    docPath: '/free-modules/convenient-effects/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-convenient-effects',
    image: convenientEffectsImg,
    imagePosition: 'center top',
  },
  {
    id: 'effects-panel',
    name: 'Effects Panel',
    description:
      'Displays active, disabled, and passive effects for the selected token in the top-right corner of the canvas. Inspect descriptions, durations, and edit without opening a sheet.',
    tier: 'Free',
    docPath: '/free-modules/effects-panel/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-effects-panel',
    image: effectsPanelImg,
    imagePosition: 'center top',
  },
  {
    id: 'droppables',
    name: 'Droppables',
    description:
      'Drop entire folders of actors or journal notes onto the canvas at once, or drag local images, audio, and JSON files directly onto the canvas or sidebar to upload and create documents.',
    tier: 'Free',
    docPath: '/free-modules/droppables/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-droppables',
    image: droppablesImg,
    imagePosition: 'center center',
  },
  {
    id: 'notifications',
    name: 'Notifications',
    description:
      'Replaces Foundry default notifications automatically while adding clickable action buttons, message muting, and a sidebar history log so missed alerts are never lost.',
    tier: 'Free',
    docPath: '/free-modules/notifications/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-notifications',
    image: notificationsImg,
    imagePosition: 'center center',
  },
  {
    id: 'chat-pins',
    name: 'Chat Pins',
    description:
      'Right-click any chat message to pin it into a separate Chat Pin Log. Jump back to the original message at any time, and keep pinned items safe even when flushing chat.',
    tier: 'Free',
    docPath: '/free-modules/chat-pins/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-chat-pins',
    image: chatPinsImg,
    imagePosition: 'center top',
  },
  {
    id: 'pocket-change',
    name: 'Pocket Change',
    description:
      'Automatically rolls and writes currency onto actors when their tokens are dropped on the canvas. Ships ready to use for dnd5e and adapts to any game system.',
    tier: 'Free',
    docPath: '/free-modules/pocket-change/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-pocket-change',
    image: pocketChangeImg,
    imagePosition: 'center center',
  },
  {
    id: 'effects-to-chat',
    name: 'Effects to Chat',
    description:
      'Posts clean chat updates whenever an active effect is added to, removed from, or expires on an actor, with configurable descriptions and role visibility.',
    tier: 'Free',
    docPath: '/free-modules/effects-to-chat/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-effects-to-chat',
    image: effectsToChatImg,
    imagePosition: 'center top',
  },
  {
    id: 'hidden-token-effects',
    name: 'Hidden Token Effects',
    description:
      'Keeps secret conditions off enemy tokens by hiding effect icons from users who lack the configured ownership level, while keeping overlay effects visible.',
    tier: 'Free',
    docPath: '/free-modules/hidden-token-effects/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-hidden-token-effects',
    image: hiddenTokenEffectsImg,
    imagePosition: 'center center',
  },
  {
    id: 'obvious-settings',
    name: 'Obvious Settings',
    description:
      'Marks every option in Foundry settings with a world or client scope icon and flags settings that differ from their default value so troubleshooting is effortless.',
    tier: 'Free',
    docPath: '/free-modules/obvious-settings/',
    foundryUrl: 'https://foundryvtt.com/packages/dfreds-obvious-settings',
    image: obviousSettingsImg,
    imagePosition: 'center top',
  },
];
