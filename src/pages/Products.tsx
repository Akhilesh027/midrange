// src/pages/Products.tsx
import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ChevronRight, SlidersHorizontal, Search, X } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// API endpoints
const API_PRODUCTS = "https://api.jsgallor.com/api/midrange/products";
const API_ADMIN = "https://api.jsgallor.com/api/admin";

// Pagination settings
const PRODUCTS_PER_PAGE = 12; // adjust as needed

// ---------- types (unchanged) ----------
type ProductDB = {
  _id: string;
  name: string;
  category: string;
  subcategory?: string;
  price: number;
  discount?: number;
  image: string;
  galleryImages?: string[];
  material?: string;
  color?: any;
  status?: string;
  tier?: string;
  availability?: string;
  quantity?: number;
  description?: string;
  shortDescription?: string;
};

type MappedProduct = {
  _id: string;
  name: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  image: string;
  inStock?: boolean;
  color?: string;
  material?: string;
  rating?: number;
  reviews?: number;
  tags?: string[];
  colors?: string[];
  colorList: string[];
};

const COLOR_NAMES: Record<string, string> = {
  "#FFFFFF": "White",
  "#F5F5F5": "Off-White",
  "#F5F5DC": "Beige",
  "#F5E6D3": "Cream",
  "#EED9C4": "Almond",
  "#E0D0B8": "Sand",
  "#8B7355": "Warm Brown",
  "#5B3A29": "Brown",
  "#4A3525": "Dark Brown",
  "#6F4E37": "Coffee",
  "#1C1C1C": "Black",
  "#000000": "Black",
  "#4A4A4A": "Charcoal Grey",
  "#808080": "Grey",
  "#D3D3D3": "Light Grey",
  "#A9A9A9": "Medium Grey",
  "#636B2F": "Olive Green",
  "#4A6741": "Forest Green",
  "#5B7C99": "Slate Blue",
  "#2C3E50": "Navy Blue",
  "#C0C0C0": "Silver",
  "#D4AF37": "Gold",
  "#B87333": "Copper",
  "#8B4513": "Saddle Brown",
  "#A0522D": "Sienna",
  "#CD853F": "Peru",
  "#D2B48C": "Tan",
  "#DEB887": "Burlywood",
};

function extractColorList(raw: any): string[] {
  if (!raw) return [];
  const rawList = Array.isArray(raw) ? raw : [raw];
  const results: string[] = [];

  for (const item of rawList) {
    if (typeof item !== "string") continue;
    const str = item.trim();
    if (!str) continue;

    // Check if string contains multiple hex colors like #F5E6D3#4A4A4A...
    const hexMatches = str.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}/g);
    if (hexMatches && hexMatches.length > 0) {
      for (const hex of hexMatches) {
        results.push(hex.toUpperCase());
      }
      const textPart = str.replace(/#[0-9a-fA-F]{3,6}|→|->|[,|\/]/g, " ").trim();
      if (textPart && textPart.length > 1 && !/^#/.test(textPart)) {
        textPart.split(/\s+/).forEach((w) => {
          if (w && w.length > 1 && isNaN(Number(w))) results.push(w.trim());
        });
      }
    } else {
      const parts = str.split(/[,;\/|]+/g).map((s) => s.trim()).filter(Boolean);
      results.push(...parts);
    }
  }

  return Array.from(new Set(results.filter(Boolean)));
}

function formatColorLabel(color: string): string {
  const trimmed = color.trim();
  const upper = trimmed.toUpperCase();
  if (COLOR_NAMES[upper]) {
    return `${COLOR_NAMES[upper]} (${upper})`;
  }
  if (/^#[0-9A-F]{3,6}$/i.test(trimmed)) {
    return trimmed.toUpperCase();
  }
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function computeDiscount(price: number, discountPercent: number) {
  const finalPrice = discountPercent > 0 ? Math.round(price * (1 - discountPercent / 100)) : price;
  const originalPrice = price;
  return { finalPrice, originalPrice };
}

function mapDbToProduct(p: ProductDB): MappedProduct {
  const discountPercent = Number(p.discount || 0);
  const { finalPrice, originalPrice } = computeDiscount(Number(p.price || 0), discountPercent);
  const colorList = extractColorList(p.color);

  return {
    _id: p._id,
    name: p.name,
    price: finalPrice,
    originalPrice,
    discountPercent,
    image: p.image,
    inStock: (p.quantity ?? 0) > 0 && p.availability?.toLowerCase() !== "out of stock",
    color: colorList[0] || (typeof p.color === "string" ? p.color : ""),
    material: p.material,
    rating: 0,
    reviews: 0,
    tags: [],
    colors: colorList,
    colorList,
  };
}

const norm = (s?: string | null) => String(s || "").trim().toLowerCase();
const getCatId = (c?: ApiCategory | null) => String(c?._id || c?.id || "");
const getParentId = (c?: ApiCategory | null) => String(c?.parentId || c?.parent || c?.parentCategory || "");

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const { categorySlug, subSlug } = useParams() as {
    categorySlug?: string;
    subSlug?: string;
  };

  const urlCategory = categorySlug || searchParams.get("cat") || "";
  const urlSub = subSlug || searchParams.get("sub") || "";

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [rawProducts, setRawProducts] = useState<ProductDB[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState(urlSub);
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [cats, setCats] = useState<ApiCategory[]>([]);
  const [catLoading, setCatLoading] = useState(false);

  // Sync selected category/subcategory with URL params
  useEffect(() => {
    setSelectedCategory(urlCategory);
    setSelectedSubcategory(urlSub);
  }, [urlCategory, urlSub]);

  // Reset page when category or subcategory changes (so we start at page 1)
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedSubcategory]);

  // Fetch categories
  useEffect(() => {
    const fetchCats = async () => {
      try {
        setCatLoading(true);
        const urls = [
          `${API_ADMIN}/categories?segment=all&status=active&level=all&sort=order&limit=200`,
          `${API_ADMIN}/categories?segment=midrange&status=active&level=all&sort=order&limit=200`,
        ];
        const [r1, r2] = await Promise.all(urls.map((u) => fetch(u)));
        const j1 = await r1.json().catch(() => ({}));
        const j2 = await r2.json().catch(() => ({}));

        let a1: ApiCategory[] = Array.isArray(j1) ? j1 : j1?.data?.items || j1?.data || [];
        let a2: ApiCategory[] = Array.isArray(j2) ? j2 : j2?.data?.items || j2?.data || [];

        const map = new Map<string, ApiCategory>();
        [...a1, ...a2].forEach((c) => {
          if (!c?.slug) return;
          const id = getCatId(c);
          const key = id || c.slug;
          map.set(key, { ...c, id: c.id || c._id, _id: c._id || c.id });
        });

        let merged = Array.from(map.values());
        merged = merged
          .filter((c) => {
            if (c.status && c.status !== "active") return false;
            if (typeof c.showOnWebsite === "boolean" && !c.showOnWebsite) return false;
            if (typeof c.showInNavbar === "boolean" && !c.showInNavbar) return false;
            const seg = norm(c.segment);
            if (seg && seg !== "all" && seg !== "midrange") return false;
            return true;
          })
          .sort((a, b) => Number(a.order || 0) - Number(b.order || 0) || a.name.localeCompare(b.name));

        setCats(merged);
      } catch {
        setCats([]);
      } finally {
        setCatLoading(false);
      }
    };
    fetchCats();
  }, []);

  const parentCats = useMemo(() => cats.filter((c) => !getParentId(c)), [cats]);
  const selectedParentObj = useMemo(
    () => parentCats.find((p) => p.slug === selectedCategory) || null,
    [parentCats, selectedCategory]
  );
  const subCatsOfSelected = useMemo(() => {
    if (!selectedParentObj) return [];
    const parentId = getCatId(selectedParentObj);
    return cats
      .filter((c) => getParentId(c) === parentId)
      .sort((a, b) => Number(a.order || 0) - Number(b.order || 0) || a.name.localeCompare(b.name));
  }, [cats, selectedParentObj]);

  // Fetch products with pagination
  useEffect(() => {
    let alive = true;
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        if (selectedCategory) params.set("category", selectedCategory);
        if (selectedSubcategory) params.set("subcategory", selectedSubcategory);
        params.set("page", String(currentPage));
        params.set("limit", String(PRODUCTS_PER_PAGE));

        const url = `${API_PRODUCTS}?${params.toString()}`;
        const res = await fetch(url, { headers: { "Content-Type": "application/json" } });
        if (!res.ok) throw new Error(await res.text() || "Failed to load products");

        const json = await res.json();

        // Extract products array (supports multiple API shapes)
        let list: ProductDB[] = [];
        if (Array.isArray(json?.data)) list = json.data;
        else if (Array.isArray(json?.data?.items)) list = json.data.items;
        else if (Array.isArray(json?.products)) list = json.products;
        else if (Array.isArray(json)) list = json;

        // Extract pagination metadata (supports common names)
        let total = 0;
        let pages = 1;
        if (json?.total !== undefined) total = Number(json.total);
        else if (json?.totalCount !== undefined) total = Number(json.totalCount);
        else if (json?.pagination?.total !== undefined) total = Number(json.pagination.total);

        if (json?.totalPages !== undefined) pages = Number(json.totalPages);
        else if (json?.pages !== undefined) pages = Number(json.pages);
        else if (json?.pagination?.pages !== undefined) pages = Number(json.pagination.pages);
        else if (total > 0) pages = Math.ceil(total / PRODUCTS_PER_PAGE);

        if (alive) {
          setRawProducts(list);
          setTotalPages(pages > 0 ? pages : 1);
        }
      } catch (e: any) {
        if (alive) setError(e?.message || "Something went wrong");
      } finally {
        if (alive) setLoading(false);
      }
    };
    fetchProducts();
    return () => { alive = false; };
  }, [selectedCategory, selectedSubcategory, currentPage]);

  const products = useMemo(() => rawProducts.map(mapDbToProduct), [rawProducts]);

  // Client‑side filtering (search, material, color)
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMaterial = !selectedMaterial || p.material === selectedMaterial;
      const matchesColor =
        !selectedColor ||
        p.colorList.some((c) => {
          const normC = c.trim().toLowerCase();
          const normSelected = selectedColor.trim().toLowerCase();
          if (normC === normSelected) return true;
          if (COLOR_NAMES[c.toUpperCase()]?.toLowerCase() === normSelected) return true;
          if (COLOR_NAMES[selectedColor.toUpperCase()]?.toLowerCase() === normC) return true;
          return false;
        });
      return matchesSearch && matchesMaterial && matchesColor;
    });
  }, [products, searchTerm, selectedMaterial, selectedColor]);

  const materials = useMemo(() => {
    const set = new Set(products.map((p) => p.material).filter(Boolean) as string[]);
    return Array.from(set).sort();
  }, [products]);

  const colors = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      p.colorList.forEach((c) => set.add(c));
    });
    return Array.from(set).sort((a, b) => formatColorLabel(a).localeCompare(formatColorLabel(b)));
  }, [products]);

  const activeFilters = [selectedCategory, selectedSubcategory, selectedMaterial, selectedColor, searchTerm].filter(Boolean).length;

  const syncUrl = (cat: string, sub: string) => {
    const next = new URLSearchParams(searchParams);
    if (cat) next.set("cat", cat);
    else next.delete("cat");
    if (sub) next.set("sub", sub);
    else next.delete("sub");
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSelectedCategory("");
    setSelectedSubcategory("");
    setSelectedMaterial("");
    setSelectedColor("");
    setSearchTerm("");
    setCurrentPage(1);
    syncUrl("", "");
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedSubcategory("");
    syncUrl(cat, "");
  };

  const handleSubcategoryChange = (sub: string) => {
    setSelectedSubcategory(sub);
    syncUrl(selectedCategory, sub);
  };

  const pageTitle = useMemo(() => {
    const parentName = selectedParentObj?.name || "Products";
    const subName = subCatsOfSelected.find((s) => s.slug === selectedSubcategory)?.name;
    if (subName) return `${parentName} / ${subName}`;
    if (selectedParentObj) return parentName;
    return "Our Collection";
  }, [selectedParentObj, selectedSubcategory, subCatsOfSelected]);

  // Pagination helpers
  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);
    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }
    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return (
      <div className="flex justify-center items-center gap-2 mt-10">
        <Button
          variant="outline"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="border-[#dce6c3] text-[#f3f7e8] bg-transparent hover:bg-[#eef4df] hover:text-[#3f4f22] disabled:opacity-50"
        >
          Previous
        </Button>
        {startPage > 1 && (
          <>
            <Button
              variant="outline"
              onClick={() => goToPage(1)}
              className="border-[#dce6c3] text-[#f3f7e8] bg-transparent hover:bg-[#eef4df] hover:text-[#3f4f22]"
            >
              1
            </Button>
            {startPage > 2 && <span className="text-[#d6dfbd]">…</span>}
          </>
        )}
        {pages.map((p) => (
          <Button
            key={p}
            variant={p === currentPage ? "default" : "outline"}
            onClick={() => goToPage(p)}
            className={
              p === currentPage
                ? "bg-[#eef4df] text-[#3f4f22] hover:bg-[#dde8c2]"
                : "border-[#dce6c3] text-[#f3f7e8] bg-transparent hover:bg-[#eef4df] hover:text-[#3f4f22]"
            }
          >
            {p}
          </Button>
        ))}
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="text-[#d6dfbd]">…</span>}
            <Button
              variant="outline"
              onClick={() => goToPage(totalPages)}
              className="border-[#dce6c3] text-[#f3f7e8] bg-transparent hover:bg-[#eef4df] hover:text-[#3f4f22]"
            >
              {totalPages}
            </Button>
          </>
        )}
        <Button
          variant="outline"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="border-[#dce6c3] text-[#f3f7e8] bg-transparent hover:bg-[#eef4df] hover:text-[#3f4f22] disabled:opacity-50"
        >
          Next
        </Button>
      </div>
    );
  };

  return (
    <Layout>
      <div className="min-h-screen bg-[#556b2f] text-[#f4f7ec]">
        {/* Breadcrumb (unchanged) */}
        <nav className="bg-[#4b5e29] py-3 border-b border-white/10">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-[#eef4df] hover:underline">Home</Link>
              <ChevronRight className="w-4 h-4 text-[#d6dfbd]" />
              <span className="text-[#d6dfbd]">Products</span>
              {selectedCategory && (
                <>
                  <ChevronRight className="w-4 h-4 text-[#d6dfbd]" />
                  <span className="text-[#d6dfbd]">{selectedParentObj?.name || selectedCategory}</span>
                </>
              )}
              {selectedSubcategory && (
                <>
                  <ChevronRight className="w-4 h-4 text-[#d6dfbd]" />
                  <span className="text-[#d6dfbd]">
                    {subCatsOfSelected.find((s) => s.slug === selectedSubcategory)?.name || selectedSubcategory}
                  </span>
                </>
              )}
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar filters (unchanged) */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 bg-[#4b5e29] rounded-xl border border-white/10 p-5">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-semibold text-[#f4f7ec]">Filters</h3>
                  {activeFilters > 0 && (
                    <button onClick={clearFilters} className="text-xs text-[#eef4df] hover:underline">
                      Clear all
                    </button>
                  )}
                </div>
                <div className="relative mb-5">
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-[#3f4f22] border-[#5e7740] text-[#f7faef] placeholder:text-[#d5dfbb]"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#d6dfbd]" />
                </div>
                <div className="mb-5">
                  <label className="block text-sm font-medium text-[#f4f7ec] mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#3f4f22] border border-[#5e7740] text-[#f7faef] focus:border-[#eef4df] focus:outline-none"
                  >
                    <option value="">{catLoading ? "Loading..." : "All Categories"}</option>
                    {parentCats.map((cat) => (
                      <option key={getCatId(cat) || cat.slug} value={cat.slug}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-5">
                  <label className="block text-sm font-medium text-[#f4f7ec] mb-2">Subcategory</label>
                  <select
                    value={selectedSubcategory}
                    onChange={(e) => handleSubcategoryChange(e.target.value)}
                    disabled={!selectedCategory || subCatsOfSelected.length === 0}
                    className="w-full px-3 py-2 rounded-lg bg-[#3f4f22] border border-[#5e7740] text-[#f7faef] focus:border-[#eef4df] focus:outline-none disabled:opacity-60"
                  >
                    <option value="">
                      {!selectedCategory ? "Select category first" : subCatsOfSelected.length ? "All Subcategories" : "No subcategories"}
                    </option>
                    {subCatsOfSelected.map((sub) => (
                      <option key={getCatId(sub) || sub.slug} value={sub.slug}>{sub.name}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-5">
                  <label className="block text-sm font-medium text-[#f4f7ec] mb-2">Material</label>
                  <select
                    value={selectedMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#3f4f22] border border-[#5e7740] text-[#f7faef] focus:border-[#eef4df] focus:outline-none"
                  >
                    <option value="">All Materials</option>
                    {materials.map((mat) => <option key={mat} value={mat}>{mat}</option>)}
                  </select>
                </div>
                <div className="mb-5">
                  <label className="block text-sm font-medium text-[#f4f7ec] mb-2">Color</label>
                  <select
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#3f4f22] border border-[#5e7740] text-[#f7faef] focus:border-[#eef4df] focus:outline-none"
                  >
                    <option value="">All Colors</option>
                    {colors.map((c) => (
                      <option key={c} value={c}>
                        {formatColorLabel(c)}
                      </option>
                    ))}
                  </select>
                </div>
                <Button
                  className="w-full bg-[#eef4df] text-[#3f4f22] hover:bg-[#dde8c2]"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  Apply Filters
                  {activeFilters > 0 && <span className="ml-2 bg-[#3f4f22] text-[#eef4df] px-2 py-0.5 rounded text-xs">{activeFilters}</span>}
                </Button>
              </div>
            </aside>

            {/* Mobile filter drawer (unchanged) */}
            <div className="lg:hidden flex items-center justify-between mb-4">
              <p className="text-[#d6dfbd] text-sm">{loading ? "Loading..." : `${filteredProducts.length} products`}</p>
              <Button variant="outline" onClick={() => setIsFilterOpen(true)} className="gap-2 border-[#dce6c3] text-[#f3f7e8] bg-transparent hover:bg-[#eef4df] hover:text-[#3f4f22]">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {activeFilters > 0 && <span className="bg-[#eef4df] text-[#3f4f22] px-2 py-0.5 rounded text-xs">{activeFilters}</span>}
              </Button>
            </div>
            {isFilterOpen && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)} />
                <div className="absolute right-0 top-0 bottom-0 w-80 bg-[#4b5e29] border-l border-white/10 p-5 overflow-y-auto">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-semibold text-[#f4f7ec]">Filters</h3>
                    <button onClick={() => setIsFilterOpen(false)}><X className="w-5 h-5 text-[#d6dfbd]" /></button>
                  </div>
                  <div className="space-y-5">
                    <div className="relative">
                      <Input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 bg-[#3f4f22] border-[#5e7740] text-[#f7faef] placeholder:text-[#d5dfbb]" />
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#d6dfbd]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#f4f7ec] mb-2">Category</label>
                      <select value={selectedCategory} onChange={(e) => handleCategoryChange(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#3f4f22] border border-[#5e7740] text-[#f7faef] focus:border-[#eef4df] focus:outline-none">
                        <option value="">{catLoading ? "Loading..." : "All Categories"}</option>
                        {parentCats.map((cat) => <option key={getCatId(cat) || cat.slug} value={cat.slug}>{cat.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#f4f7ec] mb-2">Subcategory</label>
                      <select value={selectedSubcategory} onChange={(e) => handleSubcategoryChange(e.target.value)} disabled={!selectedCategory || subCatsOfSelected.length === 0} className="w-full px-3 py-2 rounded-lg bg-[#3f4f22] border border-[#5e7740] text-[#f7faef] focus:border-[#eef4df] focus:outline-none disabled:opacity-60">
                        <option value="">{!selectedCategory ? "Select category first" : subCatsOfSelected.length ? "All Subcategories" : "No subcategories"}</option>
                        {subCatsOfSelected.map((sub) => <option key={getCatId(sub) || sub.slug} value={sub.slug}>{sub.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#f4f7ec] mb-2">Material</label>
                      <select value={selectedMaterial} onChange={(e) => setSelectedMaterial(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#3f4f22] border border-[#5e7740] text-[#f7faef] focus:border-[#eef4df] focus:outline-none">
                        <option value="">All Materials</option>
                        {materials.map((mat) => <option key={mat} value={mat}>{mat}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#f4f7ec] mb-2">Color</label>
                      <select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#3f4f22] border border-[#5e7740] text-[#f7faef] focus:border-[#eef4df] focus:outline-none">
                        <option value="">All Colors</option>
                        {colors.map((c) => (
                          <option key={c} value={c}>
                            {formatColorLabel(c)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={clearFilters} className="flex-1 border-[#dce6c3] text-[#f3f7e8] bg-transparent hover:bg-[#eef4df] hover:text-[#3f4f22]">Clear</Button>
                      <Button className="flex-1 bg-[#eef4df] text-[#3f4f22] hover:bg-[#dde8c2]" onClick={() => setIsFilterOpen(false)}>Apply</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Main content */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl md:text-3xl font-bold text-[#f4f7ec]">{pageTitle}</h1>
                <p className="hidden lg:block text-[#d6dfbd] text-sm">{loading ? "Loading..." : `${filteredProducts.length} products`}</p>
              </div>

              {error && <div className="bg-red-500/10 border border-red-500/20 text-red-300 rounded-lg p-4 mb-6">{error}</div>}

              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {Array.from({ length: PRODUCTS_PER_PAGE }).map((_, i) => (
                    <div key={i} className="h-[320px] rounded-xl bg-white/5 animate-pulse" />
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-[#d6dfbd] mb-4">No products found matching your filters.</p>
                  <Button variant="outline" onClick={clearFilters} className="border-[#dce6c3] text-[#f3f7e8] bg-transparent hover:bg-[#eef4df] hover:text-[#3f4f22]">Clear Filters</Button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.map((product, idx) => (
                      <div key={product._id} className="animate-fade-in" style={{ animationDelay: `${idx * 0.05}s` }}>
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                  {renderPagination()}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}