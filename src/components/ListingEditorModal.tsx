import { useEffect, useState } from 'react';
import { Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  DEFAULT_CUSTOMIZATIONS,
  MenuItem,
  OwnerCustomizations,
} from '../data/business';

interface ListingEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  customizations: OwnerCustomizations;
  onSave: (updated: OwnerCustomizations) => void;
}

export function ListingEditorModal({
  isOpen,
  onClose,
  customizations,
  onSave,
}: ListingEditorModalProps) {
  const [draft, setDraft] = useState<OwnerCustomizations>(customizations);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Mains');
  const [newPrice, setNewPrice] = useState('');
  const [newDesc, setNewDesc] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(customizations);
    }
  }, [isOpen, customizations]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleAddItem() {
    const trimmedName = newName.trim();
    if (!trimmedName) return;
    const item: MenuItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      category: newCategory.trim() || 'Menu',
      priceZar: newPrice.trim(),
      description: newDesc.trim(),
    };
    setDraft((prev) => ({
      ...prev,
      menuItems: [...prev.menuItems, item],
    }));
    setNewName('');
    setNewPrice('');
    setNewDesc('');
  }

  function handleRemoveItem(id: string) {
    setDraft((prev) => ({
      ...prev,
      menuItems: prev.menuItems.filter((item) => item.id !== id),
    }));
  }

  function handleReset() {
    setDraft(DEFAULT_CUSTOMIZATIONS);
    onSave(DEFAULT_CUSTOMIZATIONS);
    onClose();
  }

  function handleSaveSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave(draft);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#162620]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 flex h-full w-full max-w-xl flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#DFE4DC] px-6 py-4">
          <div>
            <h2 id="editor-title" className="font-display text-xl font-medium text-[#162620]">
              Manage {BUSINESS_INFO.name} Listing
            </h2>
            <p className="mt-0.5 text-xs text-[#66756D]">
              Preview your menu, description, and social pages on this device.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close listing editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#4C5D55] transition-colors hover:bg-[#EFF2ED] hover:text-[#162620]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSaveSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
            <div>
              <label htmlFor="about-bio" className="block text-sm font-medium text-[#162620]">
                About Description
              </label>
              <textarea
                id="about-bio"
                rows={3}
                value={draft.aboutBio}
                onChange={(e) => setDraft({ ...draft, aboutBio: e.target.value })}
                placeholder="Share what S K'more Foods specializes in and serves..."
                className="mt-1.5 w-full rounded-md border border-[#C9D0C6] bg-white px-3 py-2 text-sm text-[#162620] placeholder:text-[#66756D] focus:border-[#162620] focus:outline-none focus:ring-2 focus:ring-[#162620]/20"
              />
            </div>

            <div>
              <label htmlFor="delivery-note" className="block text-sm font-medium text-[#162620]">
                Ordering &amp; Delivery Note
              </label>
              <textarea
                id="delivery-note"
                rows={2}
                value={draft.deliveryNote}
                onChange={(e) => setDraft({ ...draft, deliveryNote: e.target.value })}
                placeholder="e.g. Collection at 36 Kowie Street, delivery available around Stilfontein."
                className="mt-1.5 w-full rounded-md border border-[#C9D0C6] bg-white px-3 py-2 text-sm text-[#162620] placeholder:text-[#66756D] focus:border-[#162620] focus:outline-none focus:ring-2 focus:ring-[#162620]/20"
              />
            </div>

            <div className="border-t border-[#DFE4DC] pt-6">
              <h3 className="font-sans text-sm font-semibold text-[#162620]">
                Menu Items ({draft.menuItems.length})
              </h3>

              {draft.menuItems.length > 0 && (
                <ul className="mt-3 divide-y divide-[#DFE4DC] rounded-lg border border-[#DFE4DC]">
                  {draft.menuItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 px-4 py-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#162620]">
                          {item.name}
                          {item.priceZar && (
                            <span className="ml-2 text-[#4C5D55] tabular-nums">
                              R{item.priceZar.replace(/^R/i, '')}
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[#66756D]">
                          {item.category}
                          {item.description ? ` · ${item.description}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#66756D] transition-colors hover:bg-[#EFF2ED] hover:text-[#162620]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 space-y-3 rounded-lg bg-[#F8F9F7] p-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="new-item-name"
                      className="block text-xs font-medium text-[#4C5D55]"
                    >
                      Item Name
                    </label>
                    <input
                      id="new-item-name"
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Daily Special"
                      className="mt-1 min-h-[40px] w-full rounded-md border border-[#C9D0C6] bg-white px-3 py-1.5 text-sm text-[#162620] focus:border-[#162620] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label
                        htmlFor="new-item-category"
                        className="block text-xs font-medium text-[#4C5D55]"
                      >
                        Category
                      </label>
                      <input
                        id="new-item-category"
                        type="text"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        placeholder="Mains"
                        className="mt-1 min-h-[40px] w-full rounded-md border border-[#C9D0C6] bg-white px-3 py-1.5 text-sm text-[#162620] focus:border-[#162620] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="new-item-price"
                        className="block text-xs font-medium text-[#4C5D55]"
                      >
                        Price (R)
                      </label>
                      <input
                        id="new-item-price"
                        type="text"
                        inputMode="decimal"
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        placeholder="65"
                        className="mt-1 min-h-[40px] w-full rounded-md border border-[#C9D0C6] bg-white px-3 py-1.5 text-sm text-[#162620] tabular-nums focus:border-[#162620] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="new-item-desc"
                    className="block text-xs font-medium text-[#4C5D55]"
                  >
                    Short Description (optional)
                  </label>
                  <input
                    id="new-item-desc"
                    type="text"
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="What's included"
                    className="mt-1 min-h-[40px] w-full rounded-md border border-[#C9D0C6] bg-white px-3 py-1.5 text-sm text-[#162620] focus:border-[#162620] focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleAddItem}
                  disabled={!newName.trim()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#162620] bg-white px-3.5 py-1.5 text-xs font-medium text-[#162620] transition-colors hover:bg-[#EFF2ED] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Menu Item</span>
                </button>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#DFE4DC] pt-6">
              <h3 className="font-sans text-sm font-semibold text-[#162620]">
                Social Media Links (optional)
              </h3>
              <div>
                <label htmlFor="fb-url" className="block text-xs font-medium text-[#4C5D55]">
                  Facebook Page URL
                </label>
                <input
                  id="fb-url"
                  type="text"
                  value={draft.facebookUrl}
                  onChange={(e) => setDraft({ ...draft, facebookUrl: e.target.value })}
                  placeholder="https://facebook.com/..."
                  className="mt-1 min-h-[40px] w-full rounded-md border border-[#C9D0C6] bg-white px-3 py-1.5 text-sm text-[#162620] focus:border-[#162620] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="ig-url" className="block text-xs font-medium text-[#4C5D55]">
                  Instagram URL
                </label>
                <input
                  id="ig-url"
                  type="text"
                  value={draft.instagramUrl}
                  onChange={(e) => setDraft({ ...draft, instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/..."
                  className="mt-1 min-h-[40px] w-full rounded-md border border-[#C9D0C6] bg-white px-3 py-1.5 text-sm text-[#162620] focus:border-[#162620] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="tt-url" className="block text-xs font-medium text-[#4C5D55]">
                  TikTok URL
                </label>
                <input
                  id="tt-url"
                  type="text"
                  value={draft.tiktokUrl}
                  onChange={(e) => setDraft({ ...draft, tiktokUrl: e.target.value })}
                  placeholder="https://tiktok.com/@..."
                  className="mt-1 min-h-[40px] w-full rounded-md border border-[#C9D0C6] bg-white px-3 py-1.5 text-sm text-[#162620] focus:border-[#162620] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DFE4DC] bg-[#F8F9F7] px-6 py-4">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#4C5D55] transition-colors hover:text-[#162620]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset to Public Listing</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-md border border-[#C9D0C6] bg-white px-4 py-2 text-sm font-medium text-[#162620] transition-colors hover:bg-[#EFF2ED]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-md bg-[#162620] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#223930]"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
