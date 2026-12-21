import type { ConfigData } from './config';

/** Ukrainian and English words for finding icons by meaning. */
const ICON_ALIASES: Record<string, string[]> = {
  Add: ['додати', 'плюс', 'створити', 'add'],
  Arrow: ['стрілка', 'назад', 'уперед', 'вперед', 'вгору', 'вниз', 'arrow'],
  Calendar: ['календар', 'дата', 'calendar'],
  Camera: ['камера', 'фото', 'знімок', 'camera'],
  Check: ['галочка', 'позначити', 'вибрати', 'check'],
  Clock: ['годинник', 'час', 'clock'],
  Cancel: ['закрити', 'хрестик', 'скасування', 'close', 'cancel'],
  Copy: ['копіювати', 'копія', 'copy'],
  Delete: ['видалити', 'кошик', 'delete', 'trash'],
  Download: ['скачати', 'завантажити', 'download'],
  Edit: ['редагувати', 'змінити', 'олівець', 'edit'],
  Favorite: ['обране', 'зірка', 'favorite'],
  Filter: ['фільтр', 'відбір', 'filter'],
  Help: ['допомога', 'питання', 'help'],
  Home: ['дім', 'головна', 'home'],
  Info: ['інформація', 'інфо', 'info'],
  Like: ['лайк', 'подобається', 'серце', 'like'],
  Link: ['посилання', 'ланцюжок', 'link'],
  Location: ['геолокація', 'місце', 'карта', 'location'],
  Lock: ['замок', 'закритий', 'безпека', 'lock'],
  Mail: ['пошта', 'лист', 'email', 'mail'],
  Menu: ['меню', 'бургер', 'menu'],
  Message: ['повідомлення', 'чат', 'листування', 'message'],
  Notification: ['сповіщення', 'дзвіночок', 'notification'],
  Pause: ['пауза', 'зупинити', 'pause'],
  Pen: ['редагувати', 'змінити', 'олівець', 'pen', 'edit'],
  Phone: ['телефон', 'дзвінок', 'phone'],
  Play: ['відтворити', 'грати', 'пуск', 'play'],
  Refresh: ['оновити', 'перезавантажити', 'refresh'],
  Search: ['пошук', 'шукати', 'лупа', 'знайти', 'search'],
  Settings: ['налаштування', 'шестерня', 'шестерінка', 'settings'],
  Share: ['поділитися', 'надіслати', 'share'],
  Trash: ['видалити', 'кошик', 'trash', 'delete'],
  Upload: ['завантажити', 'вивантажити', 'upload'],
  User: ['користувач', 'профіль', 'акаунт', 'user'],
  Video: ['відео', 'ролик', 'video'],
  Picture: ['зображення', 'картинка', 'фото', 'picture', 'image'],
  Image: ['зображення', 'картинка', 'фото', 'image', 'picture'],
  Wallet: ['гаманець', 'гаманець', 'гроші', 'wallet'],
  Money: ['гроші', 'оплата', 'гаманець', 'гаманець', 'money'],
  Hide: ['сховати', 'око', 'hide'],
  Show: ['показати', 'око', 'show'],
};

const aliasesCache = new Map<string, string[]>();

const getIconAliases = (name: string): string[] => {
  const cached = aliasesCache.get(name);
  if (cached) {
    return cached;
  }

  const baseName = name.replace(/^Icon\d+/, '');
  const aliases = new Set<string>();
  for (const [namePrefix, values] of Object.entries(ICON_ALIASES)) {
    if (baseName.startsWith(namePrefix)) {
      values.forEach((alias) => aliases.add(alias.toLocaleLowerCase()));
    }
  }
  const result = Array.from(aliases);
  aliasesCache.set(name, result);
  return result;
};

const searchTermsCache = new Map<string, string[]>();

const getSearchTerms = (name: string): string[] => {
  const cached = searchTermsCache.get(name);
  if (cached) {
    return cached;
  }

  const parts = name.split(/(?=[A-Z])/).filter(Boolean);
  const terms: string[] = [];
  for (let start = 0; start < parts.length; start++) {
    let term = '';
    for (let end = start; end < parts.length; end++) {
      term += parts[end];
      terms.push(term.toLocaleLowerCase());
    }
  }
  searchTermsCache.set(name, terms);
  return terms;
};

const getLevenshteinDistance = (query: string, term: string, maxDistance: number): number => {
  if (Math.abs(query.length - term.length) > maxDistance) {
    return maxDistance + 1;
  }

  let previous = Array.from({ length: term.length + 1 }, (_, index) => index);

  for (let queryIndex = 0; queryIndex < query.length; queryIndex++) {
    const current = [queryIndex + 1];
    let rowMinimum = current[0];

    for (let termIndex = 0; termIndex < term.length; termIndex++) {
      const distance = Math.min(
        previous[termIndex + 1] + 1,
        current[termIndex] + 1,
        previous[termIndex] + Number(query[queryIndex] !== term[termIndex]),
      );
      current.push(distance);
      rowMinimum = Math.min(rowMinimum, distance);
    }

    if (rowMinimum > maxDistance) {
      return maxDistance + 1;
    }
    previous = current;
  }

  return previous[term.length];
};

const getClosestDistance = (query: string, terms: string[], maxDistance: number): number => {
  let bestDistance = maxDistance + 1;
  for (const term of terms) {
    const distance = getLevenshteinDistance(query, term, Math.min(maxDistance, bestDistance));
    bestDistance = Math.min(bestDistance, distance);
  }
  return bestDistance;
};

const getMaxDistance = (queryLength: number): number => {
  if (queryLength <= 2) {
    return 0;
  }
  if (queryLength <= 4) {
    return 1;
  }
  return queryLength <= 10 ? 2 : 3;
};

export const filterIcons = (config: ConfigData[], query: string): ConfigData[] => {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) {
    return config;
  }

  const exactMatches = config
    .map(({ size, icons }) => ({
      size,
      icons: icons.filter(
        ({ name }) =>
          name.toLocaleLowerCase().includes(normalizedQuery) ||
          getIconAliases(name).some((alias) => alias.includes(normalizedQuery)),
      ),
    }))
    .filter(({ icons }) => icons.length > 0);
  if (exactMatches.length) {
    return exactMatches;
  }

  const maxDistance = getMaxDistance(normalizedQuery.length);
  if (maxDistance === 0) {
    return [];
  }

  let bestDistance = maxDistance + 1;
  const matchesBySize = new Map<ConfigData['size'], ConfigData['icons']>();

  for (const { size, icons } of config) {
    for (const icon of icons) {
      const distance = getClosestDistance(
        normalizedQuery,
        [...getSearchTerms(icon.name), ...getIconAliases(icon.name)],
        Math.min(maxDistance, bestDistance),
      );
      if (distance > bestDistance || distance > maxDistance) {
        continue;
      }
      if (distance < bestDistance) {
        bestDistance = distance;
        matchesBySize.clear();
      }
      const matches = matchesBySize.get(size) ?? [];
      matches.push(icon);
      matchesBySize.set(size, matches);
    }
  }

  return config.flatMap(({ size }) => {
    const icons = matchesBySize.get(size);
    return icons ? [{ size, icons }] : [];
  });
};
