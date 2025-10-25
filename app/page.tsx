import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ShoppingCart,
  Package,
  Warehouse,
  Users,
  TrendingUp,
  BarChart3,
  Settings,
  Sparkles
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            ລະບົບ POS ທີ່ທັນສະໄໝ
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            Modern Point of Sale System with AI Integration
          </p>
          <div className="flex items-center justify-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">Powered by AI</span>
          </div>
        </div>

        {/* Quick Access Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Link href="/pos">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <ShoppingCart className="w-12 h-12 text-indigo-600 mb-2" />
                <CardTitle>ຂາຍໜ້າຮ້ານ</CardTitle>
                <CardDescription>Point of Sale</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">ຂາຍສິນຄ້າ, ສະແກນບາໂຄດ, ຊຳລະເງິນ</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/products">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <Package className="w-12 h-12 text-green-600 mb-2" />
                <CardTitle>ຈັດການສິນຄ້າ</CardTitle>
                <CardDescription>Products</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">ສິນຄ້າ, ແພັກເກັດ, ບາໂຄດ</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/inventory">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <Warehouse className="w-12 h-12 text-orange-600 mb-2" />
                <CardTitle>ຈັດການສາງ</CardTitle>
                <CardDescription>Inventory</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Stock, ນັບສາງ, ໂອນສິນຄ້າ</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/reports">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <BarChart3 className="w-12 h-12 text-purple-600 mb-2" />
                <CardTitle>ລາຍງານ</CardTitle>
                <CardDescription>Reports</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">ການຂາຍ, Stock, ກຳໄລ</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            ຟີເຈີທີ່ຄົບຄັນ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="text-indigo-600 dark:text-indigo-400 mt-1">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/pos">
            <Button size="lg" className="text-lg px-8 py-6">
              <ShoppingCart className="mr-2" />
              ເລີ່ມຂາຍ
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    icon: <ShoppingCart className="w-6 h-6" />,
    title: "ຂາຍໜ້າຮ້ານ",
    description: "ສະແກນບາໂຄດໄວ, ຮອງຮັບສິນຄ້າຊັ່ງນໍ້າໜັກ"
  },
  {
    icon: <Package className="w-6 h-6" />,
    title: "ຈັດການສິນຄ້າ",
    description: "ສິນຄ້າເດີ່ຍ ແລະ ແພັກເກັດ, ຫຼາຍບາໂຄດ"
  },
  {
    icon: <Warehouse className="w-6 h-6" />,
    title: "ຫຼາຍສາງ-ຫຼາຍສາຂາ",
    description: "ໂອນສິນຄ້າລະຫວ່າງສາຂາໄດ້"
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "ໂປຣໂມຊັນ",
    description: "ສ່ວນຫຼຸດ, ຊື້ X ແຖມ Y, ຊຸດສິນຄ້າ"
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "ຜະລິດສິນຄ້າ",
    description: "ຕັດເບີກວັດຖຸດິບ, ຜະລິດສິນຄ້າໃໝ່"
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "ລູກຄ້າ & ຜູ້ສະໜອງ",
    description: "ຈັດການລູກໜີ້-ເຈົ້າໜີ້"
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "ລາຍງານ",
    description: "ການຂາຍ, Stock, ກຳໄລ"
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "AI Assistant",
    description: "ຊ່ວຍເຫຼືອໃນທຸກຟັງຊັນ"
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "ນັບສາງ & Adjust",
    description: "ນັບສາງ, ປັບປຸງ Stock"
  },
];
