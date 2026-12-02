import api from './api';
import { EventItem, Artist } from '../types';

const resolveMediaUrl = (url?: string | null): string | null => {
  if (!url) return null;
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  const baseOrigin = api.defaults.baseURL?.replace(/\/api\/?$/, '') || '';
  const normalizedPath = url.startsWith('/') ? url : `/${url}`;
  return `${baseOrigin}${normalizedPath}`;
};

export const formatEventDate = (dateStr?: string): string => {
  if (!dateStr) return 'Segera Hadir';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const dateFormatted = d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const timeFormatted = d.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${dateFormatted} - ${timeFormatted} WIB`;
};

export const formatPrice = (price: number): string => {
  return 'Rp ' + Number(price || 0).toLocaleString('id-ID');
};

export const eventService = {
  getEvents: async (): Promise<EventItem[]> => {
    const response = await api.get('/events');
    const resData = response.data;
    const rawEvents: any[] = Array.isArray(resData)
      ? resData
      : Array.isArray(resData?.data)
      ? resData.data
      : [];

    return rawEvents.map((evt) => {
      const categories = evt.ticketCategories || evt.ticketTypes || [];
      const prices = categories
        .map((c: any) => Number(c.price))
        .filter((p: number) => !isNaN(p) && p > 0);
      const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
      const validPoster = resolveMediaUrl(evt.poster || evt.imageUrl);

      return {
        id: evt.id,
        artistId: evt.artistId,
        title: evt.title,
        description: evt.description,
        location: evt.location || '',
        date: evt.date,
        eventDate: evt.eventDate || evt.date,
        formattedDate: formatEventDate(evt.eventDate || evt.date),
        formattedPrice: minPrice > 0 ? `Dari ${formatPrice(minPrice)}` : 'Segera Hadir',
        rawPrice: minPrice,
        imageUrl: validPoster,
        poster: validPoster,
        status: evt.status,
        artist: evt.artist
          ? {
              ...evt.artist,
              photo: resolveMediaUrl(evt.artist.photo),
            }
          : undefined,
        ticketCategories: categories,
        ticketTypes: categories,
      };
    });
  },

  getEventById: async (id: string): Promise<EventItem> => {
    const response = await api.get(`/events/${id}`);
    const evt = response.data?.data || response.data;

    if (!evt || !evt.id) {
      throw new Error('Konser tidak ditemukan');
    }

    const categories = evt.ticketCategories || evt.ticketTypes || [];
    const validPoster = resolveMediaUrl(evt.poster || evt.imageUrl);

    return {
      id: evt.id,
      artistId: evt.artistId,
      title: evt.title,
      description: evt.description,
      location: evt.location || '',
      date: evt.date,
      eventDate: evt.eventDate || evt.date,
      formattedDate: formatEventDate(evt.eventDate || evt.date),
      imageUrl: validPoster,
      poster: validPoster,
      status: evt.status,
      artist: evt.artist
        ? {
            ...evt.artist,
            photo: resolveMediaUrl(evt.artist.photo),
          }
        : undefined,
      ticketCategories: categories,
      ticketTypes: categories,
    };
  },

  getArtists: async (): Promise<Artist[]> => {
    const response = await api.get('/artists');
    const resData = response.data;
    const rawArtists: any[] = Array.isArray(resData)
      ? resData
      : Array.isArray(resData?.data)
      ? resData.data
      : [];

    return rawArtists.map((a) => ({
      id: a.id,
      name: a.name,
      description: a.description || undefined,
      genre: a.genre || undefined,
      photo: resolveMediaUrl(a.photo),
    }));
  },
};
