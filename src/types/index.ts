// Types para el catálogo de Autopartes360

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  brand: string;
  category: string;
  subcategory: string;
  compatibleBrands: string[];
  compatibleModels: string[];
  compatibleYears: string[];
  stock: number;
  images: string[];
  specifications: Record<string, string>;
  isFeatured?: boolean;
  discount?: number;
  createdAt?: string;
}

export interface VehicleHierarchy {
  [brand: string]: {
    models: string[];
    years: {
      [model: string]: string[];
    };
  };
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  subcategories: string[];
}

export interface FilterState {
  selectedBrand: string;
  selectedModel: string;
  selectedYear: string;
  selectedCategory: string;
  selectedSubcategories: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  sortBy: 'relevance' | 'price-asc' | 'price-desc' | 'newest' | 'discount';
  searchQuery: string;
}

export const initialFilterState: FilterState = {
  selectedBrand: '',
  selectedModel: '',
  selectedYear: '',
  selectedCategory: '',
  selectedSubcategories: [],
  minPrice: 0,
  maxPrice: 500000,
  inStockOnly: false,
  sortBy: 'relevance',
  searchQuery: '',
};

export interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}

export type SortOption = {
  value: FilterState['sortBy'];
  label: string;
};

export const sortOptions: SortOption[] = [
  { value: 'relevance', label: 'Relevancia' },
  { value: 'price-asc', label: 'Precio: Menor a Mayor' },
  { value: 'price-desc', label: 'Precio: Mayor a Menor' },
  { value: 'newest', label: 'Más Recientes' },
  { value: 'discount', label: 'Mayor Descuento' },
];
