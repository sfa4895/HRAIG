import api from './api';

export interface Company {
  _id: string;
  name: string;
  description: string;
  industry: string;
  size: string;
  founded: string;
  website: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    country: string;
  };
  logo?: string;
  coverImage?: string;
  benefits: string[];
  culture: string;
  mission: string;
  vision: string;
  values: string[];
  socialMedia: {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
  offices: Office[];
  employees: Employee[];
  completionPercentage: number;
}

export interface Office {
  _id: string;
  name: string;
  address: string;
  city: string;
  country: string;
  isHeadquarters: boolean;
  employeeCount: number;
}

export interface Employee {
  _id: string;
  name: string;
  position: string;
  department: string;
  photo?: string;
  testimonial?: string;
}

// Description: Get company profile
// Endpoint: GET /api/company/profile
// Request: {}
// Response: { company: Company }
export const getCompanyProfile = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        company: {
          _id: '1',
          name: 'TechCorp Solutions',
          description: 'Biz zamonaviy texnologiyalar sohasida yetakchi kompaniyamiz. Bizning maqsadimiz - mijozlarimizga eng yaxshi xizmatlarni taqdim etish.',
          industry: 'Axborot texnologiyalari',
          size: '100-500',
          founded: '2015',
          website: 'https://techcorp.uz',
          email: 'info@techcorp.uz',
          phone: '+998712345678',
          address: {
            street: 'Amir Temur ko\'chasi 15',
            city: 'Toshkent',
            country: 'O\'zbekiston'
          },
          logo: '/api/placeholder/100/100',
          coverImage: '/api/placeholder/800/300',
          benefits: [
            'Raqobatbardosh maosh',
            'Tibbiy sug\'urta',
            'Masofaviy ish imkoniyati',
            'Professional rivojlanish',
            'Bepul ovqatlanish',
            'Sport zali'
          ],
          culture: 'Bizda ochiq va do\'stona muhit mavjud. Har bir xodimning fikri muhim va biz jamoaviy ishni qadrlayimiz.',
          mission: 'Texnologiya orqali odamlarning hayotini yaxshilash',
          vision: '2030 yilga kelib mintaqadagi eng yirik IT kompaniyasi bo\'lish',
          values: [
            'Innovatsiya',
            'Halollik',
            'Jamoaviy ish',
            'Mijozlarga e\'tibor',
            'Sifat'
          ],
          socialMedia: {
            linkedin: 'https://linkedin.com/company/techcorp',
            facebook: 'https://facebook.com/techcorp',
            twitter: 'https://twitter.com/techcorp'
          },
          offices: [
            {
              _id: '1',
              name: 'Bosh ofis',
              address: 'Amir Temur ko\'chasi 15',
              city: 'Toshkent',
              country: 'O\'zbekiston',
              isHeadquarters: true,
              employeeCount: 150
            },
            {
              _id: '2',
              name: 'Samarqand filiali',
              address: 'Registon ko\'chasi 25',
              city: 'Samarqand',
              country: 'O\'zbekiston',
              isHeadquarters: false,
              employeeCount: 45
            }
          ],
          employees: [
            {
              _id: '1',
              name: 'Akmal Karimov',
              position: 'Bosh direktor',
              department: 'Rahbariyat',
              photo: '/api/placeholder/60/60',
              testimonial: 'TechCorp da ishlash - bu ajoyib tajriba. Bu yerda har kun yangi narsalarni o\'rganaman.'
            },
            {
              _id: '2',
              name: 'Nilufar Tosheva',
              position: 'HR menejeri',
              department: 'Kadrlar bo\'limi',
              photo: '/api/placeholder/60/60',
              testimonial: 'Kompaniyamiz xodimlarning rivojlanishiga katta e\'tibor beradi.'
            }
          ],
          completionPercentage: 85
        }
      });
    }, 500);
  });
};

// Description: Update company profile
// Endpoint: PUT /api/company/profile
// Request: { company: Partial<Company> }
// Response: { success: boolean, message: string }
export const updateCompanyProfile = (companyData: Partial<Company>) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Kompaniya profili muvaffaqiyatli yangilandi!'
      });
    }, 500);
  });
};

// Description: Add office location
// Endpoint: POST /api/company/offices
// Request: { office: Omit<Office, '_id'> }
// Response: { success: boolean, message: string, office: Office }
export const addOffice = (officeData: Omit<Office, '_id'>) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Ofis muvaffaqiyatli qo\'shildi!',
        office: { ...officeData, _id: Date.now().toString() }
      });
    }, 500);
  });
};

// Description: Add employee testimonial
// Endpoint: POST /api/company/employees
// Request: { employee: Omit<Employee, '_id'> }
// Response: { success: boolean, message: string, employee: Employee }
export const addEmployee = (employeeData: Omit<Employee, '_id'>) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Xodim ma\'lumoti muvaffaqiyatli qo\'shildi!',
        employee: { ...employeeData, _id: Date.now().toString() }
      });
    }, 500);
  });
};