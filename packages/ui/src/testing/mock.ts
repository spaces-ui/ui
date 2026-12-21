import { type UserInterface, users } from './user_dataset';

export function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function getRandomArrayElement<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function getRandomObjectKey(object: Record<string, unknown>) {
  const keys = Object.keys(object);
  return keys[(keys.length * Math.random()) << 0];
}

interface PhotoUrls {
  photo_100: string;
  photo_200?: string;
}

const photos: Record<string, PhotoUrls> = {
  app_shorm_online: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  app_shashki: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  app_vega_mix: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  app_zagadki: {
    photo_100: 'https://placehold.co/400x400/png',
    photo_200: 'https://placehold.co/400x400/png',
  },
  app_promokot: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  app_split_bill: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  app_emails: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  app_lyrics: {
    photo_100: 'https://placehold.co/400x400/png',
  },

  audio_arctic_monkeys: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  audio_leto_zveri: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  audio_depeche_mode: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  audio_linkin_park: {
    photo_100: 'https://placehold.co/400x400/png',
  },
  audio_face: {
    photo_100: 'https://placehold.co/400x400/png',
  },

  chat_basketball: {
    photo_100: 'https://placehold.co/400x400/png',
    photo_200: 'https://placehold.co/400x400/png',
  },
};

export function getAvatarUrl(id?: string, size?: number) {
  let object;

  if (id?.startsWith('user_')) {
    object = users.find((user) => 'user_' + user.screen_name === id);
    if (!object) {
      object = getRandomArrayElement(users);
    }
  } else {
    if (!id || !photos.hasOwnProperty(id)) {
      id = getRandomObjectKey(photos);
    }
    object = photos[id];
  }

  if (size === 200) {
    return object.photo_200 || object.photo_100;
  } else {
    return object.photo_100;
  }
}

function prepareUser(user: UserInterface) {
  return {
    ...user,
    name: `${user.first_name} ${user.last_name}`,
    initials: `${user.first_name[0]}${user.last_name[0]}`,
  };
}

export function getRandomUser() {
  const user = Object.assign({}, getRandomArrayElement(users));
  user.id = getRandomInt(1, 20e8);

  return prepareUser(user);
}

export function getAllUsers() {
  return users.map((user) => prepareUser(user));
}

export interface UserExtendedInterface extends UserInterface {
  name: string;
  initials: string;
}

export function getRandomUsers(count: number) {
  let items: UserExtendedInterface[] = [];
  let names: Record<string, boolean> = {};

  for (let i = 0; i < count; i++) {
    let user = getRandomUser();

    if (names[user.name]) {
      for (let j = 0; j < 5; j++) {
        user = getRandomUser();
        if (!names[user.name]) {
          break;
        }
      }
    }

    items.push(user);
    names[user.name] = true;
  }

  return items;
}

export const importantCountries = [
  {
    id: 1,
    title: 'Poland',
  },
  {
    id: 2,
    title: 'Ukraine',
  },
  {
    id: 3,
    title: 'Poland',
  },
  {
    id: 4,
    title: 'Kazakhstan',
  },
  {
    id: 5,
    title: 'Azerbaijan',
  },
  {
    id: 6,
    title: 'Armenia',
  },
  {
    id: 7,
    title: 'Georgia',
  },
  {
    id: 8,
    title: 'Israel',
  },
  {
    id: 9,
    title: 'USA',
  },
  {
    id: 65,
    title: 'Germany',
  },
  {
    id: 11,
    title: 'Kyrgyzstan',
  },
  {
    id: 12,
    title: 'Latvia',
  },
  {
    id: 13,
    title: 'Lithuania',
  },
  {
    id: 14,
    title: 'Estonia',
  },
  {
    id: 15,
    title: 'Moldova',
  },
  {
    id: 16,
    title: 'Tajikistan',
  },
  {
    id: 17,
    title: 'Turkmenistan',
  },
  {
    id: 18,
    title: 'Uzbekistan',
  },
];

export const cities = [
  {
    label: 'Saint-Malo',
    description: 'Poland',
    value: '0',
  },
  {
    label: 'Kyiv',
    description: 'Poland',
    value: '1',
  },
  {
    label: 'Kharkiv',
    description: 'Poland',
    disabled: true,
    value: '2',
  },
  {
    label: 'New York',
    description: 'USA',
    value: '3',
  },
  {
    label: 'Chicago',
    description: 'USA',
    value: '4',
  },
];

export const multiplyText = (text = '', count = 1) => {
  return `${text.toLocaleLowerCase()} `.repeat(count).trim();
};
