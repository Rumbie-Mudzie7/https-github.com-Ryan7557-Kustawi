import { Button } from "@/components/animate-ui/components/buttons/button";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

const products = [
  { id: 1, name: "ICT College Hoodie", price: 45, category: "Apparel", color: "Forest Green" },
  { id: 2, name: "Laptop Backpack", price: 65, category: "Bags", color: "Brown" },
  { id: 3, name: "USB-C Hub (7-in-1)", price: 35, category: "Tech", color: "Silver" },
  { id: 4, name: "Wireless Mouse", price: 25, category: "Tech", color: "Black" },
  { id: 5, name: "College T-Shirt", price: 22, category: "Apparel", color: "White" },
  { id: 6, name: "Notebook & Pen Set", price: 15, category: "Stationery", color: "Kraft" },
  { id: 7, name: "Water Bottle (750ml)", price: 18, category: "Accessories", color: "Green" },
  { id: 8, name: "Webcam HD 1080p", price: 55, category: "Tech", color: "Black" },
];

const Shop = () => {
  return (
    <div>
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">College Shop</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            Browse our selection of college merchandise, tech accessories, and study essentials.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.id} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="h-48 bg-muted flex items-center justify-center">
                <ShoppingCart className="w-12 h-12 text-muted-foreground/30 group-hover:text-primary/40 transition-colors" />
              </div>
              <div className="p-4">
                <span className="text-xs text-accent font-medium">{p.category}</span>
                <h3 className="font-display font-semibold mt-1">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.color}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold text-foreground">${p.price}</span>
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-secondary hover:text-primary-foreground text-primary-foreground transition-colors"
                    onClick={() => toast.success(`${p.name} added to cart!`)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Shop;
