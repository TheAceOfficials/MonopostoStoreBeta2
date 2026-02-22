// Database Configuration using Trickle Internal API

// Helper to map Trickle Object to App Object
const mapObject = (trickleObj) => {
    if (!trickleObj) return null;
    return {
        id: trickleObj.objectId,
        ...trickleObj.objectData,
        created_at: trickleObj.createdAt,
        updated_at: trickleObj.updatedAt
    };
};

window.DB = {
  getCustomizationItems: async () => {
    try {
      if (typeof trickleListObjects !== 'function') {
        throw new Error('Trickle Database API is not available in this environment');
      }
      
      const response = await trickleListObjects('customization_item', 100, true);
      const items = response.items || [];
      return items.map(mapObject);
    } catch (e) {
      console.error('Failed to fetch items:', e);
      throw new Error(e.message || 'Failed to fetch items');
    }
  },
  
  createCustomizationItem: async (data) => {
    try {
      const formattedData = {
          ...data,
          tags: Array.isArray(data.tags) ? data.tags : [],
          gallery: Array.isArray(data.gallery) ? data.gallery : []
      };

      const result = await trickleCreateObject('customization_item', formattedData);
      return mapObject(result);
    } catch (e) {
      console.error('Failed to create item:', e);
      throw new Error(e.message || 'Failed to create item');
    }
  },

  updateCustomizationItem: async (id, data) => {
    try {
      const formattedData = {
          ...data,
          tags: Array.isArray(data.tags) ? data.tags : [],
          gallery: Array.isArray(data.gallery) ? data.gallery : []
      };

      const result = await trickleUpdateObject('customization_item', id, formattedData);
      return mapObject(result);
    } catch (e) {
      console.error('Failed to update item:', e);
      throw new Error(e.message || 'Failed to update item');
    }
  },

  deleteCustomizationItem: async (id) => {
    try {
      await trickleDeleteObject('customization_item', id);
      return true;
    } catch (e) {
      console.error('Failed to delete item:', e);
      throw new Error(e.message || 'Failed to delete item');
    }
  },

  getLapPresets: async () => {
    try {
      if (typeof trickleListObjects !== 'function') {
        return []; 
      }
      const response = await trickleListObjects('lap_preset', 100, true);
      const items = response.items || [];
      return items.map(mapObject);
    } catch (e) {
      console.error('Failed to fetch laps:', e);
      return [];
    }
  },

  createLapPreset: async (data) => {
    try {
      const result = await trickleCreateObject('lap_preset', data);
      return mapObject(result);
    } catch (e) {
      console.error('Failed to create lap:', e);
      throw new Error(e.message || 'Failed to create lap');
    }
  },

  getUpdates: async () => {
    try {
      if (typeof trickleListObjects !== 'function') {
        return [];
      }
      const response = await trickleListObjects('site_update', 50, true);
      const items = response.items || [];
      return items.map(mapObject);
    } catch(e) {
      console.error('Failed to fetch updates:', e);
      return [];
    }
  },

  createUpdate: async(data) => {
    try {
      const result = await trickleCreateObject('site_update', data);
      return mapObject(result);
    } catch (e) {
      console.error('Failed to create update:', e);
      throw new Error(e.message || 'Failed to create update');
    }
  }
};