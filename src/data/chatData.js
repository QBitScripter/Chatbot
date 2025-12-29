//chartData.js
import {
  ShoppingCart,
  HeadphonesIcon,
  ArrowLeft,
  StarIcon,
  Wheat,
  Droplet
} from 'lucide-react';
import { productCategories, getAllCategories } from './ProductMaster';

export const chatOptions = [
  { id: 'products', label: 'View Our Products', icon: ShoppingCart },
  { id: 'support', label: 'Contact Support', icon: HeadphonesIcon },
  { id: 'feedback', label: 'Provide Feedback', icon: StarIcon },
];

// Product category options - dynamically created from ProductMaster
const productCategoryOptions = [
  { id: 'products-rice', label: 'Shrivriddhi Rice', icon: Wheat },
  { id: 'products-oils', label: 'Shrivriddhi Oil', icon: Droplet },
  { id: 'back', label: 'Back to Main Menu', icon: ArrowLeft },
];

// Generate product options for Rice category
const riceProductOptions = productCategories.rice.items.map(item => ({
  id: `product-${item.sku}`,
  label: item.label,
  icon: Wheat,
  productData: item
}));
riceProductOptions.push({ id: 'back-to-categories', label: 'Back to Categories', icon: ArrowLeft });

// Generate product options for Oils category
const oilsProductOptions = productCategories.oils.items.map(item => ({
  id: `product-${item.sku}`,
  label: item.label,
  icon: Droplet,
  productData: item
}));
oilsProductOptions.push({ id: 'back-to-categories', label: 'Back to Categories', icon: ArrowLeft });

// Feedback category options
const feedbackCategoryOptions = [
  { id: 'feedback-rice', label: 'Rice Products', icon: Wheat },
  { id: 'feedback-oils', label: 'Oil Products', icon: Droplet },
];

export function getResponse(optionId) {
  const responses = {
    // Main product categories
    products: {
      message:
        'We offer a comprehensive range of food products to meet all your cooking needs. Please select a category:',
      options: productCategoryOptions,
    },
    
    // Rice products listing
    'products-rice': {
      message:
        '🌾 Shrivriddhi Rice Products\n\nExplore our premium rice collection. Select a product for more details:',
      options: riceProductOptions,
    },
    
    // Oils products listing
    'products-oils': {
      message:
        '💧 Shrivriddhi Oil Products\n\nDiscover our quality oil products. Select a product for more details:',
      options: oilsProductOptions,
    },
    
    // Back to categories from product list
    'back-to-categories': {
      message: 'Please select a category:',
      options: productCategoryOptions,
    },
    
    // Contact Support
    support: {
      message:
        '📞 +91-923-096-9115\n📧 shaili.mitra@hemrajgroup.co.in\n🕐 Mon–Fri, 11AM–6PM\n\nHow else can I help you?',
      options: chatOptions,
    },
    
    // Back to main menu
    back: {
      message: 'How else can I help you?',
      options: chatOptions,
    },
    
    // Feedback flow
    feedback: {
      message: 'We\'d love your feedback! ⭐',
      options: [],
    },
    'feedback-category': {
      message: 'Select the category of product for feedback:',
      options: feedbackCategoryOptions,
    },
    'feedback-rice': {
      message: 'Please select the rice product you want to provide feedback for:',
      showFeedbackForm: true,
      category: 'rice',
    },
    'feedback-oils': {
      message: 'Please select the oil product you want to provide feedback for:',
      showFeedbackForm: true,
      category: 'oils',
    },
  };

  // Handle individual product details dynamically
  if (optionId.startsWith('product-')) {
    const sku = optionId.replace('product-', '');
    
    // Find the product in either category
    let product = null;
    let categoryOptions = null;
    
    // Check in rice products
    const riceProduct = productCategories.rice.items.find(item => item.sku === sku);
    if (riceProduct) {
      product = riceProduct;
      categoryOptions = riceProductOptions;
    }
    
    // Check in oils products if not found in rice
    if (!product) {
      const oilProduct = productCategories.oils.items.find(item => item.sku === sku);
      if (oilProduct) {
        product = oilProduct;
        categoryOptions = oilsProductOptions;
      }
    }
    
    if (product) {
      return {
        message: `📦 ${product.sku} - ${product.name}\n\nFor pricing and orders, please contact:\n📧 shaili.mitra@hemrajgroup.co.in\n📞 +91-923-096-9115 `,
        options: categoryOptions,
      };
    }
  }

  return (
    responses[optionId] || {
      message: 'Please choose an option below.',
      options: chatOptions,
    }
  );
}