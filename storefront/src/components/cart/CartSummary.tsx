// FILE: src/components/cart/CartSummary.tsx
// PURPOSE: Display cart totals and checkout messaging for drawer and full-page cart views.
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export interface CartSummaryProps {
  /** The current cart subtotal. */
  subtotal: number;
  /** Extra class names merged onto the summary panel. */
  className?: string;
}

export function CartSummary({ subtotal, className }: CartSummaryProps) {
  const shipping = subtotal > 200 ? 0 : 18;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className={className}>
      <div className="surface-panel space-y-4 p-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">Shipping</span>
          <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">Tax</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between text-base font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <p className="mt-2 text-sm text-muted">Shipping and tax are estimated at checkout.</p>
        </div>
        <Button aria-label="Continue to checkout" fullWidth size="lg">
          Continue to Checkout
        </Button>
      </div>
    </div>
  );
}
