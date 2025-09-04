import { create } from 'zustand';

const useStore = create((set, get) => ({
    // UI State
    currentView: 'dashboard', // dashboard, customer, wash, reports
    selectedCustomer: null,
    selectedVehicle: null,

    // Actions
    setCurrentView: (view) => set({ currentView: view }),
    setSelectedCustomer: (customer) => set({ selectedCustomer: customer }),
    setSelectedVehicle: (vehicle) => set({ selectedVehicle: vehicle }),

    // Reset
    reset: () => set({
        currentView: 'dashboard',
        selectedCustomer: null,
        selectedVehicle: null,
    }),
}));

export default useStore;
