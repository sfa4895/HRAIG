import api from './api';
import { useTranslation } from 'react-i18next';

export interface Institution {
  _id: string;
  name: string;
  type: string;
  location: {
    region: string;
    district: string;
    address: string;
    coordinates: [number, number];
  };
  capacity: number;
  ownership: 'state' | 'private';
  programs: string[];
  facilities: string[];
  contact: {
    phone: string;
    email: string;
    website?: string;
  };
  statistics: {
    employmentRate: number;
    graduateCount: number;
  };
  image?: string;
}

const getTranslatedInstitutions = (t: any) => {
  return [
    {
      _id: '1',
      name: t('data.institutions.tashkentStateTechnical.name'),
      type: t('data.institutions.tashkentStateTechnical.type'),
      location: {
        region: 'Tashkent',
        district: 'Yunusabad',
        address: '2 Universitetskaya St, Tashkent',
        coordinates: [41.311081, 69.240562] as [number, number]
      },
      capacity: 15000,
      ownership: 'state' as const,
      programs: t('data.institutions.tashkentStateTechnical.programs', { returnObjects: true }) as string[],
      facilities: t('data.institutions.tashkentStateTechnical.facilities', { returnObjects: true }) as string[],
      contact: {
        phone: '+998 71 123 4567',
        email: 'info@tstu.uz',
        website: 'https://tstu.uz'
      },
      statistics: {
        employmentRate: 85,
        graduateCount: 2500
      },
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400'
    },
    {
      _id: '2',
      name: t('data.institutions.samarkandEconomics.name'),
      type: t('data.institutions.samarkandEconomics.type'),
      location: {
        region: 'Samarkand',
        district: 'Central',
        address: '9 Shohruh St, Samarkand',
        coordinates: [39.627012, 66.975496] as [number, number]
      },
      capacity: 8000,
      ownership: 'state' as const,
      programs: t('data.institutions.samarkandEconomics.programs', { returnObjects: true }) as string[],
      facilities: t('data.institutions.samarkandEconomics.facilities', { returnObjects: true }) as string[],
      contact: {
        phone: '+998 66 234 5678',
        email: 'info@sies.uz'
      },
      statistics: {
        employmentRate: 78,
        graduateCount: 1200
      },
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400'
    },
    {
      _id: '3',
      name: t('data.institutions.bukharaEngineering.name'),
      type: t('data.institutions.bukharaEngineering.type'),
      location: {
        region: 'Bukhara',
        district: 'Central',
        address: '15 Mustaqillik St, Bukhara',
        coordinates: [39.768169, 64.422512] as [number, number]
      },
      capacity: 6000,
      ownership: 'state' as const,
      programs: t('data.institutions.bukharaEngineering.programs', { returnObjects: true }) as string[],
      facilities: t('data.institutions.bukharaEngineering.facilities', { returnObjects: true }) as string[],
      contact: {
        phone: '+998 65 345 6789',
        email: 'info@beti.uz'
      },
      statistics: {
        employmentRate: 82,
        graduateCount: 800
      },
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400'
    },
    {
      _id: '4',
      name: t('data.institutions.andijanMachineBuilding.name'),
      type: t('data.institutions.andijanMachineBuilding.type'),
      location: {
        region: 'Andijan',
        district: 'Industrial',
        address: '25 Babur St, Andijan',
        coordinates: [40.782778, 72.344444] as [number, number]
      },
      capacity: 4500,
      ownership: 'state' as const,
      programs: t('data.institutions.andijanMachineBuilding.programs', { returnObjects: true }) as string[],
      facilities: t('data.institutions.andijanMachineBuilding.facilities', { returnObjects: true }) as string[],
      contact: {
        phone: '+998 74 456 7890',
        email: 'info@ami.uz'
      },
      statistics: {
        employmentRate: 88,
        graduateCount: 650
      },
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400'
    },
    {
      _id: '5',
      name: t('data.institutions.ferganaPolytechnic.name'),
      type: t('data.institutions.ferganaPolytechnic.type'),
      location: {
        region: 'Fergana',
        district: 'Central',
        address: '12 Al-Fergani St, Fergana',
        coordinates: [40.383333, 71.783333] as [number, number]
      },
      capacity: 5200,
      ownership: 'state' as const,
      programs: t('data.institutions.ferganaPolytechnic.programs', { returnObjects: true }) as string[],
      facilities: t('data.institutions.ferganaPolytechnic.facilities', { returnObjects: true }) as string[],
      contact: {
        phone: '+998 73 567 8901',
        email: 'info@fpi.uz'
      },
      statistics: {
        employmentRate: 83,
        graduateCount: 720
      },
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400'
    }
  ];
};

// Description: Get all educational institutions
// Endpoint: GET /api/institutions
// Request: { filters?: { region?: string, district?: string, ownership?: string, facilities?: string[] } }
// Response: { institutions: Institution[] }
export const getInstitutions = (filters?: any) => {
  console.log('Fetching institutions with filters:', filters);
  return new Promise((resolve) => {
    setTimeout(() => {
      // Get current language from localStorage or default to 'uz'
      const currentLang = localStorage.getItem('language') || 'uz';

      // Import the translation file directly
      import(`../i18n/locales/${currentLang}.json`).then((translations) => {
        const t = (key: string, options?: any) => {
          const keys = key.split('.');
          let value = translations.default || translations;

          for (const k of keys) {
            value = value?.[k];
          }

          if (options?.returnObjects && Array.isArray(value)) {
            return value;
          }

          return value || key;
        };

        resolve({
          institutions: getTranslatedInstitutions(t)
        });
      }).catch(() => {
        // Fallback to English if translation fails
        import('../i18n/locales/en.json').then((translations) => {
          const t = (key: string, options?: any) => {
            const keys = key.split('.');
            let value = translations.default || translations;

            for (const k of keys) {
              value = value?.[k];
            }

            if (options?.returnObjects && Array.isArray(value)) {
              return value;
            }

            return value || key;
          };

          resolve({
            institutions: getTranslatedInstitutions(t)
          });
        });
      });
    }, 800);
  });
};

// Description: Get institution by ID
// Endpoint: GET /api/institutions/:id
// Request: { id: string }
// Response: { institution: Institution }
export const getInstitutionById = (id: string) => {
  console.log('Fetching institution by ID:', id);
  return new Promise((resolve) => {
    setTimeout(() => {
      // Get current language from localStorage or default to 'uz'
      const currentLang = localStorage.getItem('language') || 'uz';

      // Import the translation file directly
      import(`../i18n/locales/${currentLang}.json`).then((translations) => {
        const t = (key: string, options?: any) => {
          const keys = key.split('.');
          let value = translations.default || translations;

          for (const k of keys) {
            value = value?.[k];
          }

          if (options?.returnObjects && Array.isArray(value)) {
            return value;
          }

          return value || key;
        };

        const institutions = getTranslatedInstitutions(t);
        const institution = institutions.find(inst => inst._id === id) || institutions[0];
        resolve({
          institution
        });
      }).catch(() => {
        // Fallback to English if translation fails
        import('../i18n/locales/en.json').then((translations) => {
          const t = (key: string, options?: any) => {
            const keys = key.split('.');
            let value = translations.default || translations;

            for (const k of keys) {
              value = value?.[k];
            }

            if (options?.returnObjects && Array.isArray(value)) {
              return value;
            }

            return value || key;
          };

          const institutions = getTranslatedInstitutions(t);
          const institution = institutions.find(inst => inst._id === id) || institutions[0];
          resolve({
            institution
          });
        });
      });
    }, 500);
  });
};