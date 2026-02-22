class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('AdminApp Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center text-white bg-black p-6">
          <div className="text-center max-w-lg w-full">
            <div className="icon-triangle-alert text-5xl text-red-500 mb-4 mx-auto"></div>
            <h2 className="text-2xl font-bold mb-4">Application Error</h2>
            <p className="text-gray-400 mb-6">Something went wrong while loading the admin panel.</p>
            
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 text-left overflow-auto max-h-60 mb-6">
                <p className="font-mono text-xs text-red-400 whitespace-pre-wrap">
                    {this.state.error && this.state.error.toString()}
                </p>
                {this.state.error && this.state.error.message && this.state.error.message.includes('Library not loaded') && (
                    <p className="mt-2 text-xs text-yellow-400">
                        Tip: It seems the database library failed to load. Please check your internet connection or try refreshing the page.
                    </p>
                )}
            </div>

            <button 
                onClick={() => window.location.reload()} 
                className="px-6 py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
            >
                Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

function AdminApp() {
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);
    const [password, setPassword] = React.useState('');
    const [activeTab, setActiveTab] = React.useState('items'); // items, laps, updates

    // Data states
    const [items, setItems] = React.useState([]);
    const [isLoadingItems, setIsLoadingItems] = React.useState(false);

    // Form states
    const ALLOWED_TAGS = ['Official', 'Unofficial', 'v24', 'v25', 'v26'];
    const [editingItemId, setEditingItemId] = React.useState(null);
    const [itemForm, setItemForm] = React.useState({ 
        title: '', 
        category: 'Livery', 
        tags: [], // Changed to array for multiple selection
        image_url: '', 
        file_url: '', 
        file_url_2: '',
        livery_1_driver: '',
        livery_2_driver: '',
        credit: '',
        gallery: '' 
    });
    
    const [lapForm, setLapForm] = React.useState({ track_name: '', car_model: '', lap_time: '', setup_details: '' });
    const [updateForm, setUpdateForm] = React.useState({ version: '', release_date: '', notes: '' });

    // Fetch items when tab changes or auth success
    React.useEffect(() => {
        if (isAuthenticated && activeTab === 'items') {
            loadItems();
        }
    }, [isAuthenticated, activeTab]);

    const loadItems = async () => {
        setIsLoadingItems(true);
        try {
            const data = await DB.getCustomizationItems();
            setItems(data);
        } catch (error) {
            console.error("Load items error:", error);
            alert("Failed to load items. Check console for details.");
        } finally {
            setIsLoadingItems(false);
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple client-side check for demo purposes
        if(password === 'admin123') {
            setIsAuthenticated(true);
        } else {
            alert('Invalid password (try: admin123)');
        }
    }

    // Tag handling
    const handleTagChange = (tag) => {
        setItemForm(prev => {
            const currentTags = prev.tags || [];
            if (currentTags.includes(tag)) {
                return { ...prev, tags: currentTags.filter(t => t !== tag) };
            } else {
                return { ...prev, tags: [...currentTags, tag] };
            }
        });
    };

    const handleItemSubmit = async (e) => {
        e.preventDefault();
        try {
            const galleryArray = typeof itemForm.gallery === 'string' 
                ? itemForm.gallery.split(/[\n,]+/).map(url => url.trim()).filter(url => url)
                : itemForm.gallery;
            
            const payload = { 
                ...itemForm, 
                gallery: galleryArray 
            };

            if (editingItemId) {
                await DB.updateCustomizationItem(editingItemId, payload);
                alert('Item updated successfully!');
            } else {
                await DB.createCustomizationItem(payload);
                alert('Item created successfully!');
            }
            
            resetItemForm();
            loadItems();
        } catch(e) {
            console.error(e);
            alert('Error saving item: ' + (e.message || 'Unknown error'));
        }
    };

    const handleEditItem = (item) => {
        setEditingItemId(item.id);
        const galleryStr = Array.isArray(item.gallery) ? item.gallery.join('\n') : (item.gallery || '');
        // Ensure tags is array
        const tagsArr = Array.isArray(item.tags) ? item.tags : (item.tags ? item.tags.split(',') : []);
        
        setItemForm({
            title: item.title,
            category: item.category,
            tags: tagsArr,
            image_url: item.image_url,
            file_url: item.file_url,
            file_url_2: item.file_url_2 || '',
            livery_1_driver: item.livery_1_driver || '',
            livery_2_driver: item.livery_2_driver || '',
            credit: item.credit || '',
            gallery: galleryStr
        });
        
        // Scroll to form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeleteItem = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await DB.deleteCustomizationItem(id);
                loadItems();
            } catch (e) {
                console.error(e);
                alert('Failed to delete item');
            }
        }
    };

    const resetItemForm = () => {
        setEditingItemId(null);
        setItemForm({ title: '', category: 'Livery', tags: [], image_url: '', file_url: '', file_url_2: '', livery_1_driver: '', livery_2_driver: '', credit: '', gallery: '' });
    };

    const handleLapSubmit = async (e) => {
        e.preventDefault();
        try {
            await DB.createLapPreset(lapForm);
            alert('Lap preset created!');
            setLapForm({ track_name: '', car_model: '', lap_time: '', setup_details: '' });
        } catch(e) {
             console.error(e);
             alert('Error creating lap: ' + (e.message || 'Unknown error'));
        }
    };
    
    const handleUpdateSubmit = async (e) => {
        e.preventDefault();
        try {
            await DB.createUpdate(updateForm);
            alert('Update posted!');
            setUpdateForm({ version: '', release_date: '', notes: '' });
        } catch(e) {
             console.error(e);
             alert('Error posting update: ' + (e.message || 'Unknown error'));
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <GlassCard className="w-full max-w-md p-8 text-center">
                    <div className="icon-lock text-4xl mb-4 mx-auto text-[var(--text-secondary)]"></div>
                    <h2 className="text-2xl font-bold mb-6">Admin Access</h2>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input 
                            type="password" 
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="glass-input"
                            placeholder="Enter password" 
                        />
                        <button type="submit" className="w-full bg-white text-black font-bold py-2 rounded-lg hover:bg-gray-200">
                            Login
                        </button>
                    </form>
                </GlassCard>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-20 px-6">
            <Header />
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                     <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                     <button onClick={() => setIsAuthenticated(false)} className="text-sm text-red-400 hover:text-red-300">Logout</button>
                </div>
                
                <div className="flex gap-4 mb-8 border-b border-[var(--glass-border)] pb-4">
                    <button onClick={() => setActiveTab('items')} className={`text-sm font-medium ${activeTab === 'items' ? 'text-white' : 'text-[var(--text-secondary)]'}`}>Customization Items</button>
                    <button onClick={() => setActiveTab('laps')} className={`text-sm font-medium ${activeTab === 'laps' ? 'text-white' : 'text-[var(--text-secondary)]'}`}>Lap Presets</button>
                    <button onClick={() => setActiveTab('updates')} className={`text-sm font-medium ${activeTab === 'updates' ? 'text-white' : 'text-[var(--text-secondary)]'}`}>Site Updates</button>
                </div>

                <GlassCard>
                    {activeTab === 'items' && (
                        <div className="space-y-8">
                            <form onSubmit={handleItemSubmit} className="space-y-4">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-semibold">{editingItemId ? 'Edit Item' : 'Add Customization Item'}</h3>
                                    {editingItemId && (
                                        <button type="button" onClick={resetItemForm} className="text-sm text-[var(--text-secondary)] hover:text-white">Cancel Edit</button>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-xs text-[var(--text-secondary)] mb-1">Title</label>
                                    <input className="glass-input" value={itemForm.title} onChange={e => setItemForm({...itemForm, title: e.target.value})} required />
                                </div>
                                <div>
                                    <label className="block text-xs text-[var(--text-secondary)] mb-1">Category</label>
                                    <select className="glass-input bg-black" value={itemForm.category} onChange={e => setItemForm({...itemForm, category: e.target.value})}>
                                        {['Livery','Tire','Helmet','Driver Suit','Driver Image','Team Logo','Track Sponsors'].map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs text-[var(--text-secondary)] mb-2">Tags</label>
                                    <div className="flex flex-wrap gap-3">
                                        {ALLOWED_TAGS.map(tag => (
                                            <label key={tag} className="flex items-center gap-2 cursor-pointer group">
                                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${itemForm.tags.includes(tag) ? 'bg-white border-white' : 'border-gray-500 group-hover:border-white'}`}>
                                                    {itemForm.tags.includes(tag) && <div className="icon-check text-black text-[10px]"></div>}
                                                </div>
                                                <input 
                                                    type="checkbox" 
                                                    className="hidden" 
                                                    checked={itemForm.tags.includes(tag)} 
                                                    onChange={() => handleTagChange(tag)}
                                                />
                                                <span className={`text-sm ${itemForm.tags.includes(tag) ? 'text-white' : 'text-[var(--text-secondary)] group-hover:text-white'}`}>{tag}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs text-[var(--text-secondary)] mb-1">Image URL</label>
                                    <input className="glass-input" value={itemForm.image_url} onChange={e => setItemForm({...itemForm, image_url: e.target.value})} placeholder="https://..." />
                                </div>
                                <div>
                                    <label className="block text-xs text-[var(--text-secondary)] mb-1">Creator / Credit</label>
                                    <input className="glass-input" value={itemForm.credit} onChange={e => setItemForm({...itemForm, credit: e.target.value})} placeholder="e.g. Community Member Name" />
                                </div>
                                <div>
                                    <label className="block text-xs text-[var(--text-secondary)] mb-1">File URL (Livery 1 / Main Asset)</label>
                                    <input className="glass-input" value={itemForm.file_url} onChange={e => setItemForm({...itemForm, file_url: e.target.value})} placeholder="Download link" />
                                </div>
                                {itemForm.category === 'Livery' && (
                                    <div>
                                        <label className="block text-xs text-[var(--text-secondary)] mb-1">Livery 1 Driver Name</label>
                                        <input className="glass-input" value={itemForm.livery_1_driver} onChange={e => setItemForm({...itemForm, livery_1_driver: e.target.value})} placeholder="e.g. Hamilton" />
                                    </div>
                                )}
                                <div>
                                    <label className="block text-xs text-[var(--text-secondary)] mb-1">File URL 2 (Livery 2 - Optional)</label>
                                    <input className="glass-input" value={itemForm.file_url_2} onChange={e => setItemForm({...itemForm, file_url_2: e.target.value})} placeholder="Download link for Livery 2" />
                                </div>
                                {itemForm.category === 'Livery' && (
                                    <div>
                                        <label className="block text-xs text-[var(--text-secondary)] mb-1">Livery 2 Driver Name</label>
                                        <input className="glass-input" value={itemForm.livery_2_driver} onChange={e => setItemForm({...itemForm, livery_2_driver: e.target.value})} placeholder="e.g. Russell" />
                                    </div>
                                )}
                                <div>
                                    <label className="block text-xs text-[var(--text-secondary)] mb-1">Gallery Images (Multiple URLs)</label>
                                    <textarea 
                                        className="glass-input h-24 font-mono text-xs" 
                                        value={itemForm.gallery} 
                                        onChange={e => setItemForm({...itemForm, gallery: e.target.value})} 
                                        placeholder="Paste image URLs here, one per line or separated by commas" 
                                    />
                                    <p className="text-[10px] text-[var(--text-secondary)] mt-1">Add multiple preview images for this item.</p>
                                </div>
                                <button type="submit" className={`w-full px-6 py-2 rounded-lg font-medium transition-colors ${editingItemId ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-white text-black hover:bg-gray-200'}`}>
                                    {editingItemId ? 'Update Item' : 'Add Item'}
                                </button>
                            </form>

                            <div className="pt-8 border-t border-[var(--glass-border)]">
                                <h3 className="text-xl font-semibold mb-4">Manage Items</h3>
                                {isLoadingItems ? (
                                    <div className="text-center py-8 text-[var(--text-secondary)]">Loading items...</div>
                                ) : (
                                    <div className="space-y-3">
                                        {items.map(item => (
                                            <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-[var(--glass-border)]">
                                                <div className="flex items-center gap-3 overflow-hidden">
                                                    <div className="w-10 h-10 rounded bg-gray-800 shrink-0 overflow-hidden">
                                                        {item.image_url && <img src={item.image_url} className="w-full h-full object-cover" />}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <div className="font-medium truncate">{item.title}</div>
                                                        <div className="text-xs text-[var(--text-secondary)]">{item.category}</div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 shrink-0 ml-2">
                                                    <button 
                                                        onClick={() => handleEditItem(item)}
                                                        className="p-2 rounded hover:bg-white/10 text-blue-400 transition-colors"
                                                        title="Edit"
                                                    >
                                                        <div className="icon-pencil text-sm"></div>
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDeleteItem(item.id)}
                                                        className="p-2 rounded hover:bg-white/10 text-red-400 transition-colors"
                                                        title="Delete"
                                                    >
                                                        <div className="icon-trash text-sm"></div>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        {items.length === 0 && (
                                            <div className="text-center py-4 text-[var(--text-secondary)] text-sm">No items found.</div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'laps' && (
                        <form onSubmit={handleLapSubmit} className="space-y-4">
                            <h3 className="text-xl font-semibold mb-4">Add Lap Preset</h3>
                             <div>
                                <label className="block text-xs text-[var(--text-secondary)] mb-1">Track Name</label>
                                <input className="glass-input" value={lapForm.track_name} onChange={e => setLapForm({...lapForm, track_name: e.target.value})} required />
                            </div>
                             <div>
                                <label className="block text-xs text-[var(--text-secondary)] mb-1">Car Model</label>
                                <input className="glass-input" value={lapForm.car_model} onChange={e => setLapForm({...lapForm, car_model: e.target.value})} required />
                            </div>
                             <div>
                                <label className="block text-xs text-[var(--text-secondary)] mb-1">Lap Time</label>
                                <input className="glass-input" value={lapForm.lap_time} onChange={e => setLapForm({...lapForm, lap_time: e.target.value})} placeholder="1:23.456" required />
                            </div>
                             <div>
                                <label className="block text-xs text-[var(--text-secondary)] mb-1">Setup Details</label>
                                <textarea className="glass-input h-32" value={lapForm.setup_details} onChange={e => setLapForm({...lapForm, setup_details: e.target.value})} required></textarea>
                            </div>
                             <button type="submit" className="bg-white text-black px-6 py-2 rounded-lg font-medium hover:bg-gray-200">Add Lap</button>
                        </form>
                    )}

                    {activeTab === 'updates' && (
                        <form onSubmit={handleUpdateSubmit} className="space-y-4">
                            <h3 className="text-xl font-semibold mb-4">Post Update</h3>
                             <div>
                                <label className="block text-xs text-[var(--text-secondary)] mb-1">Version</label>
                                <input className="glass-input" value={updateForm.version} onChange={e => setUpdateForm({...updateForm, version: e.target.value})} required />
                            </div>
                             <div>
                                <label className="block text-xs text-[var(--text-secondary)] mb-1">Release Date</label>
                                <input type="datetime-local" className="glass-input" value={updateForm.release_date} onChange={e => setUpdateForm({...updateForm, release_date: e.target.value})} required />
                            </div>
                             <div>
                                <label className="block text-xs text-[var(--text-secondary)] mb-1">Notes (HTML supported)</label>
                                <textarea className="glass-input h-32" value={updateForm.notes} onChange={e => setUpdateForm({...updateForm, notes: e.target.value})} required></textarea>
                            </div>
                             <button type="submit" className="bg-white text-black px-6 py-2 rounded-lg font-medium hover:bg-gray-200">Post Update</button>
                        </form>
                    )}
                </GlassCard>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <AdminApp />
  </ErrorBoundary>
);