import React, { useState, useMemo } from 'react';
import { AlertCircle } from 'lucide-react';
import Layout from '@/components/Layout/Layout';
import SearchAndFilter from '@/components/Products/SearchAndFilter';
import ProductGrid from '@/components/Products/ProductGrid';
import { useProducts, useCategories } from '@/hooks/useProducts';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

const HomePage: React.FC = () => {
  const { 
    data: products = [], 
    isLoading: productsLoading, 
    error: productsError, 
    refetch: refetchProducts 
  } = useProducts();
  
  const { 
    data: categories = [], 
    isLoading: categoriesLoading, 
    error: categoriesError 
  } = useCategories();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const loading = productsLoading || categoriesLoading;
  const error = productsError || categoriesError;

  const filteredProducts = useMemo(() => {
    return (products || []).filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  if (error) {
    return (
      <Layout>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load products. Please try again.
            <Button 
              onClick={() => refetchProducts()} 
              variant="outline" 
              size="sm" 
              className="ml-4"
            >
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center py-12 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
              TechStore
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover amazing products at unbeatable prices. Shop with confidence and enjoy fast, secure delivery.
          </p>
        </div>

        {/* Search and Filter */}
        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories || []}
        />

        {/* Results Summary */}
        {!loading && (
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold text-foreground">
              {searchTerm || selectedCategory !== 'all' 
                ? `Found ${filteredProducts.length} products`
                : `All Products (${(products || []).length})`}
            </h2>
          </div>
        )}

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} loading={loading} />
      </div>
    </Layout>
  );
};

export default HomePage;