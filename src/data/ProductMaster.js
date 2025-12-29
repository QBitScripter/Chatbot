// ProductMaster.js - Central product management

export const productCategories = {
  rice: {
    id: 'rice',
    name: 'Rice',
    items: [
      { 
        sku: 'RC-BSM-50', 
        name: 'Shrivriddhi Basmati Rice 50kg',
        label: 'RC-BSM-50 - Shrivriddhi Basmati Rice 50kg'
      },
      { 
        sku: 'RC-SWR-50', 
        name: 'Shrivriddhi Swarna Rice Loose 50kg',
        label: 'RC-SWR-50 - Shrivriddhi Swarna Rice Loose 50kg'
      },
      { 
        sku: 'RC-MNK-26', 
        name: 'Srivriddhi Miniket Delight 26 Kg',
        label: 'RC-MNK-26 - Srivriddhi Miniket Delight 26 Kg'
      },
      { 
        sku: 'RC-BSM-26', 
        name: 'Srivriddhi Baskati Premium Long Grain 26 Kg',
        label: 'RC-BSM-26 - Srivriddhi Baskati Premium Long Grain 26 Kg'
      },
      { 
        sku: 'RC-GOB-26', 
        name: 'Srivriddhi Gobindo Bhog 26 Kg',
        label: 'RC-GOB-26 - Srivriddhi Gobindo Bhog 26 Kg'
      },
    ]
  },
  oils: {
    id: 'oils',
    name: 'Oils',
    items: [
      { 
        sku: 'OIL-MST-1L', 
        name: 'Premium Mustard Oil 1L',
        label: 'OIL-MST-1L - Premium Mustard Oil 1L'
      },
      { 
        sku: 'OIL-MST-5L', 
        name: 'Premium Mustard Oil 5L',
        label: 'OIL-MST-5L - Premium Mustard Oil 5L'
      },
      { 
        sku: 'OIL-SUN-1L', 
        name: 'Sunflower Oil 1L',
        label: 'OIL-SUN-1L - Sunflower Oil 1L'
      },
      { 
        sku: 'OIL-SUN-5L', 
        name: 'Sunflower Oil 5L',
        label: 'OIL-SUN-5L - Sunflower Oil 5L'
      },
    ]
  }
};

// Helper functions
export const getProductsByCategory = (categoryId) => {
  return productCategories[categoryId]?.items || [];
};

export const getCategoryName = (categoryId) => {
  return productCategories[categoryId]?.name || '';
};

export const getAllCategories = () => {
  return Object.values(productCategories).map(cat => ({
    id: cat.id,
    name: cat.name
  }));
};