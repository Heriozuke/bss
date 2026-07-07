'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LayoutDashboard, FileText, Image as ImageIcon, Settings, LogOut, Plus, Trash2, 
  Save, Upload, Play, CheckCircle2, Globe, Bell, Mail, Flag, Maximize2, 
  User, Phone, MapPin, Clock, Search, HelpCircle, Check, MessageSquare
} from 'lucide-react';
import Image from 'next/image';

const RichTextEditor = ({ 
  value, 
  onChange, 
  label,
  editorClass = "rich-text-content"
}: { 
  value: string; 
  onChange: (val: string) => void; 
  label: string;
  editorClass?: string;
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [savedRange, setSavedRange] = useState<Range | null>(null);

  // Keep editor content in sync with external value ONLY when not focused
  useEffect(() => {
    if (editorRef.current) {
      if (document.activeElement !== editorRef.current && editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value || '';
      }
    }
  }, [value]);

  const saveSelection = () => {
    if (typeof window === 'undefined') return;
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      // Make sure the range is inside our editor
      if (editorRef.current && editorRef.current.contains(range.commonAncestorContainer)) {
        setSavedRange(range);
      }
    }
  };

  const restoreSelection = () => {
    if (typeof window === 'undefined' || !savedRange) return;
    const sel = window.getSelection();
    if (sel) {
      sel.removeAllRanges();
      sel.addRange(savedRange);
    }
  };

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const execCmd = (command: string, val: string = '') => {
    restoreSelection();
    document.execCommand(command, false, val);
    handleInput();
    // Re-save selection after command runs
    setTimeout(saveSelection, 10);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</label>
      
      {/* Editor Toolbar */}
      <div className="flex items-center gap-1.5 p-2 bg-slate-50 border border-slate-200 border-b-0 rounded-t-xl text-slate-600 flex-wrap">
        {/* Bold */}
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); execCmd('bold'); }}
          className="p-1 hover:bg-slate-200 rounded font-bold text-xs w-8 h-8 flex items-center justify-center border bg-white shadow-sm transition"
          title="Bold"
        >
          B
        </button>
        {/* Italic */}
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); execCmd('italic'); }}
          className="p-1 hover:bg-slate-200 rounded italic text-xs w-8 h-8 flex items-center justify-center border bg-white shadow-sm transition"
          title="Italic"
        >
          I
        </button>
        {/* Underline */}
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); execCmd('underline'); }}
          className="p-1 hover:bg-slate-200 rounded underline text-xs w-8 h-8 flex items-center justify-center border bg-white shadow-sm transition"
          title="Underline"
        >
          U
        </button>

        <div className="h-6 w-px bg-slate-200 mx-1"></div>

        {/* Font family selection dropdown */}
        <select
          onChange={(e) => { execCmd('fontName', e.target.value); e.target.value = ''; }}
          className="px-2 py-1 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-sky-500 h-8 font-medium transition cursor-pointer"
          title="Font Family"
        >
          <option value="">Font Family</option>
          <option value="Outfit" style={{ fontFamily: 'Outfit' }}>Outfit</option>
          <option value="Inter" style={{ fontFamily: 'Inter' }}>Inter</option>
          <option value="Montserrat" style={{ fontFamily: 'Montserrat' }}>Montserrat</option>
          <option value="Roboto" style={{ fontFamily: 'Roboto' }}>Roboto</option>
          <option value="Playfair Display" style={{ fontFamily: 'Playfair Display' }}>Playfair Display</option>
        </select>

        {/* Font size selection dropdown */}
        <select
          onChange={(e) => { execCmd('fontSize', e.target.value); e.target.value = ''; }}
          className="px-2 py-1 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-sky-500 h-8 font-medium transition cursor-pointer"
          title="Font Size"
        >
          <option value="">Font Size</option>
          <option value="1">Small</option>
          <option value="2">Normal</option>
          <option value="3">Regular</option>
          <option value="4">Medium</option>
          <option value="5">Large</option>
          <option value="6">Extra Large</option>
          <option value="7">Huge</option>
        </select>

        {/* Color selection dropdown */}
        <select
          onChange={(e) => { execCmd('foreColor', e.target.value); e.target.value = ''; }}
          className="px-2 py-1 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-sky-500 h-8 font-medium transition cursor-pointer"
          title="Text Color"
        >
          <option value="">Color</option>
          <option value="#3b82f6">Blue (Primary)</option>
          <option value="#10b981">Green</option>
          <option value="#ffffff" className="bg-slate-800 text-white">White</option>
          <option value="#0f172a">Dark Slate</option>
          <option value="#64748b">Grey</option>
        </select>
      </div>

      {/* Editor Content Area */}
      <div
        ref={editorRef}
        contentEditable={true}
        suppressContentEditableWarning
        onMouseUp={saveSelection}
        onKeyUp={saveSelection}
        onInput={handleInput}
        onBlur={(e) => {
          saveSelection();
          handleInput();
        }}
        className={`w-full min-h-[140px] p-4 border border-slate-200 rounded-b-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm leading-relaxed ${editorClass}`}
      />
    </div>
  );
};

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('hero');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [authorized, setAuthorized] = useState(false);
  
  // Dynamic Content State
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem('isAdminLoggedIn');
    if (isLoggedIn !== 'true') {
      router.push('/login');
    } else {
      setAuthorized(true);
      fetch('/api/content')
        .then((res) => res.json())
        .then((data) => {
          if (data && !data.error) {
            setContent(data);
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error('Error loading content:', err);
          setLoading(false);
        });
    }
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminLoggedIn');
    router.push('/login');
  };

  const handleSave = async () => {
    setSaving(true);
    setToast(null);
    try {
      const response = await fetch('/api/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(content),
      });
      const data = await response.json();
      if (data.success) {
        setToast({ type: 'success', message: 'Changes saved successfully!' });
      } else {
        setToast({ type: 'error', message: 'Failed to save changes.' });
      }
    } catch (e) {
      setToast({ type: 'error', message: 'An error occurred while saving.' });
    }
    setSaving(false);
    
    // Clear toast after 3 seconds
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleImageUpload = async (key: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        // Deep copy state and update image URL
        const updated = { ...content };
        if (key.startsWith('hero.')) {
          updated.hero.imageUrl = data.url;
        } else if (key.startsWith('about.image1')) {
          updated.about.image1 = data.url;
        } else if (key.startsWith('about.image2')) {
          updated.about.image2 = data.url;
        } else if (key.startsWith('about.image3')) {
          updated.about.image3 = data.url;
        } else if (key.startsWith('profile.avatar')) {
          updated.profile = { ...updated.profile, avatar: data.url };
        } else if (key.startsWith('site.logo')) {
          updated.site = { ...updated.site, logo: data.url };
        } else if (key.startsWith('blog.list.')) {
          const idx = parseInt(key.split('.')[2], 10);
          if (!isNaN(idx) && updated.blog?.list?.[idx]) {
            updated.blog.list[idx].imageUrl = data.url;
          }
        }
        setContent(updated);
        setToast({ type: 'success', message: 'Image uploaded successfully!' });
      } else {
        setToast({ type: 'error', message: 'Upload failed.' });
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Error uploading image.' });
    }

    setTimeout(() => setToast(null), 3000);
  };

  if (loading || !authorized) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-slate-600 font-medium">Checking authorization...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-800">
      {/* Top Header Bar */}
      <header className="h-16 bg-[#3b82f6] text-white flex items-center justify-between px-6 shadow-md z-20">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded bg-white overflow-hidden flex items-center justify-center p-1">
              <Image 
                src={content.site?.logo || "/bss-logo.png"} 
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-xl font-bold tracking-wider">{content.site?.name || 'ESTATE'}</span>
          </div>
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-white/10 placeholder-white/60 text-white rounded-full py-1.5 pl-4 pr-10 text-sm border-0 focus:outline-none focus:ring-2 focus:ring-white/30 w-64 transition-all"
            />
            <Search className="w-4 h-4 text-white/70 absolute right-3.5 top-2.5" />
          </div>
        </div>

        {/* Header Icons */}
        <div className="flex items-center gap-4">
          <button className="relative hover:bg-white/10 p-1.5 rounded-full transition">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border border-sky-500"></span>
          </button>
          <button className="hover:bg-white/10 p-1.5 rounded-full transition">
            <Mail className="w-5 h-5" />
          </button>
          <button className="hover:bg-white/10 p-1.5 rounded-full transition">
            <Flag className="w-5 h-5" />
          </button>
          <button className="hover:bg-white/10 p-1.5 rounded-full transition">
            <Maximize2 className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-white/20 my-auto"></div>
          <a href="/" target="_blank" className="text-sm font-semibold hover:underline bg-white/20 px-3 py-1.5 rounded-md transition flex items-center gap-1.5">
            <Globe className="w-4 h-4" /> Live Website
          </a>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col z-10">
          {/* Profile Card */}
          <div className="p-6 border-b border-slate-100 flex flex-col items-center text-center">
            <div className="relative w-20 h-20 rounded-full overflow-hidden mb-3 border-2 border-[#3b82f6]">
              <Image 
                src={content.profile?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"} 
                alt="User Profile"
                fill
                className="object-cover"
              />
            </div>
            <h3 className="font-bold text-slate-800 leading-tight">{content.profile?.name || 'Michael'}</h3>
            <span className="text-xs text-slate-500 font-medium">{content.profile?.role || 'Administrator Agent'}</span>
            
            {/* Action Bar */}
            <div className="flex items-center gap-3.5 mt-4 text-slate-400">
              <button className="hover:text-primary transition"><Mail className="w-4 h-4" /></button>
              <button className="hover:text-primary transition"><Settings className="w-4 h-4" /></button>
              <button className="hover:text-primary transition"><Bell className="w-4 h-4" /></button>
              <button className="hover:text-primary transition"><HelpCircle className="w-4 h-4" /></button>
              <button onClick={handleLogout} className="hover:text-rose-500 transition"><LogOut className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">-- MAIN SECTIONS</div>
            <button 
              onClick={() => setActiveTab('hero')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'hero' 
                  ? 'bg-sky-50 text-[#3b82f6]' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Hero Section</span>
            </button>
            <button 
              onClick={() => setActiveTab('about')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'about' 
                  ? 'bg-sky-50 text-[#3b82f6]' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>About Us Section</span>
            </button>
            <button 
              onClick={() => setActiveTab('services')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'services' 
                  ? 'bg-sky-50 text-[#3b82f6]' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Services Grid</span>
            </button>
            <button 
              onClick={() => setActiveTab('footer')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'footer' 
                  ? 'bg-sky-50 text-[#3b82f6]' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>Contact, Footer & CTA</span>
            </button>
            <button 
              onClick={() => setActiveTab('blog')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'blog' 
                  ? 'bg-sky-50 text-[#3b82f6]' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Articles & Blog News</span>
            </button>
            <button 
              onClick={() => setActiveTab('profile-settings')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'profile-settings' 
                  ? 'bg-sky-50 text-[#3b82f6]' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profile & Logo</span>
            </button>
          </nav>

          {/* Footer Save Area */}
          <div className="p-4 border-t border-slate-100">
            <button 
              onClick={handleSave}
              disabled={saving}
              className="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:bg-slate-300 text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm transition flex items-center justify-center gap-2 text-sm"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-8 overflow-y-auto relative">
          {/* Toast Notification */}
          {toast && (
            <div className={`fixed top-20 right-8 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-lg shadow-lg border text-sm font-medium animate-bounce ${
              toast.type === 'success' 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}>
              {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <X className="w-5 h-5 text-rose-600" />}
              <span>{toast.message}</span>
            </div>
          )}

          {/* Page Headers & Breadcrumbs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">App Content Settings</h1>
              <p className="text-slate-500 text-sm mt-0.5">Configure and modify all frontend sections of PT. BSS Indonesia</p>
            </div>
            <div className="text-sm text-slate-500 flex items-center gap-1.5">
              <span>Compass</span>
              <span>/</span>
              <span>Widgets</span>
              <span>/</span>
              <span className="font-semibold text-slate-800 capitalize">{activeTab}</span>
            </div>
          </div>

          {/* Form Card Grid */}
            {/* HERO SECTION FORM */}
            {activeTab === 'hero' && (
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl">
                <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
                <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-sky-500" /> Hero Section Details
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tagline (Uppercase)</label>
                    <input 
                      type="text" 
                      value={content.hero.tagline} 
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, tagline: e.target.value }})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Button Label</label>
                    <input 
                      type="text" 
                      value={content.hero.buttonText} 
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, buttonText: e.target.value }})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                    />
                  </div>
                </div>

                <RichTextEditor 
                  label="Headline Title"
                  value={content.hero.title}
                  onChange={(val) => setContent({ ...content, hero: { ...content.hero, title: val }})}
                  editorClass="rich-text-title"
                />

                <RichTextEditor 
                  label="Hero Description Paragraph"
                  value={content.hero.description}
                  onChange={(val) => setContent({ ...content, hero: { ...content.hero, description: val }})}
                />

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">YouTube Play Link URL</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input 
                        type="text" 
                        value={content.hero.youtubeUrl} 
                        onChange={(e) => setContent({ ...content, hero: { ...content.hero, youtubeUrl: e.target.value }})}
                        className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                        placeholder="e.g. https://www.youtube.com/watch?v=..."
                      />
                      <Play className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    </div>
                  </div>
                </div>

                {/* Hero Image */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Hero Image (Background)</label>
                  <div className="flex items-center gap-6 p-4 border border-slate-200 border-dashed rounded-lg bg-slate-50">
                    <div className="relative w-28 h-20 rounded-md overflow-hidden bg-slate-200 border border-slate-300">
                      <Image src={content.hero.imageUrl} alt="Hero image preview" fill className="object-cover" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <label className="cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold px-3 py-1.5 rounded-md text-xs transition flex items-center gap-1.5">
                          <Upload className="w-3.5 h-3.5" /> Upload File
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => e.target.files?.[0] && handleImageUpload('hero.imageUrl', e.target.files[0])} 
                          />
                        </label>
                      </div>
                      <p className="text-[11px] text-slate-400">Supported formats: JPG, PNG, WEBP. Max file size: 5MB.</p>
                    </div>
                  </div>
                </div>
                </div>
                <div className="lg:col-span-2 space-y-4 lg:sticky lg:top-8 self-start">
                  <div className="px-1 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Live Preview (Desktop Hero)</span>
                    <span className="text-[10px] bg-sky-100 text-[#3b82f6] px-2 py-0.5 rounded font-bold uppercase">Real-time</span>
                  </div>
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg border border-slate-800 bg-slate-950 flex flex-col justify-center px-6 py-8">
                    <div className="absolute inset-0 z-0">
                      <Image 
                        src={content.hero.imageUrl} 
                        alt="Hero preview" 
                        fill 
                        className="object-cover opacity-60" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
                    </div>
                    
                    <div className="relative z-10 space-y-3 text-left">
                      <span className="text-[9px] font-semibold text-primary uppercase tracking-widest">{content.hero.tagline}</span>
                      <h1 
                        className="text-lg md:text-xl font-bold text-white leading-tight rich-text-title" 
                        dangerouslySetInnerHTML={{ __html: content.hero.title }}
                      />
                      <p 
                        className="text-[11px] text-white/80 leading-relaxed max-w-xs rich-text-content" 
                        dangerouslySetInnerHTML={{ __html: content.hero.description }}
                      />
                      <button className="bg-primary hover:bg-primary/90 text-white text-[10px] font-bold px-3.5 py-1.5 rounded transition flex items-center gap-1.5 w-fit">
                        {content.hero.buttonText} <span>→</span>
                      </button>
                    </div>
                    <div className="absolute bottom-6 right-6">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-xs cursor-pointer shadow-md">
                        ▶
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ABOUT US SECTION FORM */}
            {activeTab === 'about' && (
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl">
                <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
                <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-sky-500" /> About Us Section Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tagline</label>
                    <input 
                      type="text" 
                      value={content.about.tagline} 
                      onChange={(e) => setContent({ ...content, about: { ...content.about, tagline: e.target.value }})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Button Label</label>
                    <input 
                      type="text" 
                      value={content.about.buttonText} 
                      onChange={(e) => setContent({ ...content, about: { ...content.about, buttonText: e.target.value }})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                    />
                  </div>
                </div>

                <RichTextEditor 
                  label="Title"
                  value={content.about.title}
                  onChange={(val) => setContent({ ...content, about: { ...content.about, title: val }})}
                  editorClass="rich-text-title"
                />

                <RichTextEditor 
                  label="Description"
                  value={content.about.description}
                  onChange={(val) => setContent({ ...content, about: { ...content.about, description: val }})}
                />

                {/* Checklist Features */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Key Highlight Features</label>
                  <div className="space-y-3">
                    {content.about.features.map((feature: string, i: number) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="flex-shrink-0 bg-emerald-50 text-emerald-600 p-1.5 rounded-full">
                          <Check className="w-4 h-4" />
                        </div>
                        <input 
                          type="text" 
                          value={feature} 
                          onChange={(e) => {
                            const newFeatures = [...content.about.features];
                            newFeatures[i] = e.target.value;
                            setContent({ ...content, about: { ...content.about, features: newFeatures }});
                          }}
                          className="flex-1 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                        />
                        <button 
                          onClick={() => {
                            const newFeatures = content.about.features.filter((_: any, idx: number) => idx !== i);
                            setContent({ ...content, about: { ...content.about, features: newFeatures }});
                          }}
                          className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={() => {
                        setContent({ ...content, about: { ...content.about, features: [...content.about.features, 'New Feature highlight point'] }});
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#3b82f6] hover:underline font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add New Highlight Feature
                    </button>
                  </div>
                </div>

                {/* About Images Grid */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Section Images (3 Workers Pictures)</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Image 1 */}
                    <div className="border border-slate-200 rounded-lg p-3 space-y-3 bg-slate-50">
                      <span className="text-[11px] font-bold text-slate-400 block uppercase">Image Left Top</span>
                      <div className="relative h-28 rounded bg-slate-200 overflow-hidden border">
                        <Image src={content.about.image1} alt="Worker Left Top" fill className="object-cover" />
                      </div>
                      <label className="cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold py-1 px-3 rounded text-[11px] block text-center transition">
                        Upload Image
                        <input type="file" className="hidden" onChange={(e) => e.target.files?.[0] && handleImageUpload('about.image1', e.target.files[0])} />
                      </label>
                    </div>

                    {/* Image 2 */}
                    <div className="border border-slate-200 rounded-lg p-3 space-y-3 bg-slate-50">
                      <span className="text-[11px] font-bold text-slate-400 block uppercase">Image Left Bottom</span>
                      <div className="relative h-28 rounded bg-slate-200 overflow-hidden border">
                        <Image src={content.about.image2} alt="Worker Left Bottom" fill className="object-cover" />
                      </div>
                      <label className="cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold py-1 px-3 rounded text-[11px] block text-center transition">
                        Upload Image
                        <input type="file" className="hidden" onChange={(e) => e.target.files?.[0] && handleImageUpload('about.image2', e.target.files[0])} />
                      </label>
                    </div>

                    {/* Image 3 */}
                    <div className="border border-slate-200 rounded-lg p-3 space-y-3 bg-slate-50">
                      <span className="text-[11px] font-bold text-slate-400 block uppercase">Image Right Tall</span>
                      <div className="relative h-28 rounded bg-slate-200 overflow-hidden border">
                        <Image src={content.about.image3} alt="Worker Right Tall" fill className="object-cover" />
                      </div>
                      <label className="cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold py-1 px-3 rounded text-[11px] block text-center transition">
                        Upload Image
                        <input type="file" className="hidden" onChange={(e) => e.target.files?.[0] && handleImageUpload('about.image3', e.target.files[0])} />
                      </label>
                    </div>
                  </div>
                </div>
                </div>
                <div className="lg:col-span-2 space-y-4 lg:sticky lg:top-8 self-start">
                  <div className="px-1 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Live Preview (About Us)</span>
                    <span className="text-[10px] bg-sky-100 text-[#3b82f6] px-2 py-0.5 rounded font-bold uppercase">Real-time</span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-lg space-y-4 text-slate-800 text-left">
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold text-primary tracking-wider uppercase block">{content.about.tagline}</span>
                      <h2 
                        className="text-base font-bold text-slate-900 leading-snug rich-text-title" 
                        dangerouslySetInnerHTML={{ __html: content.about.title }}
                      />
                      <p 
                        className="text-[11px] text-slate-500 leading-relaxed rich-text-content" 
                        dangerouslySetInnerHTML={{ __html: content.about.description }}
                      />
                    </div>
                    <div className="space-y-1.5">
                      {content.about.features.map((feature: string, i: number) => (
                        <div key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-[10px] text-slate-700 font-medium leading-tight">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 pt-2">
                      <div className="relative aspect-[4/3] rounded overflow-hidden border">
                        <Image src={content.about.image1} alt="Image 1" fill className="object-cover" />
                      </div>
                      <div className="relative aspect-[4/3] rounded overflow-hidden border">
                        <Image src={content.about.image2} alt="Image 2" fill className="object-cover" />
                      </div>
                      <div className="relative aspect-[4/3] rounded overflow-hidden border">
                        <Image src={content.about.image3} alt="Image 3" fill className="object-cover" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SERVICES SECTION FORM */}
            {activeTab === 'services' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 max-w-4xl space-y-6">
                <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-sky-500" /> Services Settings
                </h2>

                <div className="space-y-6">
                  {content.services.list.map((service: any, index: number) => (
                    <div key={index} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="font-bold text-sm text-[#3b82f6]">Service #{index + 1}</span>
                        <div className="flex items-center gap-2">
                          <label className="block text-xs font-bold text-slate-400 uppercase mr-1">Icon Emoji</label>
                          <input 
                            type="text"
                            value={service.icon}
                            onChange={(e) => {
                              const newList = [...content.services.list];
                              newList[index] = { ...service, icon: e.target.value };
                              setContent({ ...content, services: { ...content.services, list: newList }});
                            }}
                            className="w-12 text-center py-1 border rounded focus:outline-none focus:ring-1 focus:ring-[#3b82f6] text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Service Title</label>
                          <input 
                            type="text" 
                            value={service.title} 
                            onChange={(e) => {
                              const newList = [...content.services.list];
                              newList[index] = { ...service, title: e.target.value };
                              setContent({ ...content, services: { ...content.services, list: newList }});
                            }}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Service Description</label>
                          <textarea 
                            rows={2}
                            value={service.description} 
                            onChange={(e) => {
                              const newList = [...content.services.list];
                              newList[index] = { ...service, description: e.target.value };
                              setContent({ ...content, services: { ...content.services, list: newList }});
                            }}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CONTACT & FOOTER SECTION FORM */}
            {activeTab === 'footer' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 max-w-4xl space-y-6">
                <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-sky-500" /> Contact, Footer & CTA Settings
                </h2>

                {/* CTA BANNER SETTINGS */}
                <div className="border-b border-slate-100 pb-6">
                  <h3 className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-4">Call-to-Action (CTA) Green Banner</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">CTA Tagline</label>
                      <input 
                        type="text" 
                        value={content.cta?.tagline || ''} 
                        onChange={(e) => setContent({ 
                          ...content, 
                          cta: { ...content.cta, tagline: e.target.value } 
                        })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">CTA Button Text</label>
                      <input 
                        type="text" 
                        value={content.cta?.buttonText || ''} 
                        onChange={(e) => setContent({ 
                          ...content, 
                          cta: { ...content.cta, buttonText: e.target.value } 
                        })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">CTA Title</label>
                    <input 
                      type="text" 
                      value={content.cta?.title || ''} 
                      onChange={(e) => setContent({ 
                        ...content, 
                        cta: { ...content.cta, title: e.target.value } 
                      })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Support Email Address</label>
                    <div className="relative">
                      <input 
                        type="email" 
                        value={content.footer.email} 
                        onChange={(e) => setContent({ ...content, footer: { ...content.footer, email: e.target.value }})}
                        className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                      />
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Support Phone Number</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={content.footer.phone} 
                        onChange={(e) => setContent({ ...content, footer: { ...content.footer, phone: e.target.value }})}
                        className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                      />
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">WhatsApp Number (Floating Button)</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={content.whatsapp || ''} 
                        onChange={(e) => setContent({ ...content, whatsapp: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                        placeholder="e.g. 082111005978"
                      />
                      <MessageSquare className="w-4 h-4 text-emerald-500 absolute left-3 top-3" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Working Hours</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={content.footer.workingHours} 
                        onChange={(e) => setContent({ ...content, footer: { ...content.footer, workingHours: e.target.value }})}
                        className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                      />
                      <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Office Address</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={content.footer.address} 
                        onChange={(e) => setContent({ ...content, footer: { ...content.footer, address: e.target.value }})}
                        className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                      />
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Footer Description Text</label>
                  <textarea 
                    rows={4}
                    value={content.footer.description} 
                    onChange={(e) => setContent({ ...content, footer: { ...content.footer, description: e.target.value }})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm leading-relaxed"
                  />
                </div>
              </div>
            )}

            {/* BLOG SECTION FORM */}
            {activeTab === 'blog' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 max-w-4xl space-y-6">
                <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-sky-500" /> Articles & Blog News Settings
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tagline (Uppercase)</label>
                    <input 
                      type="text" 
                      value={content.blog?.tagline || ''} 
                      onChange={(e) => setContent({ 
                        ...content, 
                        blog: { ...content.blog, tagline: e.target.value } 
                      })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Section Title</label>
                    <input 
                      type="text" 
                      value={content.blog?.title || ''} 
                      onChange={(e) => setContent({ 
                        ...content, 
                        blog: { ...content.blog, title: e.target.value } 
                      })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-6 pt-4 border-t border-slate-100">
                  <h3 className="font-bold text-slate-700 text-sm">Blog Posts (3 Articles)</h3>
                  {content.blog?.list?.map((post: any, index: number) => (
                    <div key={index} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="font-bold text-sm text-[#3b82f6]">Post #{index + 1}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Post Title</label>
                          <input 
                            type="text" 
                            value={post.title} 
                            onChange={(e) => {
                              const newList = [...content.blog.list];
                              newList[index] = { ...post, title: e.target.value };
                              setContent({ ...content, blog: { ...content.blog, list: newList }});
                            }}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Post Date</label>
                          <input 
                            type="text" 
                            value={post.date} 
                            onChange={(e) => {
                              const newList = [...content.blog.list];
                              newList[index] = { ...post, date: e.target.value };
                              setContent({ ...content, blog: { ...content.blog, list: newList }});
                            }}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Author</label>
                          <input 
                            type="text" 
                            value={post.author} 
                            onChange={(e) => {
                              const newList = [...content.blog.list];
                              newList[index] = { ...post, author: e.target.value };
                              setContent({ ...content, blog: { ...content.blog, list: newList }});
                            }}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Comments Description</label>
                          <input 
                            type="text" 
                            value={post.commentsCount} 
                            onChange={(e) => {
                              const newList = [...content.blog.list];
                              newList[index] = { ...post, commentsCount: e.target.value };
                              setContent({ ...content, blog: { ...content.blog, list: newList }});
                            }}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                          />
                        </div>
                      </div>

                      {/* Post Image Upload */}
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Article Image</label>
                        <div className="flex items-center gap-4 p-3 border border-slate-200 border-dashed rounded-lg bg-white">
                          <div className="relative w-20 h-16 rounded overflow-hidden bg-slate-100 border">
                            {post.imageUrl && (
                              <Image 
                                src={post.imageUrl} 
                                alt="Post preview" 
                                fill 
                                className="object-cover"
                              />
                            )}
                          </div>
                          <div>
                            <label className="cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold px-3 py-1.5 rounded text-xs transition flex items-center gap-1.5">
                              <Upload className="w-3.5 h-3.5" /> Upload Image
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => e.target.files?.[0] && handleImageUpload(`blog.list.${index}`, e.target.files[0])} 
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROFILE & LOGO SETTINGS FORM */}
            {activeTab === 'profile-settings' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 max-w-4xl space-y-6">
                <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#3b82f6]" /> Profile & Logo Settings
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Admin Name</label>
                    <input 
                      type="text" 
                      value={content.profile?.name || ''} 
                      onChange={(e) => setContent({ 
                        ...content, 
                        profile: { ...content.profile, name: e.target.value } 
                      })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Admin Role</label>
                    <input 
                      type="text" 
                      value={content.profile?.role || ''} 
                      onChange={(e) => setContent({ 
                        ...content, 
                        profile: { ...content.profile, role: e.target.value } 
                      })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                    />
                  </div>
                </div>

                {/* Admin Avatar */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Admin Avatar Photo</label>
                  <div className="flex items-center gap-6 p-4 border border-slate-200 border-dashed rounded-lg bg-slate-50">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden bg-slate-200 border border-slate-300">
                      <Image 
                        src={content.profile?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"} 
                        alt="Avatar preview" 
                        fill 
                        className="object-cover" 
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <label className="cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold px-3 py-1.5 rounded-md text-xs transition flex items-center gap-1.5">
                          <Upload className="w-3.5 h-3.5" /> Upload Photo
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => e.target.files?.[0] && handleImageUpload('profile.avatar', e.target.files[0])} 
                          />
                        </label>
                      </div>
                      <p className="text-[11px] text-slate-400">Supported formats: JPG, PNG, WEBP. Max size: 2MB.</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h3 className="font-bold text-slate-800 text-sm mb-4">Website Logo & Branding</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Website Brand Name</label>
                      <input 
                        type="text" 
                        value={content.site?.name || ''} 
                        onChange={(e) => setContent({ 
                          ...content, 
                          site: { ...content.site, name: e.target.value } 
                        })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm"
                      />
                    </div>
                  </div>

                  {/* Site Logo */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Website Brand Logo Icon</label>
                    <div className="flex items-center gap-6 p-4 border border-slate-200 border-dashed rounded-lg bg-slate-50">
                      <div className="relative w-20 h-10 rounded bg-white border border-slate-300 flex items-center justify-center p-1">
                        <Image 
                          src={content.site?.logo || "/bss-logo.png"} 
                          alt="Logo preview" 
                          fill 
                          className="object-contain" 
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <label className="cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold px-3 py-1.5 rounded-md text-xs transition flex items-center gap-1.5">
                            <Upload className="w-3.5 h-3.5" /> Upload Logo
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={(e) => e.target.files?.[0] && handleImageUpload('site.logo', e.target.files[0])} 
                            />
                          </label>
                        </div>
                        <p className="text-[11px] text-slate-400">Supported formats: PNG, SVG, JPG. Transparent background recommended.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
        </main>
      </div>
    </div>
  );
}
