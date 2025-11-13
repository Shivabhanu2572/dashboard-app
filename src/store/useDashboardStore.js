import { create } from "zustand";

const useDashboardStore = create((set) => ({
  categories: [],
  setCategories: (categories) => set({ categories }),

  addWidget: (categoryId, newWidget) =>
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === categoryId
          ? { ...cat, widgets: [...cat.widgets, newWidget] }
          : cat
      ),
    })),

  removeWidget: (categoryId, widgetId) =>
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              widgets: cat.widgets.filter((w) => w.id !== widgetId),
            }
          : cat
      ),
    })),
}));

export default useDashboardStore;
