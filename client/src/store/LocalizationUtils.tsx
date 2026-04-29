import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'ur';

interface LocalizationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: string;
  formatPrice: (amount: number) => string;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    browse: 'Browse',
    shops: 'Shops',
    categories: 'Categories',
    offers: 'Offers',
    search_placeholder: 'Search for products...',
    login: 'Login',
    join: 'Join',
    best_seller: 'Best Seller',
    add_to_cart: 'Add to Cart',
    buy_now: 'Buy Now',
    related_products: 'Related Products',
    vendor_portal: 'Become a Vendor',
    track_order: 'Track Order',
    checkout: 'Checkout',
    total: 'Total',
    subtotal: 'Subtotal',
    coupon: 'Apply Coupon',
    payment_method: 'Payment Method',
    confirm_order: 'Confirm Order'
  },
  ur: {
    browse: 'دیکھیں',
    shops: 'دکانیں',
    categories: 'اقسام',
    offers: 'آفرز',
    search_placeholder: 'مصنوعات تلاش کریں...',
    login: 'لاگ ان',
    join: 'شامل ہوں',
    best_seller: 'بہترین فروخت',
    add_to_cart: 'کارٹ میں شامل کریں',
    buy_now: 'ابھی خریدیں',
    related_products: 'متعلقہ مصنوعات',
    vendor_portal: 'وینڈر بنیں',
    track_order: 'آرڈر ٹریک کریں',
    checkout: 'چیک آؤٹ',
    total: 'کل',
    subtotal: 'ذیلی کل',
    coupon: 'کوپن لگائیں',
    payment_method: 'ادائیگی کا طریقہ',
    confirm_order: 'آرڈر کی تصدیق کریں'
  }
};

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

export const LocalizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const formatPrice = (amount: number) => {
    return `Rs. ${amount.toLocaleString('en-PK')}`;
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LocalizationContext.Provider value={{ language, setLanguage, currency: 'PKR', formatPrice, t }}>
      <div dir={language === 'ur' ? 'rtl' : 'ltr'} style={{ textAlign: language === 'ur' ? 'right' : 'left' }}>
        {children}
      </div>
    </LocalizationContext.Provider>
  );
};

export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (!context) throw new Error('useLocalization must be used within a LocalizationProvider');
  return context;
};
