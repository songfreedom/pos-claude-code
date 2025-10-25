"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ShoppingCart,
  Scan,
  Trash2,
  Plus,
  Minus,
  CreditCard,
  Banknote,
  Sparkles,
  User,
  X
} from "lucide-react";
import { formatCurrency, formatNumber, parseWeightBarcode } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface CartItem {
  id: string;
  productId: string;
  productCode: string;
  name: string;
  quantity: number;
  weight?: number;
  unitPrice: number;
  discount: number;
  total: number;
  isWeighted: boolean;
}

export default function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [barcode, setBarcode] = useState("");
  const [customer, setCustomer] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "CREDIT_CARD" | "QRCODE">("CASH");
  const [paidAmount, setPaidAmount] = useState("");
  const barcodeInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Auto-focus barcode input
  useEffect(() => {
    barcodeInputRef.current?.focus();
  }, []);

  const handleBarcodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcode.trim()) return;

    // Check if it's a weight barcode
    const weightData = parseWeightBarcode(barcode);

    if (weightData) {
      // Handle weight barcode
      await addWeightProduct(weightData);
    } else {
      // Handle regular barcode
      await addProductByBarcode(barcode);
    }

    setBarcode("");
    barcodeInputRef.current?.focus();
  };

  const addProductByBarcode = async (barcode: string) => {
    try {
      // TODO: API call to get product by barcode
      // Mock data for now
      const mockProduct = {
        id: "prod-" + Math.random(),
        productId: "product-1",
        code: barcode,
        name: "ສິນຄ້າຕົວຢ່າງ",
        salePrice: 25000,
        isWeighted: false,
      };

      addToCart({
        id: mockProduct.id,
        productId: mockProduct.productId,
        productCode: mockProduct.code,
        name: mockProduct.name,
        quantity: 1,
        unitPrice: mockProduct.salePrice,
        discount: 0,
        total: mockProduct.salePrice,
        isWeighted: false,
      });

      toast({
        title: "ເພີ່ມສິນຄ້າແລ້ວ",
        description: mockProduct.name,
      });
    } catch (error) {
      toast({
        title: "ບໍ່ພົບສິນຄ້າ",
        description: "ບໍ່ມີບາໂຄດນີ້ໃນລະບົບ",
        variant: "destructive",
      });
    }
  };

  const addWeightProduct = async (weightData: { productCode: string; weight: number; unit: string }) => {
    try {
      // TODO: API call to get product by product code
      const mockProduct = {
        id: "prod-" + Math.random(),
        productId: "product-weighted-1",
        code: weightData.productCode,
        name: "ສິນຄ້າຊັ່ງນໍ້າໜັກ",
        salePrice: 50000, // ລາຄາຕໍ່ກິໂລ
        isWeighted: true,
      };

      const totalPrice = mockProduct.salePrice * weightData.weight;

      addToCart({
        id: mockProduct.id,
        productId: mockProduct.productId,
        productCode: mockProduct.code,
        name: mockProduct.name,
        quantity: 1,
        weight: weightData.weight,
        unitPrice: mockProduct.salePrice,
        discount: 0,
        total: totalPrice,
        isWeighted: true,
      });

      toast({
        title: "ເພີ່ມສິນຄ້າຊັ່ງນໍ້າໜັກແລ້ວ",
        description: `${mockProduct.name} - ${formatNumber(weightData.weight, 3)} ${weightData.unit}`,
      });
    } catch (error) {
      toast({
        title: "ບໍ່ພົບສິນຄ້າ",
        description: "ບໍ່ມີລະຫັດສິນຄ້ານີ້ໃນລະບົບ",
        variant: "destructive",
      });
    }
  };

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      // Check if item exists
      const existingIndex = prev.findIndex((i) => i.productId === item.productId && !item.isWeighted);

      if (existingIndex >= 0 && !item.isWeighted) {
        // Update quantity
        const updated = [...prev];
        updated[existingIndex].quantity += item.quantity;
        updated[existingIndex].total = updated[existingIndex].quantity * updated[existingIndex].unitPrice - updated[existingIndex].discount;
        return updated;
      } else {
        // Add new item
        return [...prev, item];
      }
    });
  };

  const updateQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;

      if (newQty <= 0) {
        return prev.filter((_, i) => i !== index);
      }

      updated[index].quantity = newQty;
      updated[index].total = newQty * updated[index].unitPrice - updated[index].discount;
      return updated;
    });
  };

  const removeItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]);
    setCustomer(null);
    setPaidAmount("");
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.total, 0);
  };

  const calculateDiscount = () => {
    return cart.reduce((sum, item) => sum + item.discount, 0);
  };

  const calculateTotal = () => {
    return calculateSubtotal() - calculateDiscount();
  };

  const calculateChange = () => {
    const paid = parseFloat(paidAmount) || 0;
    const total = calculateTotal();
    return Math.max(0, paid - total);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast({
        title: "ກະລຸນາເພີ່ມສິນຄ້າ",
        description: "ບໍ່ມີສິນຄ້າໃນກະຕ່າ",
        variant: "destructive",
      });
      return;
    }

    const total = calculateTotal();
    const paid = parseFloat(paidAmount) || 0;

    if (paymentMethod === "CASH" && paid < total) {
      toast({
        title: "ຈຳນວນເງິນບໍ່ພໍ",
        description: "ກະລຸນາໃສ່ຈຳນວນເງິນທີ່ຮັບມາ",
        variant: "destructive",
      });
      return;
    }

    try {
      // TODO: API call to create sale
      console.log("Creating sale:", {
        cart,
        customer,
        paymentMethod,
        paidAmount: paid,
        total,
      });

      toast({
        title: "ຂາຍສຳເລັດ!",
        description: `ຍອດຂາຍ: ${formatCurrency(total)}`,
      });

      // Print receipt
      // TODO: Implement receipt printing

      clearCart();
    } catch (error) {
      toast({
        title: "ເກີດຂໍ້ຜິດພາດ",
        description: "ບໍ່ສາມາດບັນທຶກການຂາຍໄດ້",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              ຂາຍໜ້າຮ້ານ
            </h1>
            <p className="text-gray-600 dark:text-gray-400">Point of Sale</p>
          </div>
          <Button variant="outline" size="sm">
            <Sparkles className="mr-2 h-4 w-4" />
            AI ຊ່ວຍເຫຼືອ
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Panel - Product Selection */}
          <div className="lg:col-span-2 space-y-4">
            {/* Barcode Scanner */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scan className="w-5 h-5" />
                  ສະແກນບາໂຄດ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleBarcodeSubmit} className="flex gap-2">
                  <Input
                    ref={barcodeInputRef}
                    type="text"
                    placeholder="ສະແກນບາໂຄດຫຼືພິມລະຫັດສິນຄ້າ..."
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                    className="text-lg"
                  />
                  <Button type="submit" size="lg">
                    <Scan className="mr-2" />
                    ເພີ່ມ
                  </Button>
                </form>
                <p className="text-sm text-gray-600 mt-2">
                  ຮອງຮັບບາໂຄດທົ່ວໄປ ແລະ ບາໂຄດຈາກເຄື່ອງຊັ່ງນໍ້າໜັກ
                </p>
              </CardContent>
            </Card>

            {/* Cart Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    ລາຍການສິນຄ້າ ({cart.length})
                  </div>
                  {cart.length > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearCart}>
                      <X className="mr-1 h-4 w-4" />
                      ລ້າງທັງໝົດ
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p>ບໍ່ມີສິນຄ້າໃນກະຕ່າ</p>
                    <p className="text-sm">ສະແກນບາໂຄດເພື່ອເພີ່ມສິນຄ້າ</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {cart.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-gray-600">
                            {item.isWeighted && item.weight
                              ? `${formatNumber(item.weight, 3)} KG × ${formatCurrency(item.unitPrice)}/KG`
                              : `${formatCurrency(item.unitPrice)}`}
                          </p>
                        </div>

                        {!item.isWeighted && (
                          <div className="flex items-center gap-2">
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => updateQuantity(index, -1)}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-12 text-center font-semibold">
                              {item.quantity}
                            </span>
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => updateQuantity(index, 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        )}

                        <div className="flex items-center gap-2 ml-4">
                          <span className="font-bold text-lg min-w-[100px] text-right">
                            {formatCurrency(item.total)}
                          </span>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => removeItem(index)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Checkout */}
          <div className="space-y-4">
            {/* Customer */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <User className="w-4 h-4" />
                  ລູກຄ້າ
                </CardTitle>
              </CardHeader>
              <CardContent>
                {customer ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{customer.name}</p>
                      <p className="text-sm text-gray-600">{customer.phone}</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setCustomer(null)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <Button variant="outline" className="w-full">
                    <Plus className="mr-2 h-4 w-4" />
                    ເລືອກລູກຄ້າ
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">ສະຫຼຸບ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-lg">
                  <span>ລວມຍ່ອຍ:</span>
                  <span>{formatCurrency(calculateSubtotal())}</span>
                </div>
                <div className="flex justify-between text-red-600">
                  <span>ສ່ວນຫຼຸດ:</span>
                  <span>-{formatCurrency(calculateDiscount())}</span>
                </div>
                <div className="border-t pt-2 flex justify-between text-2xl font-bold">
                  <span>ລວມທັງໝົດ:</span>
                  <span className="text-indigo-600">
                    {formatCurrency(calculateTotal())}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Payment */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">ການຊຳລະເງິນ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>ວິທີການຊຳລະ</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    <Button
                      variant={paymentMethod === "CASH" ? "default" : "outline"}
                      onClick={() => setPaymentMethod("CASH")}
                      className="h-auto py-3 flex flex-col items-center"
                    >
                      <Banknote className="h-6 w-6 mb-1" />
                      <span className="text-xs">ເງິນສົດ</span>
                    </Button>
                    <Button
                      variant={paymentMethod === "CREDIT_CARD" ? "default" : "outline"}
                      onClick={() => setPaymentMethod("CREDIT_CARD")}
                      className="h-auto py-3 flex flex-col items-center"
                    >
                      <CreditCard className="h-6 w-6 mb-1" />
                      <span className="text-xs">ບັດ</span>
                    </Button>
                    <Button
                      variant={paymentMethod === "QRCODE" ? "default" : "outline"}
                      onClick={() => setPaymentMethod("QRCODE")}
                      className="h-auto py-3 flex flex-col items-center"
                    >
                      <Scan className="h-6 w-6 mb-1" />
                      <span className="text-xs">QR Code</span>
                    </Button>
                  </div>
                </div>

                {paymentMethod === "CASH" && (
                  <>
                    <div>
                      <Label>ຮັບເງິນມາ</Label>
                      <Input
                        type="number"
                        placeholder="0"
                        value={paidAmount}
                        onChange={(e) => setPaidAmount(e.target.value)}
                        className="text-xl mt-1"
                      />
                    </div>
                    {paidAmount && (
                      <div className="flex justify-between text-lg font-semibold text-green-600">
                        <span>ເງິນທອນ:</span>
                        <span>{formatCurrency(calculateChange())}</span>
                      </div>
                    )}
                  </>
                )}

                <Button
                  size="lg"
                  className="w-full text-lg h-14"
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                >
                  <CreditCard className="mr-2" />
                  ຊຳລະເງິນ {cart.length > 0 && `- ${formatCurrency(calculateTotal())}`}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
