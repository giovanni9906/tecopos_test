import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Layout from '@/components/Layout/Layout';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const CheckoutPage: React.FC = () => {
  const { state, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const handleCompletePurchase = async () => {
    setIsProcessing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setOrderCompleted(true);
    
    toast({
      title: "Order Confirmed!",
      description: "Your order has been successfully placed.",
    });
    
    // Clear cart after successful order
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  // Redirect if cart is empty
  if (state.items.length === 0 && !orderCompleted) {
    return (
      <Layout>
        <div className="text-center py-16">
          <h1 className="text-3xl font-bold text-foreground mb-4">No items to checkout</h1>
          <p className="text-muted-foreground mb-8">
            Your cart is empty. Add some products before proceeding to checkout.
          </p>
          <Link to="/">
            <Button className="btn-primary">Start Shopping</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  // Order confirmation screen
  if (orderCompleted) {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto text-center py-16">
          <CheckCircle2 className="h-20 w-20 text-success mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-foreground mb-4">Order Confirmed!</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Thank you for your purchase. Your order has been successfully placed and you will receive a confirmation email shortly.
          </p>
          <div className="bg-success/10 border border-success/20 rounded-lg p-6 mb-8">
            <p className="text-success font-semibold">
              Order Total: {formatPrice(state.total)}
            </p>
            <p className="text-muted-foreground mt-2">
              Redirecting to home page...
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <Link to="/cart">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Cart
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {state.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-muted rounded-lg flex-shrink-0 p-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm line-clamp-2">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal ({state.itemCount} items)</span>
                    <span>{formatPrice(state.total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-success">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span>{formatPrice(state.total * 0.1)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-success">{formatPrice(state.total * 1.1)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Information */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Simulated Payment Form */}
                <div className="bg-muted/50 rounded-lg p-6 text-center">
                  <p className="text-muted-foreground mb-4">
                    This is a demo checkout. No real payment will be processed.
                  </p>
                  <div className="space-y-2 text-sm text-left">
                    <p><strong>Demo Card:</strong> 4242 4242 4242 4242</p>
                    <p><strong>Expiry:</strong> 12/25</p>
                    <p><strong>CVC:</strong> 123</p>
                  </div>
                </div>

                <Button
                  onClick={handleCompletePurchase}
                  disabled={isProcessing}
                  size="lg"
                  className="w-full btn-primary text-lg py-6"
                >
                  {isProcessing ? (
                    <div className="flex items-center">
                      <div className="loading-spinner h-5 w-5 mr-3"></div>
                      Processing...
                    </div>
                  ) : (
                    `Complete Purchase - ${formatPrice(state.total * 1.1)}`
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By completing this purchase, you agree to our terms and conditions.
                  This is a demo store - no real transactions will occur.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CheckoutPage;