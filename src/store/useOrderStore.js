import { create } from 'zustand';

export const useOrderStore = create((set, get) => ({
  // --- States ---
  vehicleType: 'sedan',
  selectedWindows: [],
  tintPercentage: 35,
  brand: 'standard',

  // --- Actions ---
  setVehicleType: (type) => set({ vehicleType: type }),
  
  toggleWindow: (windowId) => set((state) => ({
    selectedWindows: state.selectedWindows.includes(windowId)
      ? state.selectedWindows.filter(id => id !== windowId)
      : [...state.selectedWindows, windowId]
  })),

  setTintPercentage: (val) => set({ tintPercentage: val }),
  setBrand: (val) => set({ brand: val }),

  // تابع جدید برای بازگرداندن به حالت اولیه پس از ثبت موفق
  resetOrder: () => set({
    vehicleType: 'sedan',
    selectedWindows: [],
    tintPercentage: 35,
    brand: 'standard',
  }),

  // --- Calculator ---
  calculatePrice: () => {
    const { vehicleType, selectedWindows, tintPercentage, brand } = get();
    if (selectedWindows.length === 0) return 0;

    const basePricePerWindow = 400000;
    const vehicleMultipliers = { sedan: 1, hatchback: 0.9, suv: 1.2 };
    const brandMultipliers = { standard: 1, premium: 1.5, ceramic: 2.2 };
    const tintMultipliers = { 5: 1.1, 15: 1.05, 35: 1, 50: 1 };

    const total = 
      selectedWindows.length * 
      basePricePerWindow * 
      vehicleMultipliers[vehicleType] * 
      brandMultipliers[brand] * 
      tintMultipliers[tintPercentage];

    return Math.round(total);
  },
}));
