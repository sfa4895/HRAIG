import api from './api';

export interface Qualification {
  _id: string;
  number: number;
  positionName: string;
  code: string;
  employeeCategory: string;
  qualificationLevel: string;
  nqfLevel: number;
  requirements: string;
  educationRequirements: string[];
  level: number;
}

const getTranslatedQualifications = (t: any) => {
  return [
    {
      _id: '1',
      number: 1,
      positionName: "O'zbekiston Respublikasi Prezidenti",
      code: "11111001",
      employeeCategory: "Xizmatchi (toifa: B)",
      qualificationLevel: "-",
      nqfLevel: 8,
      requirements: `Mehnat yoki o'quvning ilg'or sohasida va sohalararo yuqori darajada ixtisoslashgan bilimlar, ilmiy tadqiqotlar va/yoki innovatsiyalardagi o'tkir muammolarni hal qilish uchun mavjud bilimlar yoki professional amaliyotni qayta ko'rib chiqish zarur bo'lgan, sintez va baholanishi o'z ichiga oluvchi yangi yondashuvlar, malaka va usullar.

Faoliyat, usullar va natijalar hamda ularning qisqa muddatli va uzoq muddatli oqibatlarini tanqidiy baholash.

Mehnat yoki o'quv sohasida, jumladan tadqiqot yo'nalishida yangi g'oyalar yoki jarayonlar ishlab chiqarishda yuqori darajadagi obro', innovatsiyalar, mustaqillik va professional mukammallikni namoyon qilish.`,
      educationRequirements: [
        "Oliy ta'lim, amaliy tajriba.",
        "Oliy ta'lim, amaliy tajriba va/yoki oliy ta'limdan keyingi ta'lim, amaliy tajriba."
      ],
      level: 6
    },
    {
      _id: '2',
      number: 2,
      positionName: "Dasturiy ta'minot ishlab chiqaruvchisi",
      code: "25120001",
      employeeCategory: "Mutaxassis (toifa: A)",
      qualificationLevel: "Yuqori",
      nqfLevel: 6,
      requirements: `Dasturlash tillari va texnologiyalarida chuqur bilimlar, dasturiy ta'minot ishlab chiqish metodologiyalari va amaliyotlarini qo'llash qobiliyati.

Murakkab dasturiy yechimlarnni loyihalash, ishlab chiqish va sinovdan o'tkazish bo'yicha ko'nikmalar.

Jamoa bilan ishlash, loyiha boshqaruvi va mijozlar bilan muloqot qilish qobiliyatlari.`,
      educationRequirements: [
        "Oliy ta'lim (kompyuter fanlari, dasturlash yoki tegishli sohada).",
        "2+ yil amaliy tajriba dasturiy ta'minot ishlab chiqarishda."
      ],
      level: 5
    },
    {
      _id: '3',
      number: 3,
      positionName: "Mexanika muhandisi",
      code: "21420001",
      employeeCategory: "Muhandis (toifa: A)",
      qualificationLevel: "Yuqori",
      nqfLevel: 7,
      requirements: `Mexanik tizimlar va qurilmalarni loyihalash, tahlil qilish va ishlab chiqish bo'yicha keng bilimlar.

CAD dasturlari, materiallar fani va ishlab chiqarish jarayonlarida malaka.

Loyiha boshqaruvi, sifat nazorati va xavfsizlik standartlariga rioya qilish qobiliyati.`,
      educationRequirements: [
        "Oliy ta'lim (mexanika muhandisligi yoki tegishli sohada).",
        "3+ yil amaliy tajriba muhandislik sohasida."
      ],
      level: 6
    }
  ];
};

// Description: Get all professional qualifications
// Endpoint: GET /api/qualifications
// Request: { filters?: { nqfLevel?: number, category?: string } }
// Response: { qualifications: Qualification[] }
export const getQualifications = (filters?: any) => {
  console.log('Fetching qualifications with filters:', filters);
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
          qualifications: getTranslatedQualifications(t)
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
            qualifications: getTranslatedQualifications(t)
          });
        });
      });
    }, 600);
  });
};